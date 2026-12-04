<?php
/**
 * Grid-Teck admin: products (text, rich descriptions, photos), contact form messages,
 * and site content (contact page details, home page stats).
 * The first visit creates the admin account; after that it requires a login.
 */

declare(strict_types=1);

require dirname(__DIR__) . '/lib.php';

header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');

start_session();

$self = strtok($_SERVER['REQUEST_URI'] ?? '', '?') ?: 'index.php';

function redirect(string $query = ''): never
{
    global $self;
    header('Location: ' . $self . ($query ? "?$query" : ''));
    exit;
}

function flash(string $message, string $type = 'ok'): void
{
    $_SESSION['flash'] = [$type, $message];
}

function find_product(int $id): ?array
{
    $stmt = db()->prepare('SELECT * FROM products WHERE id = ?');
    $stmt->execute([$id]);
    return $stmt->fetch() ?: null;
}

function slugify(string $text): string
{
    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9]+/', '-', $text), '-'));
    return $slug !== '' ? $slug : 'product-' . bin2hex(random_bytes(3));
}

/** Parses "English | Arabic" lines into [[en, ar], ...]. */
function parse_features(string $text): array
{
    $out = [];
    // The /u flag matters: without it \R matches byte 0x85, which occurs inside Arabic letters.
    foreach (preg_split('/\R/u', $text) ?: [] as $line) {
        if (trim($line) === '') {
            continue;
        }
        [$en, $ar] = array_map('trim', explode('|', $line, 2) + [1 => '']);
        $out[] = [$en, $ar !== '' ? $ar : $en];
    }
    return $out;
}

function features_text(string $json): string
{
    $items = json_decode($json, true) ?: [];
    return implode("\n", array_map(fn ($f) => $f[0] . ' | ' . $f[1], $items));
}

/* ---------------- POST actions ---------------- */

$error = null;
$action = $_POST['action'] ?? null;

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $action) {
    check_csrf();

    if ($action === 'setup' && admin_count() === 0) {
        $user = trim((string) ($_POST['username'] ?? ''));
        $pass = (string) ($_POST['password'] ?? '');
        if ($user === '' || strlen($pass) < 10) {
            $error = 'Choose a username and a password of at least 10 characters.';
        } elseif ($pass !== ($_POST['password_confirm'] ?? '')) {
            $error = 'The passwords do not match.';
        } else {
            db()->prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)')
                ->execute([$user, password_hash($pass, PASSWORD_DEFAULT)]);
            session_regenerate_id(true);
            $_SESSION['admin'] = $user;
            flash('Admin account created.');
            redirect();
        }
    } elseif ($action === 'login') {
        $stmt = db()->prepare('SELECT * FROM admins WHERE username = ?');
        $stmt->execute([trim((string) ($_POST['username'] ?? ''))]);
        $admin = $stmt->fetch();
        if ($admin && password_verify((string) ($_POST['password'] ?? ''), $admin['password_hash'])) {
            session_regenerate_id(true);
            $_SESSION['admin'] = $admin['username'];
            redirect();
        }
        sleep(1); // slow down password guessing
        $error = 'Wrong username or password.';
    } elseif (!current_admin()) {
        redirect();
    } elseif ($action === 'logout') {
        $_SESSION = [];
        session_destroy();
        redirect();
    } elseif ($action === 'password') {
        $stmt = db()->prepare('SELECT * FROM admins WHERE username = ?');
        $stmt->execute([current_admin()]);
        $admin = $stmt->fetch();
        $new = (string) ($_POST['new_password'] ?? '');
        if (!$admin || !password_verify((string) ($_POST['current_password'] ?? ''), $admin['password_hash'])) {
            $error = 'Your current password is wrong.';
        } elseif (strlen($new) < 10 || $new !== ($_POST['new_password_confirm'] ?? '')) {
            $error = 'The new password must be at least 10 characters and match its confirmation.';
        } else {
            db()->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')
                ->execute([password_hash($new, PASSWORD_DEFAULT), $admin['id']]);
            flash('Password changed.');
            redirect();
        }
    } elseif ($action === 'save') {
        $id = (int) ($_POST['id'] ?? 0);
        $existing = $id ? find_product($id) : null;
        $f = fn (string $k) => trim((string) ($_POST[$k] ?? ''));
        $slug = slugify($f('slug') !== '' ? $f('slug') : $f('name_en'));
        $icon = array_key_exists($f('icon'), PRODUCT_ICONS) ? $f('icon') : 'box';

        $dupe = db()->prepare('SELECT id FROM products WHERE slug = ? AND id != ?');
        $dupe->execute([$slug, $id]);

        $badText = array_filter($_POST, fn ($v) => is_string($v) && !mb_check_encoding($v, 'UTF-8'));

        if ($badText) {
            $error = 'Some text was not valid UTF-8. Please retype it and save again.';
        } elseif ($f('name_en') === '' || $f('name_ar') === '') {
            $error = 'The English and Arabic titles are required.';
        } elseif ($dupe->fetch()) {
            $error = "Another product already uses the link name \"$slug\".";
        } elseif ($id && !$existing) {
            $error = 'That product no longer exists.';
        } else {
            $newFiles = [];
            try {
                $mainImage = store_upload($_FILES['main_image'] ?? []);
                if ($mainImage) {
                    $newFiles[] = $mainImage;
                }
                $gallery = [];
                foreach (uploaded_files('gallery') as $file) {
                    if ($path = store_upload($file)) {
                        $gallery[] = $newFiles[] = $path;
                    }
                }

                $pdo = db();
                $pdo->beginTransaction();
                $fields = [
                    'slug' => $slug,
                    'name_en' => $f('name_en'), 'name_ar' => $f('name_ar'),
                    'short_en' => $f('short_en'), 'short_ar' => $f('short_ar'),
                    'category_en' => $f('category_en'), 'category_ar' => $f('category_ar'),
                    'description_en' => sanitize_html($f('description_en')), 'description_ar' => sanitize_html($f('description_ar')),
                    'features' => json_encode(parse_features((string) ($_POST['features'] ?? '')), JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
                    'icon' => $icon,
                    'sort_order' => (int) ($_POST['sort_order'] ?? 0),
                    'published' => isset($_POST['published']) ? 1 : 0,
                ];
                $oldMain = $existing['main_image'] ?? null;
                if ($mainImage) {
                    $fields['main_image'] = $mainImage;
                    $fields['main_image_illustrative'] = 0;
                } elseif (isset($_POST['remove_main_image'])) {
                    $fields['main_image'] = null;
                }
                if (!$mainImage && isset($_POST['main_image_illustrative_present'])) {
                    $fields['main_image_illustrative'] = isset($_POST['main_image_illustrative']) ? 1 : 0;
                }

                if ($existing) {
                    $set = implode(', ', array_map(fn ($k) => "$k = :$k", array_keys($fields)));
                    $pdo->prepare("UPDATE products SET $set, updated_at = CURRENT_TIMESTAMP WHERE id = :id")
                        ->execute($fields + ['id' => $id]);
                } else {
                    $cols = implode(', ', array_keys($fields));
                    $vals = implode(', ', array_map(fn ($k) => ":$k", array_keys($fields)));
                    $pdo->prepare("INSERT INTO products ($cols) VALUES ($vals)")->execute($fields);
                    $id = (int) $pdo->lastInsertId();
                }

                // Gallery: reorder, remove ticked photos, append new uploads.
                $removed = [];
                foreach (product_images($id) as $img) {
                    if (isset($_POST['remove_image'][$img['id']])) {
                        $pdo->prepare('DELETE FROM product_images WHERE id = ?')->execute([$img['id']]);
                        $removed[] = $img['path'];
                    } elseif (isset($_POST['image_order'][$img['id']])) {
                        $pdo->prepare('UPDATE product_images SET sort_order = ? WHERE id = ?')
                            ->execute([(int) $_POST['image_order'][$img['id']], $img['id']]);
                    }
                }
                $next = (int) $pdo->query("SELECT COALESCE(MAX(sort_order), 0) FROM product_images WHERE product_id = $id")->fetchColumn();
                $add = $pdo->prepare('INSERT INTO product_images (product_id, path, sort_order) VALUES (?, ?, ?)');
                foreach ($gallery as $path) {
                    $add->execute([$id, $path, $next += 10]);
                }
                $pdo->commit();

                // Old files go only after the database no longer points at them.
                if ($mainImage || isset($_POST['remove_main_image'])) {
                    delete_upload($oldMain);
                }
                array_map('delete_upload', $removed);

                flash($existing ? 'Product updated.' : 'Product added.');
                redirect('edit=' . $id);
            } catch (Throwable $e) {
                if (db()->inTransaction()) {
                    db()->rollBack();
                }
                array_map('delete_upload', $newFiles);
                $error = $e instanceof RuntimeException ? $e->getMessage() : 'Could not save the product.';
                if (!$e instanceof RuntimeException) {
                    error_log('[sonex-cms] ' . $e);
                }
            }
        }
    } elseif ($action === 'delete') {
        $product = find_product((int) ($_POST['id'] ?? 0));
        if ($product) {
            $images = product_images((int) $product['id']);
            db()->prepare('DELETE FROM products WHERE id = ?')->execute([$product['id']]);
            delete_upload($product['main_image']);
            foreach ($images as $img) {
                delete_upload($img['path']);
            }
            flash('Product "' . $product['name_en'] . '" deleted.');
        }
        redirect();
    } elseif ($action === 'delete_message') {
        db()->prepare('DELETE FROM messages WHERE id = ?')->execute([(int) ($_POST['id'] ?? 0)]);
        flash('Message deleted.');
        redirect('messages=1');
    } elseif ($action === 'mark_unread') {
        db()->prepare('UPDATE messages SET is_read = 0 WHERE id = ?')->execute([(int) ($_POST['id'] ?? 0)]);
        flash('Message marked as unread.');
        redirect('messages=1');
    } elseif ($action === 'save_content') {
        $f = fn (string $k) => trim((string) ($_POST[$k] ?? ''));
        $values = [];
        foreach (array_keys(SETTING_DEFAULTS) as $key) {
            if ($key !== 'stats') {
                $values[$key] = $f($key);
            }
        }
        $stats = [];
        foreach ((array) ($_POST['stats'] ?? []) as $row) {
            $row = array_map(fn ($v) => trim((string) $v), (array) $row);
            $value = $row['value'] ?? '';
            $en = $row['label_en'] ?? '';
            $ar = $row['label_ar'] ?? '';
            if ($value === '' && $en === '' && $ar === '') {
                continue;
            }
            $icon = array_key_exists($row['icon'] ?? '', STAT_ICONS) ? $row['icon'] : 'projects';
            $stats[] = ['value' => $value, 'label' => [$en, $ar !== '' ? $ar : $en], 'icon' => $icon];
        }
        $texts = array_values($values);
        foreach ($stats as $r) {
            array_push($texts, $r['value'], ...$r['label']);
        }
        $badText = array_filter($texts, fn ($v) => !mb_check_encoding($v, 'UTF-8') || mb_strlen($v) > 500);

        if ($badText) {
            $error = 'Some text was too long or not valid UTF-8. Please check it and save again.';
        } elseif ($values['contact_email'] !== '' && !filter_var($values['contact_email'], FILTER_VALIDATE_EMAIL)) {
            $error = 'The contact email address is not valid.';
        } elseif (count($stats) > 8) {
            $error = 'The stats bar can show at most 8 figures.';
        } else {
            $values['stats'] = json_encode($stats, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
            save_settings($values);
            flash('Site content saved.');
            redirect('content=1');
        }
    }
}

/* ---------------- views ---------------- */

$admin = current_admin();
$view = !$admin ? (admin_count() === 0 ? 'setup' : 'login')
    : (isset($_GET['edit']) || isset($_GET['new']) || $action === 'save' ? 'edit'
    : (isset($_GET['account']) || $action === 'password' ? 'account'
    : (isset($_GET['content']) || $action === 'save_content' ? 'content'
    : (isset($_GET['message']) ? 'message'
    : (isset($_GET['messages']) ? 'messages' : 'list')))));
if ($view === 'message') {
    // Opening a message marks it read (before the unread count in the header is taken).
    db()->prepare('UPDATE messages SET is_read = 1 WHERE id = ?')->execute([(int) $_GET['message']]);
}
$unread = $admin ? unread_message_count() : 0;

$flash = $_SESSION['flash'] ?? null;
unset($_SESSION['flash']);
$csrf = csrf_token();
$site = cms_base_url();
$siteRoot = dirname($site) === '\\' ? '/' : (dirname($site) ?: '/');

function field_value(?array $product, string $key): string
{
    return (string) ($_POST[$key] ?? $product[$key] ?? '');
}

?><!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Grid-Teck Admin</title>
<style>
  :root { --brand:#1557ff; --ink:#0b1530; --muted:#5b6782; --line:#dfe4ef; --bg:#f4f6fb; --danger:#d42a2a; --ok:#11804b; }
  * { box-sizing: border-box; }
  body { margin:0; font:15px/1.5 system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif; color:var(--ink); background:var(--bg); }
  header { background:var(--ink); color:#fff; }
  header .wrap { display:flex; align-items:center; gap:16px; padding:14px 20px; }
  header strong { letter-spacing:.12em; }
  header nav { margin-inline-start:auto; display:flex; gap:14px; align-items:center; }
  header a, header button.link { color:#cfd8f5; text-decoration:none; background:none; border:0; font:inherit; cursor:pointer; padding:0; }
  header a:hover, header button.link:hover { color:#fff; }
  .wrap { max-width:1080px; margin:0 auto; padding:24px 20px; }
  h1 { font-size:24px; margin:0 0 18px; }
  h2 { font-size:17px; margin:28px 0 12px; }
  .card { background:#fff; border:1px solid var(--line); border-radius:12px; padding:20px; }
  .narrow { max-width:420px; margin:60px auto; }
  label { display:block; font-weight:600; font-size:13px; margin:0 0 4px; }
  .hint { color:var(--muted); font-size:12.5px; font-weight:400; }
  input[type=text], input[type=email], input[type=password], input[type=number], textarea, select {
    width:100%; padding:9px 11px; border:1px solid var(--line); border-radius:8px; font:inherit; background:#fff; }
  textarea { min-height:96px; resize:vertical; }
  input:focus, textarea:focus, select:focus { outline:2px solid var(--brand); outline-offset:-1px; }
  .grid2 { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
  .field { margin-bottom:16px; }
  [dir=rtl] { font-family: Tahoma, "Noto Sans Arabic", sans-serif; }
  .btn { display:inline-flex; align-items:center; gap:6px; padding:9px 16px; border-radius:8px; border:1px solid var(--brand);
    background:var(--brand); color:#fff; font:inherit; font-weight:600; cursor:pointer; text-decoration:none; }
  .btn.secondary { background:#fff; color:var(--brand); }
  .btn.danger { background:#fff; color:var(--danger); border-color:var(--danger); }
  .btn.small { padding:5px 10px; font-size:13px; }
  .actions { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
  .msg { padding:10px 14px; border-radius:8px; margin-bottom:16px; }
  .msg.ok { background:#e6f6ee; color:var(--ok); }
  .msg.error { background:#fdeaea; color:var(--danger); }
  table { width:100%; border-collapse:collapse; background:#fff; border:1px solid var(--line); border-radius:12px; overflow:hidden; }
  th, td { padding:10px 12px; text-align:start; border-bottom:1px solid var(--line); vertical-align:middle; }
  th { font-size:12px; text-transform:uppercase; letter-spacing:.06em; color:var(--muted); background:#fafbfe; }
  td img.thumb { width:64px; height:48px; object-fit:cover; border-radius:6px; background:#eef1f8; display:block; }
  .badge { font-size:12px; padding:2px 8px; border-radius:99px; background:#e6f6ee; color:var(--ok); }
  .badge.off { background:#eef1f8; color:var(--muted); }
  .gallery { display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:12px; }
  .gallery figure { margin:0; border:1px solid var(--line); border-radius:10px; overflow:hidden; background:#fff; }
  .gallery img { width:100%; height:110px; object-fit:cover; display:block; background:#eef1f8; }
  .gallery figcaption { padding:8px; display:flex; gap:8px; align-items:center; justify-content:space-between; font-size:13px; }
  .gallery input[type=number] { width:64px; padding:4px 6px; }
  .main-preview { width:260px; max-width:100%; border-radius:10px; border:1px solid var(--line); display:block; margin-bottom:8px; }
  .check { display:flex; gap:8px; align-items:center; font-weight:500; font-size:14px; margin:6px 0; }
  .check input { width:auto; }
  .count { display:inline-block; min-width:20px; padding:0 6px; border-radius:99px; background:var(--brand); color:#fff; font-size:12px; text-align:center; }
  tr.unread td { font-weight:600; }
  tr.unread td:first-child { box-shadow: inset 3px 0 0 var(--brand); }
  .excerpt { color:var(--muted); font-weight:400; font-size:13px; }
  .msg-body { white-space:pre-wrap; overflow-wrap:anywhere; margin:0; font:inherit; }
  dl.meta { display:grid; grid-template-columns:max-content 1fr; gap:6px 18px; margin:0 0 18px; }
  dl.meta dt { color:var(--muted); font-size:13px; }
  dl.meta dd { margin:0; overflow-wrap:anywhere; }
  .pager { display:flex; gap:10px; justify-content:center; margin-top:16px; }
  .stats-row { display:grid; grid-template-columns:110px 1fr 1fr 190px; gap:10px; margin-bottom:10px; }
  .rich-box { background:#fff; border-radius:8px; }
  .rich-box .ql-toolbar { border-color:var(--line); border-radius:8px 8px 0 0; direction:ltr; text-align:left; }
  .rich-box .ql-container { border-color:var(--line); border-radius:0 0 8px 8px; font:inherit; min-height:160px; }
  .rich-box.rtl .ql-editor { direction:rtl; text-align:right; }
  .rich-box.rtl .ql-editor.ql-blank::before { right:15px; left:auto; }
  @media (max-width: 720px) { .grid2 { grid-template-columns:1fr; } .hide-sm { display:none; } .stats-row { grid-template-columns:1fr 1fr; } }
</style>
<?php if ($view === 'edit'): ?>
<link rel="stylesheet" href="<?= e($site) ?>/admin/vendor/quill/quill.snow.css">
<?php endif; ?>
</head>
<body>
<?php if ($admin): ?>
<header>
  <div class="wrap">
    <strong>Grid-Teck</strong><span>Admin</span>
    <nav>
      <a href="<?= e($self) ?>">Products</a>
      <a href="<?= e($self) ?>?messages=1">Messages<?php if ($unread): ?> <span class="count"><?= $unread ?></span><?php endif; ?></a>
      <a href="<?= e($self) ?>?content=1">Site content</a>
      <a href="<?= e($self) ?>?account=1">Account</a>
      <a href="<?= e($siteRoot) ?>" target="_blank" rel="noopener">View site ↗</a>
      <form method="post" style="margin:0">
        <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
        <button class="link" name="action" value="logout">Log out</button>
      </form>
    </nav>
  </div>
</header>
<?php endif; ?>

<div class="wrap">
<?php if ($flash): ?><div class="msg <?= e($flash[0]) ?>"><?= e($flash[1]) ?></div><?php endif; ?>
<?php if ($error): ?><div class="msg error"><?= e($error) ?></div><?php endif; ?>

<?php if ($view === 'setup'): ?>
  <div class="card narrow">
    <h1>Create the admin account</h1>
    <p class="hint">This only appears once, while no admin exists.</p>
    <form method="post">
      <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
      <div class="field"><label>Username</label><input type="text" name="username" required autocomplete="username"></div>
      <div class="field"><label>Password <span class="hint">(at least 10 characters)</span></label><input type="password" name="password" required minlength="10" autocomplete="new-password"></div>
      <div class="field"><label>Confirm password</label><input type="password" name="password_confirm" required minlength="10" autocomplete="new-password"></div>
      <button class="btn" name="action" value="setup">Create account</button>
    </form>
  </div>

<?php elseif ($view === 'login'): ?>
  <div class="card narrow">
    <h1>Grid-Teck Admin</h1>
    <form method="post">
      <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
      <div class="field"><label>Username</label><input type="text" name="username" required autofocus autocomplete="username"></div>
      <div class="field"><label>Password</label><input type="password" name="password" required autocomplete="current-password"></div>
      <button class="btn" name="action" value="login">Log in</button>
    </form>
  </div>

<?php elseif ($view === 'account'): ?>
  <h1>Account</h1>
  <div class="card" style="max-width:480px">
    <p>Signed in as <strong><?= e($admin) ?></strong>.</p>
    <form method="post">
      <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
      <div class="field"><label>Current password</label><input type="password" name="current_password" required autocomplete="current-password"></div>
      <div class="field"><label>New password <span class="hint">(at least 10 characters)</span></label><input type="password" name="new_password" required minlength="10" autocomplete="new-password"></div>
      <div class="field"><label>Confirm new password</label><input type="password" name="new_password_confirm" required minlength="10" autocomplete="new-password"></div>
      <button class="btn" name="action" value="password">Change password</button>
    </form>
  </div>

<?php elseif ($view === 'list'):
  $products = db()->query('SELECT p.*, (SELECT COUNT(*) FROM product_images i WHERE i.product_id = p.id) AS photos
                           FROM products p ORDER BY sort_order, id')->fetchAll(); ?>
  <div class="actions" style="justify-content:space-between; margin-bottom:16px">
    <h1 style="margin:0">Products (<?= count($products) ?>)</h1>
    <a class="btn" href="<?= e($self) ?>?new=1">+ Add product</a>
  </div>
  <?php if (!$products): ?>
    <div class="card">No products yet. Add your first one.</div>
  <?php else: ?>
  <table>
    <thead><tr><th>Photo</th><th>Title</th><th class="hide-sm">Order</th><th class="hide-sm">Photos</th><th>Status</th><th></th></tr></thead>
    <tbody>
    <?php foreach ($products as $p): ?>
      <tr>
        <td><?php if ($p['main_image']): ?><img class="thumb" src="<?= e(public_url($p['main_image'])) ?>" alt=""><?php endif; ?></td>
        <td><strong><?= e($p['name_en']) ?></strong><br><span class="hint" dir="rtl"><?= e($p['name_ar']) ?></span></td>
        <td class="hide-sm"><?= (int) $p['sort_order'] ?></td>
        <td class="hide-sm"><?= (int) $p['photos'] ?></td>
        <td><span class="badge <?= $p['published'] ? '' : 'off' ?>"><?= $p['published'] ? 'Published' : 'Hidden' ?></span></td>
        <td>
          <div class="actions" style="justify-content:flex-end">
            <a class="btn small secondary" href="<?= e($self) ?>?edit=<?= (int) $p['id'] ?>">Edit</a>
            <form method="post" onsubmit="return confirm('Delete &quot;<?= e(addslashes($p['name_en'])) ?>&quot; and all its photos? This cannot be undone.')">
              <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
              <input type="hidden" name="id" value="<?= (int) $p['id'] ?>">
              <button class="btn small danger" name="action" value="delete">Delete</button>
            </form>
          </div>
        </td>
      </tr>
    <?php endforeach; ?>
    </tbody>
  </table>
  <?php endif; ?>

<?php elseif ($view === 'edit'):
  $id = (int) ($_POST['id'] ?? $_GET['edit'] ?? 0);
  $product = $id ? find_product($id) : null;
  if ($id && !$product) { flash('That product no longer exists.', 'error'); redirect(); }
  $images = $product ? product_images($id) : [];
  $features = isset($_POST['features']) ? (string) $_POST['features'] : ($product ? features_text($product['features']) : '');
  $published = $_SERVER['REQUEST_METHOD'] === 'POST' ? isset($_POST['published']) : (bool) ($product['published'] ?? true);
  $currentIcon = field_value($product, 'icon') ?: 'box';
?>
  <h1><?= $product ? 'Edit: ' . e($product['name_en']) : 'Add product' ?></h1>
  <form method="post" enctype="multipart/form-data">
    <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
    <input type="hidden" name="id" value="<?= (int) $id ?>">

    <div class="card">
      <h2 style="margin-top:0">Title &amp; text</h2>
      <div class="grid2">
        <div class="field"><label>Title (English) *</label><input type="text" name="name_en" required value="<?= e(field_value($product, 'name_en')) ?>"></div>
        <div class="field" dir="rtl"><label>العنوان (عربي) *</label><input type="text" name="name_ar" required value="<?= e(field_value($product, 'name_ar')) ?>"></div>
        <div class="field"><label>Tagline (English) <span class="hint">shown on product cards</span></label><input type="text" name="short_en" value="<?= e(field_value($product, 'short_en')) ?>"></div>
        <div class="field" dir="rtl"><label>الشعار المختصر (عربي)</label><input type="text" name="short_ar" value="<?= e(field_value($product, 'short_ar')) ?>"></div>
        <div class="field"><label>Category (English)</label><input type="text" name="category_en" value="<?= e(field_value($product, 'category_en')) ?>"></div>
        <div class="field" dir="rtl"><label>الفئة (عربي)</label><input type="text" name="category_ar" value="<?= e(field_value($product, 'category_ar')) ?>"></div>
      </div>
      <div class="field"><label>Description (English)</label><textarea name="description_en" class="rich" placeholder="Describe the product…"><?= e(sanitize_html(field_value($product, 'description_en'))) ?></textarea></div>
      <div class="field" dir="rtl"><label>الوصف (عربي)</label><textarea name="description_ar" class="rich" data-rtl="1" placeholder="اكتب وصف المنتج…"><?= e(sanitize_html(field_value($product, 'description_ar'))) ?></textarea></div>
      <div class="field">
        <label>Key capabilities <span class="hint">one per line, written as <code>English | العربية</code></span></label>
        <textarea name="features" placeholder="Fleet management | إدارة الأساطيل"><?= e($features) ?></textarea>
      </div>
    </div>

    <div class="card" style="margin-top:16px">
      <h2 style="margin-top:0">Main photo</h2>
      <?php if (!empty($product['main_image'])): ?>
        <img class="main-preview" src="<?= e(public_url($product['main_image'])) ?>" alt="">
        <input type="hidden" name="main_image_illustrative_present" value="1">
        <label class="check"><input type="checkbox" name="main_image_illustrative" <?= $product['main_image_illustrative'] ? 'checked' : '' ?>> Show an “Illustrative visual” label (tick this for concept art that is not a real screenshot)</label>
        <label class="check"><input type="checkbox" name="remove_main_image"> Remove the main photo</label>
      <?php endif; ?>
      <div class="field"><label><?= !empty($product['main_image']) ? 'Replace with a new photo' : 'Upload photo' ?> <span class="hint">JPG, PNG, WEBP or GIF, up to 8 MB</span></label>
        <input type="file" name="main_image" accept="image/jpeg,image/png,image/webp,image/gif"></div>
    </div>

    <div class="card" style="margin-top:16px">
      <h2 style="margin-top:0">Gallery photos</h2>
      <?php if ($images): ?>
        <p class="hint">Lower numbers show first. Tick “Remove” to delete a photo when you save.</p>
        <div class="gallery">
          <?php foreach ($images as $img): ?>
            <figure>
              <img src="<?= e(public_url($img['path'])) ?>" alt="">
              <figcaption>
                <input type="number" name="image_order[<?= (int) $img['id'] ?>]" value="<?= (int) $img['sort_order'] ?>" aria-label="Order">
                <label class="check" style="margin:0"><input type="checkbox" name="remove_image[<?= (int) $img['id'] ?>]"> Remove</label>
              </figcaption>
            </figure>
          <?php endforeach; ?>
        </div>
      <?php endif; ?>
      <div class="field" style="margin-top:12px"><label>Add photos <span class="hint">you can select several at once</span></label>
        <input type="file" name="gallery[]" multiple accept="image/jpeg,image/png,image/webp,image/gif"></div>
    </div>

    <div class="card" style="margin-top:16px">
      <h2 style="margin-top:0">Settings</h2>
      <div class="grid2">
        <div class="field"><label>Link name <span class="hint">e.g. <code>nexus-erp</code> → /solutions/nexus-erp. Leave empty to build it from the English title.</span></label>
          <input type="text" name="slug" pattern="[a-z0-9\-]*" value="<?= e(field_value($product, 'slug')) ?>"></div>
        <div class="field"><label>Display order <span class="hint">lower numbers show first</span></label>
          <input type="number" name="sort_order" value="<?= e(field_value($product, 'sort_order') ?: '100') ?>"></div>
        <div class="field"><label>Icon</label>
          <select name="icon"><?php foreach (PRODUCT_ICONS as $key => $label): ?>
            <option value="<?= e($key) ?>" <?= $key === $currentIcon ? 'selected' : '' ?>><?= e($label) ?></option>
          <?php endforeach; ?></select></div>
        <div class="field"><label>Visibility</label>
          <label class="check"><input type="checkbox" name="published" <?= $published ? 'checked' : '' ?>> Published on the website</label></div>
      </div>
    </div>

    <div class="actions" style="margin-top:20px">
      <button class="btn" name="action" value="save"><?= $product ? 'Save changes' : 'Add product' ?></button>
      <a class="btn secondary" href="<?= e($self) ?>">Back to products</a>
      <?php if ($product && $product['published']): ?>
        <a class="btn secondary" href="<?= e(rtrim($siteRoot, '/')) ?>/solutions/<?= e($product['slug']) ?>" target="_blank" rel="noopener">View on site ↗</a>
      <?php endif; ?>
    </div>
  </form>

<?php elseif ($view === 'messages'):
  $perPage = 30;
  $total = (int) db()->query('SELECT COUNT(*) FROM messages')->fetchColumn();
  $pages = max(1, (int) ceil($total / $perPage));
  $page = min($pages, max(1, (int) ($_GET['page'] ?? 1)));
  $stmt = db()->prepare('SELECT * FROM messages ORDER BY id DESC LIMIT ? OFFSET ?');
  $stmt->execute([$perPage, ($page - 1) * $perPage]);
  $messages = $stmt->fetchAll(); ?>
  <h1>Messages (<?= $total ?><?= $unread ? ", $unread unread" : '' ?>)</h1>
  <?php if (!$messages): ?>
    <div class="card">No messages yet. Submissions from the website's contact form appear here.</div>
  <?php else: ?>
  <table>
    <thead><tr><th>Received (UTC)</th><th>From</th><th class="hide-sm">Service</th><th class="hide-sm">Message</th><th></th></tr></thead>
    <tbody>
    <?php foreach ($messages as $m): ?>
      <tr class="<?= $m['is_read'] ? '' : 'unread' ?>">
        <td><?= e(substr($m['created_at'], 0, 16)) ?></td>
        <td><?= e($m['name']) ?><br><span class="excerpt"><?= e($m['email']) ?></span></td>
        <td class="hide-sm"><?= e($m['service']) ?></td>
        <td class="hide-sm excerpt"><?= e(mb_strimwidth(preg_replace('/\s+/u', ' ', $m['message']) ?? '', 0, 90, '…')) ?></td>
        <td><a class="btn small secondary" href="<?= e($self) ?>?message=<?= (int) $m['id'] ?>">Open</a></td>
      </tr>
    <?php endforeach; ?>
    </tbody>
  </table>
  <?php if ($pages > 1): ?>
    <div class="pager">
      <?php if ($page > 1): ?><a class="btn small secondary" href="<?= e($self) ?>?messages=1&amp;page=<?= $page - 1 ?>">← Newer</a><?php endif; ?>
      <span class="hint">Page <?= $page ?> of <?= $pages ?></span>
      <?php if ($page < $pages): ?><a class="btn small secondary" href="<?= e($self) ?>?messages=1&amp;page=<?= $page + 1 ?>">Older →</a><?php endif; ?>
    </div>
  <?php endif; ?>
  <?php endif; ?>

<?php elseif ($view === 'message'):
  $stmt = db()->prepare('SELECT * FROM messages WHERE id = ?');
  $stmt->execute([(int) $_GET['message']]);
  $m = $stmt->fetch();
  if (!$m) { flash('That message no longer exists.', 'error'); redirect('messages=1'); }
  $reply = 'mailto:' . rawurlencode($m['email']) . '?subject=' . rawurlencode('Re: Your inquiry to Grid-Teck'); ?>
  <h1>Message from <?= e($m['name']) ?></h1>
  <div class="card">
    <dl class="meta">
      <dt>Received</dt><dd><?= e($m['created_at']) ?> UTC</dd>
      <dt>Name</dt><dd><?= e($m['name']) ?></dd>
      <dt>Email</dt><dd><a href="<?= e($reply) ?>"><?= e($m['email']) ?></a></dd>
      <dt>Company</dt><dd><?= e($m['company'] !== '' ? $m['company'] : '—') ?></dd>
      <dt>Service</dt><dd><?= e($m['service']) ?></dd>
      <dt>Site language</dt><dd><?= $m['language'] === 'ar' ? 'Arabic' : 'English' ?></dd>
    </dl>
    <pre class="msg-body" dir="auto"><?= e($m['message']) ?></pre>
  </div>
  <div class="actions" style="margin-top:16px">
    <a class="btn" href="<?= e($reply) ?>">Reply by email</a>
    <form method="post">
      <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
      <input type="hidden" name="id" value="<?= (int) $m['id'] ?>">
      <button class="btn secondary" name="action" value="mark_unread">Mark as unread</button>
    </form>
    <form method="post" onsubmit="return confirm('Delete this message? This cannot be undone.')">
      <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
      <input type="hidden" name="id" value="<?= (int) $m['id'] ?>">
      <button class="btn danger" name="action" value="delete_message">Delete</button>
    </form>
    <a class="btn secondary" href="<?= e($self) ?>?messages=1">Back to messages</a>
  </div>

<?php elseif ($view === 'content'):
  $s = settings();
  $val = fn (string $k) => (string) ($_POST[$k] ?? $s[$k] ?? '');
  $statRows = isset($_POST['stats']) ? array_values(array_map(fn ($r) => ['value' => $r['value'] ?? '', 'label' => [$r['label_en'] ?? '', $r['label_ar'] ?? ''], 'icon' => $r['icon'] ?? ''], (array) $_POST['stats'])) : stats_rows();
  $slots = min(8, max(4, count($statRows) + 2)); ?>
  <h1>Site content</h1>
  <form method="post">
    <input type="hidden" name="csrf" value="<?= e($csrf) ?>">

    <div class="card">
      <h2 style="margin-top:0">Contact page</h2>
      <p class="hint">Shown beside the contact form. Leave email or phone empty to hide that line.</p>
      <div class="grid2">
        <div class="field"><label>Heading (English)</label><input type="text" name="contact_heading_en" value="<?= e($val('contact_heading_en')) ?>"></div>
        <div class="field" dir="rtl"><label>العنوان (عربي)</label><input type="text" name="contact_heading_ar" value="<?= e($val('contact_heading_ar')) ?>"></div>
        <div class="field"><label>Intro text (English)</label><textarea name="contact_intro_en"><?= e($val('contact_intro_en')) ?></textarea></div>
        <div class="field" dir="rtl"><label>النص التعريفي (عربي)</label><textarea name="contact_intro_ar"><?= e($val('contact_intro_ar')) ?></textarea></div>
        <div class="field"><label>Email</label><input type="email" name="contact_email" value="<?= e($val('contact_email')) ?>" placeholder="info@example.com"></div>
        <div class="field"><label>Phone</label><input type="text" name="contact_phone" dir="ltr" value="<?= e($val('contact_phone')) ?>" placeholder="+962 6 000 0000"></div>
        <div class="field"><label>Location (English)</label><input type="text" name="contact_location_en" value="<?= e($val('contact_location_en')) ?>"></div>
        <div class="field" dir="rtl"><label>الموقع (عربي)</label><input type="text" name="contact_location_ar" value="<?= e($val('contact_location_ar')) ?>"></div>
      </div>
    </div>

    <div class="card" style="margin-top:16px">
      <h2 style="margin-top:0">Home page stats</h2>
      <p class="hint">The figures bar on the home page, in this order. Clear a row's figure to hide it; clear all to hide the bar.</p>
      <div class="stats-row hide-sm"><label>Figure</label><label>Label (English)</label><label dir="rtl">التسمية (عربي)</label><label>Icon</label></div>
      <?php for ($i = 0; $i < $slots; $i++): $r = $statRows[$i] ?? ['value' => '', 'label' => ['', ''], 'icon' => 'projects']; ?>
        <div class="stats-row">
          <input type="text" name="stats[<?= $i ?>][value]" value="<?= e((string) $r['value']) ?>" placeholder="e.g. 500+" aria-label="Figure">
          <input type="text" name="stats[<?= $i ?>][label_en]" value="<?= e((string) ($r['label'][0] ?? '')) ?>" placeholder="Projects Delivered" aria-label="Label (English)">
          <input type="text" name="stats[<?= $i ?>][label_ar]" dir="rtl" value="<?= e((string) ($r['label'][1] ?? '')) ?>" placeholder="مشروع منجز" aria-label="Label (Arabic)">
          <select name="stats[<?= $i ?>][icon]" aria-label="Icon"><?php foreach (STAT_ICONS as $key => $label): ?>
            <option value="<?= e($key) ?>" <?= $key === $r['icon'] ? 'selected' : '' ?>><?= e($label) ?></option>
          <?php endforeach; ?></select>
        </div>
      <?php endfor; ?>
    </div>

    <div class="actions" style="margin-top:20px">
      <button class="btn" name="action" value="save_content">Save content</button>
      <a class="btn secondary" href="<?= e($siteRoot) ?>" target="_blank" rel="noopener">View site ↗</a>
    </div>
  </form>
<?php endif; ?>
</div>
<?php if ($view === 'edit'): ?>
<script src="<?= e($site) ?>/admin/vendor/quill/quill.js"></script>
<script>
  // Rich text for product descriptions. Without the script the plain textareas still work.
  if (window.Quill) {
    document.querySelectorAll('textarea.rich').forEach(function (area) {
      var box = document.createElement('div');
      box.className = 'rich-box' + (area.dataset.rtl ? ' rtl' : '');
      var editor = document.createElement('div');
      box.appendChild(editor);
      area.after(box);
      area.hidden = true;
      var quill = new Quill(editor, {
        theme: 'snow',
        placeholder: area.placeholder,
        modules: { toolbar: [
          [{ header: [2, 3, false] }],
          ['bold', 'italic', 'underline', 'strike'],
          [{ list: 'ordered' }, { list: 'bullet' }],
          ['blockquote', 'link'],
          ['clean']
        ] }
      });
      // The textarea holds server-sanitized HTML.
      quill.clipboard.dangerouslyPasteHTML(area.value, 'silent');
      area.form.addEventListener('submit', function () {
        area.value = quill.getText().trim() === '' ? '' : quill.getSemanticHTML();
      });
    });
  }
</script>
<?php endif; ?>
</body>
</html>
