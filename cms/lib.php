<?php
/**
 * Grid-Teck CMS core: SQLite database, schema, seed data, auth and image uploads.
 * Plain PHP 8.1+ with pdo_sqlite; no Composer dependencies, runs on shared hosting.
 */

declare(strict_types=1);

const CMS_DIR = __DIR__;
const DATA_DIR = CMS_DIR . '/data';
const UPLOAD_DIR = CMS_DIR . '/uploads';
const DB_FILE = DATA_DIR . '/sonex.sqlite';
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/webp' => 'webp',
    'image/gif' => 'gif',
];
/** Icon keys the website knows how to render (see src/lib/cms.ts). */
const PRODUCT_ICONS = [
    'layers' => 'Layers (ERP / platform)',
    'users' => 'Users (workforce / crew)',
    'shield' => 'Shield (safety / security)',
    'truck' => 'Truck (transport / logistics)',
    'graduation' => 'Graduation cap (education)',
    'chart' => 'Chart (finance / analytics)',
    'contact' => 'Contact card (HR)',
    'cart' => 'Cart (procurement / commerce)',
    'box' => 'Box (generic)',
];
/** Icon keys for the home page stats bar (see statIcons in src/lib/cms.ts). */
const STAT_ICONS = [
    'projects' => 'Layers (projects)',
    'clients' => 'Users (clients)',
    'satisfaction' => 'Star (satisfaction)',
    'industries' => 'Building (industries)',
    'years' => 'Clock (years)',
    'awards' => 'Award (awards)',
    'countries' => 'Globe (countries)',
    'support' => 'Headset (support)',
];
/** Editable site text, with the values the site launched with. */
const SETTING_DEFAULTS = [
    'contact_heading_en' => 'Good things start with a conversation.',
    'contact_heading_ar' => 'الأشياء الرائعة تبدأ بمحادثة.',
    'contact_intro_en' => 'Share your ambition. We’ll explore the right technology approach for your business.',
    'contact_intro_ar' => 'شاركنا طموحك لنستكشف النهج التقني المناسب لأعمالك.',
    'contact_email' => '',
    'contact_phone' => '',
    'contact_location_en' => 'Amman, Jordan',
    'contact_location_ar' => 'عمّان، الأردن',
    'stats' => '[{"value":"500+","label":["Projects Delivered","مشروع منجز"],"icon":"projects"},{"value":"50+","label":["Enterprise Clients","عميل مؤسسي"],"icon":"clients"},{"value":"98%","label":["Client Satisfaction","رضا العملاء"],"icon":"satisfaction"},{"value":"10+","label":["Industries Served","قطاع نخدمه"],"icon":"industries"}]',
];

function db(): PDO
{
    static $pdo = null;
    if ($pdo) {
        return $pdo;
    }
    if (!is_dir(DATA_DIR)) {
        mkdir(DATA_DIR, 0755, true);
    }
    $fresh = !file_exists(DB_FILE);
    $pdo = new PDO('sqlite:' . DB_FILE, null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $pdo->exec('PRAGMA foreign_keys = ON');
    $pdo->exec('PRAGMA journal_mode = WAL');
    migrate($pdo);
    if ($fresh) {
        seed($pdo);
    }
    return $pdo;
}

function migrate(PDO $pdo): void
{
    $pdo->exec(<<<SQL
        CREATE TABLE IF NOT EXISTS admins (
            id INTEGER PRIMARY KEY,
            username TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY,
            slug TEXT NOT NULL UNIQUE,
            name_en TEXT NOT NULL,
            name_ar TEXT NOT NULL,
            short_en TEXT NOT NULL DEFAULT '',
            short_ar TEXT NOT NULL DEFAULT '',
            category_en TEXT NOT NULL DEFAULT '',
            category_ar TEXT NOT NULL DEFAULT '',
            description_en TEXT NOT NULL DEFAULT '',
            description_ar TEXT NOT NULL DEFAULT '',
            features TEXT NOT NULL DEFAULT '[]',
            icon TEXT NOT NULL DEFAULT 'box',
            main_image TEXT,
            main_image_illustrative INTEGER NOT NULL DEFAULT 0,
            sort_order INTEGER NOT NULL DEFAULT 0,
            published INTEGER NOT NULL DEFAULT 1,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS product_images (
            id INTEGER PRIMARY KEY,
            product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
            path TEXT NOT NULL,
            sort_order INTEGER NOT NULL DEFAULT 0
        );
        CREATE INDEX IF NOT EXISTS product_images_product ON product_images(product_id, sort_order);
        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL DEFAULT ''
        );
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            company TEXT NOT NULL DEFAULT '',
            service TEXT NOT NULL DEFAULT '',
            message TEXT NOT NULL,
            language TEXT NOT NULL DEFAULT 'en',
            ip_hash TEXT NOT NULL DEFAULT '',
            is_read INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS messages_ip ON messages(ip_hash, created_at);
    SQL);
    // Missing settings get their defaults; values the admin already saved are kept.
    $add = $pdo->prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
    foreach (SETTING_DEFAULTS + ['ip_salt' => bin2hex(random_bytes(16))] as $key => $value) {
        $add->execute([$key, $value]);
    }
}

/** The eight launch products, with the site's concept artwork as their main image. */
function seed(PDO $pdo): void
{
    $art = ['/media/sonex/cube-analytics.webp', '/media/sonex/cube-cloud.webp', '/media/sonex/cube-circuit.webp', '/media/sonex/cube-ai.webp'];
    $rows = [
        ['nexus-erp', 'Nexus ERP', 'نكسس ERP', 'Your business. One connected platform.', 'أعمالك في منصة واحدة مترابطة.', 'Enterprise resource planning', 'تخطيط موارد المؤسسات', 'An integrated enterprise resource planning platform that connects business operations, departments, and resources through one centralized system.', 'منصة متكاملة لتخطيط موارد المؤسسات تربط العمليات والأقسام والموارد في نظام مركزي واحد.', 'layers', [['Business operations', 'عمليات الأعمال'], ['Department coordination', 'تنسيق الأقسام'], ['Resource management', 'إدارة الموارد'], ['Centralized information', 'معلومات مركزية']]],
        ['crew-management', 'Crew Management System', 'نظام إدارة الطواقم', 'People, schedules, and operations in sync.', 'الأفراد والجداول والعمليات بتناغم.', 'Workforce operations', 'عمليات القوى العاملة', 'A workforce management solution for organizing crew information, schedules, assignments, and operational activities.', 'حل لإدارة القوى العاملة وتنظيم معلومات الطواقم والجداول والتكليفات والأنشطة التشغيلية.', 'users', [['Crew information', 'معلومات الطواقم'], ['Scheduling', 'الجدولة'], ['Assignments', 'التكليفات'], ['Operational activities', 'الأنشطة التشغيلية']]],
        ['safety-management', 'Safety Management System', 'نظام إدارة السلامة', 'A safer workplace. A clearer picture.', 'بيئة عمل أكثر أماناً ورؤية أوضح.', 'Safety & compliance', 'السلامة والامتثال', 'A digital platform for managing safety procedures, incidents, risk assessments, inspections, and compliance activities.', 'منصة رقمية لإدارة إجراءات السلامة والحوادث وتقييم المخاطر والتفتيش وأنشطة الامتثال.', 'shield', [['Safety procedures', 'إجراءات السلامة'], ['Incident management', 'إدارة الحوادث'], ['Risk assessments', 'تقييم المخاطر'], ['Inspections & compliance', 'التفتيش والامتثال']]],
        ['transportation-management', 'Transportation Management System', 'نظام إدارة النقل', 'Moving operations forward, seamlessly.', 'عمليات نقل تتقدم بسلاسة.', 'Transport & logistics', 'النقل والخدمات اللوجستية', 'A solution for managing fleets, coordinating logistics, tracking operations, and optimizing transportation workflows.', 'حل لإدارة الأساطيل وتنسيق الخدمات اللوجستية وتتبع العمليات وتحسين سير أعمال النقل.', 'truck', [['Fleet management', 'إدارة الأساطيل'], ['Logistics coordination', 'تنسيق الخدمات اللوجستية'], ['Operations tracking', 'تتبع العمليات'], ['Transportation workflows', 'سير أعمال النقل']]],
        ['education-training', 'Education & Training Management System', 'نظام إدارة التعليم والتدريب', 'A smarter foundation for learning.', 'أساس أذكى للتعلم.', 'Education & training', 'التعليم والتدريب', 'A centralized platform for managing courses, training programs, users, assessments, and educational activities.', 'منصة مركزية لإدارة الدورات والبرامج التدريبية والمستخدمين والتقييمات والأنشطة التعليمية.', 'graduation', [['Course management', 'إدارة الدورات'], ['Training programs', 'البرامج التدريبية'], ['User management', 'إدارة المستخدمين'], ['Assessments', 'التقييمات']]],
        ['financial-management', 'Financial Management System', 'نظام الإدارة المالية', 'Clarity and control for every financial decision.', 'وضوح وتحكم لكل قرار مالي.', 'Finance & administration', 'المالية والإدارة', 'A business financial platform for organizing financial operations, transactions, budgets, and reporting.', 'منصة مالية للأعمال لتنظيم العمليات المالية والمعاملات والميزانيات والتقارير.', 'chart', [['Financial operations', 'العمليات المالية'], ['Transactions', 'المعاملات'], ['Budgets', 'الميزانيات'], ['Financial reporting', 'التقارير المالية']]],
        ['hr-management', 'Human Resources Management System', 'نظام إدارة الموارد البشرية', 'Put your people at the heart of your business.', 'ضع أفرادك في قلب أعمالك.', 'Human resources', 'الموارد البشرية', 'A comprehensive HR solution for managing employee information, attendance, leave, recruitment, and HR workflows.', 'حل شامل للموارد البشرية لإدارة معلومات الموظفين والحضور والإجازات والتوظيف وسير العمل.', 'contact', [['Employee information', 'معلومات الموظفين'], ['Attendance & leave', 'الحضور والإجازات'], ['Recruitment', 'التوظيف'], ['HR workflows', 'سير عمل الموارد البشرية']]],
        ['procurement-management', 'Procurement Management System', 'نظام إدارة المشتريات', 'From request to purchase. Without the friction.', 'من الطلب إلى الشراء دون تعقيد.', 'Purchasing & suppliers', 'المشتريات والموردون', 'A procurement platform for streamlining purchasing operations, supplier management, purchase requests, and approval workflows.', 'منصة مشتريات لتبسيط عمليات الشراء وإدارة الموردين وطلبات الشراء ومسارات الموافقة.', 'cart', [['Purchasing operations', 'عمليات الشراء'], ['Supplier management', 'إدارة الموردين'], ['Purchase requests', 'طلبات الشراء'], ['Approval workflows', 'مسارات الموافقة']]],
    ];
    $stmt = $pdo->prepare(
        'INSERT INTO products (slug, name_en, name_ar, short_en, short_ar, category_en, category_ar,
            description_en, description_ar, icon, features, main_image, main_image_illustrative, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)'
    );
    foreach ($rows as $i => $r) {
        $features = array_pop($r);
        $stmt->execute([...$r, json_encode($features, JSON_UNESCAPED_UNICODE), $art[$i % 4], ($i + 1) * 10]);
    }
}

/* ---------- products ---------- */

/** Public JSON shape consumed by the website. */
function product_to_public(array $p, array $images = []): array
{
    return [
        'slug' => $p['slug'],
        'name' => [$p['name_en'], $p['name_ar']],
        'short' => [$p['short_en'], $p['short_ar']],
        'category' => [$p['category_en'], $p['category_ar']],
        // Plain text for the page header and meta tags; sanitized HTML for the overview.
        'description' => [html_to_text($p['description_en']), html_to_text($p['description_ar'])],
        'descriptionHtml' => [sanitize_html($p['description_en']), sanitize_html($p['description_ar'])],
        'features' => json_decode($p['features'], true) ?: [],
        'icon' => $p['icon'],
        'image' => $p['main_image'] ? public_url($p['main_image']) : null,
        'imageIllustrative' => (bool) $p['main_image_illustrative'],
        'gallery' => array_map(fn ($img) => public_url($img['path']), $images),
    ];
}

function product_images(int $productId): array
{
    $stmt = db()->prepare('SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order, id');
    $stmt->execute([$productId]);
    return $stmt->fetchAll();
}

/**
 * Stored paths are either site-absolute ("/media/...", shipped with the website)
 * or relative to the CMS folder ("uploads/..."), which is served under the CMS URL.
 */
function public_url(string $path): string
{
    if (str_starts_with($path, '/') || preg_match('#^https?://#', $path)) {
        return $path;
    }
    return cms_base_url() . '/' . $path;
}

/** URL path of the CMS folder, e.g. "/cms", derived from where api.php is served. */
function cms_base_url(): string
{
    $script = str_replace('\\', '/', $_SERVER['SCRIPT_NAME'] ?? '/cms/api.php');
    $dir = dirname($script);
    if (str_ends_with($dir, '/admin')) {
        $dir = dirname($dir);
    }
    return rtrim($dir, '/');
}

/* ---------- settings ---------- */

function settings(): array
{
    static $cache = null;
    if ($cache === null) {
        $cache = db()->query('SELECT key, value FROM settings')->fetchAll(PDO::FETCH_KEY_PAIR) + SETTING_DEFAULTS;
    }
    return $cache;
}

function save_settings(array $values): void
{
    $stmt = db()->prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
    foreach ($values as $key => $value) {
        $stmt->execute([$key, $value]);
    }
}

/** Stats rows as saved: [['value' => '500+', 'label' => [en, ar], 'icon' => 'projects'], ...]. */
function stats_rows(): array
{
    $rows = json_decode(settings()['stats'] ?? '[]', true);
    return is_array($rows) ? $rows : [];
}

/** Public JSON shape for the contact page details and the home stats bar. */
function settings_to_public(): array
{
    $s = settings();
    $pair = fn (string $k) => trim($s[$k . '_en']) === '' && trim($s[$k . '_ar']) === ''
        ? null : [$s[$k . '_en'], $s[$k . '_ar'] !== '' ? $s[$k . '_ar'] : $s[$k . '_en']];
    return [
        'contact' => [
            'heading' => $pair('contact_heading'),
            'intro' => $pair('contact_intro'),
            'email' => trim($s['contact_email']) ?: null,
            'phone' => trim($s['contact_phone']) ?: null,
            'location' => $pair('contact_location'),
        ],
        'stats' => array_values(array_filter(stats_rows(), fn ($r) => trim((string) ($r['value'] ?? '')) !== '')),
    ];
}

/* ---------- rich text ---------- */

/** Tags the product description editor may produce; anything else is unwrapped or dropped. */
const RICH_TAGS = ['p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'ul', 'ol', 'li', 'h2', 'h3', 'h4', 'blockquote', 'a'];
/** Tags removed together with their content. */
const RICH_DROP = ['script', 'style', 'iframe', 'frame', 'object', 'embed', 'template', 'svg', 'math', 'noscript', 'textarea', 'select', 'button', 'input', 'form', 'head', 'title', 'meta', 'link', 'img', 'video', 'audio'];

/** Wraps plain text (old descriptions) in paragraphs. */
function text_to_html(string $text): string
{
    $paras = preg_split('/\R\s*\R/u', trim($text)) ?: [];
    return implode('', array_map(fn ($p) => '<p>' . nl2br(e(trim($p)), false) . '</p>', array_filter($paras, fn ($p) => trim($p) !== '')));
}

/**
 * Reduces editor HTML to a small whitelist: no attributes except a safe href on links.
 * Runs on save and again on output, so stored HTML is never trusted as-is.
 */
function sanitize_html(string $html): string
{
    $html = trim($html);
    if ($html === '') {
        return '';
    }
    if (!preg_match('/<[a-z!\/]/i', $html)) {
        return text_to_html($html);
    }
    if (!class_exists(DOMDocument::class)) {
        return text_to_html(html_to_text($html));
    }
    $doc = new DOMDocument();
    $prev = libxml_use_internal_errors(true);
    $doc->loadHTML('<?xml encoding="UTF-8"><div>' . $html . '</div>', LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD | LIBXML_NONET);
    libxml_clear_errors();
    libxml_use_internal_errors($prev);
    $root = $doc->getElementsByTagName('div')->item(0);
    if (!$root) {
        return '';
    }
    clean_rich_node($root);
    $out = '';
    foreach ($root->childNodes as $child) {
        $out .= $doc->saveHTML($child);
    }
    $out = str_replace(['&nbsp;', "\u{00A0}"], ' ', $out);
    // Editors leave empty paragraphs at the end; they only add space.
    $out = preg_replace('#(\s*<p>(\s|<br>)*</p>)+\s*$#', '', $out) ?? $out;
    return trim(html_to_text($out)) === '' ? '' : trim($out);
}

function clean_rich_node(DOMNode $node): void
{
    foreach (iterator_to_array($node->childNodes) as $child) {
        if ($child instanceof DOMText) {
            continue;
        }
        if (!$child instanceof DOMElement) {
            $node->removeChild($child);
            continue;
        }
        $tag = strtolower($child->tagName);
        if (in_array($tag, RICH_DROP, true)) {
            $node->removeChild($child);
            continue;
        }
        // Block wrappers become paragraphs and h1 becomes h2 (the page already has an h1).
        $rename = ['div' => 'p', 'h1' => 'h2', 'h5' => 'h4', 'h6' => 'h4'][$tag] ?? null;
        if ($rename) {
            $new = $child->ownerDocument->createElement($rename);
            while ($child->firstChild) {
                $new->appendChild($child->firstChild);
            }
            $node->replaceChild($new, $child);
            $child = $new;
            $tag = $rename;
        }
        clean_rich_node($child);
        if (!in_array($tag, RICH_TAGS, true)) {
            while ($child->firstChild) {
                $node->insertBefore($child->firstChild, $child);
            }
            $node->removeChild($child);
            continue;
        }
        $href = $tag === 'a' ? trim($child->getAttribute('href')) : '';
        foreach (iterator_to_array($child->attributes) as $attr) {
            $child->removeAttribute($attr->name);
        }
        if ($tag === 'a') {
            if (preg_match('#^(https?://|mailto:|tel:|/(?!/))#i', $href)) {
                $child->setAttribute('href', $href);
                if (preg_match('#^https?://#i', $href)) {
                    $child->setAttribute('target', '_blank');
                    $child->setAttribute('rel', 'noopener noreferrer');
                }
            } else {
                while ($child->firstChild) {
                    $node->insertBefore($child->firstChild, $child);
                }
                $node->removeChild($child);
            }
        }
    }
}

/** Readable plain text from description HTML (or plain text), for meta tags and headers. */
function html_to_text(string $html): string
{
    $html = preg_replace('#<(script|style)\b.*?</\1\s*>#is', ' ', $html) ?? $html;
    $html = preg_replace('#<(br|/p|/li|/h[1-6]|/blockquote|/div)\b[^>]*>#i', ' ', $html) ?? $html;
    $text = html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    return trim(preg_replace('/\s+/u', ' ', $text) ?? $text);
}

/* ---------- contact messages ---------- */

function unread_message_count(): int
{
    return (int) db()->query('SELECT COUNT(*) FROM messages WHERE is_read = 0')->fetchColumn();
}

/** Visitor IP, hashed with a per-install salt: enough to rate-limit, without storing the address. */
function client_ip_hash(): string
{
    return hash('sha256', (settings()['ip_salt'] ?? '') . '|' . ($_SERVER['REMOTE_ADDR'] ?? ''));
}

/* ---------- uploads ---------- */

/**
 * Validates and stores one entry from $_FILES. Returns the stored relative path,
 * null when no file was chosen, or throws with a user-facing message.
 */
function store_upload(array $file): ?string
{
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    if ($file['error'] !== UPLOAD_ERR_OK) {
        throw new RuntimeException('Upload failed (error code ' . (int) $file['error'] . '). The file may be larger than the server allows.');
    }
    if ($file['size'] > MAX_UPLOAD_BYTES) {
        throw new RuntimeException('Each image must be 8 MB or smaller.');
    }
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    if (!isset(ALLOWED_IMAGE_TYPES[$mime]) || @getimagesize($file['tmp_name']) === false) {
        throw new RuntimeException('Only JPG, PNG, WEBP or GIF images are allowed.');
    }
    $sub = date('Y/m');
    $dir = UPLOAD_DIR . '/' . $sub;
    if (!is_dir($dir) && !mkdir($dir, 0755, true)) {
        throw new RuntimeException('Could not create the uploads folder. Check folder permissions.');
    }
    $name = bin2hex(random_bytes(12)) . '.' . ALLOWED_IMAGE_TYPES[$mime];
    if (!move_uploaded_file($file['tmp_name'], "$dir/$name")) {
        throw new RuntimeException('Could not save the uploaded image.');
    }
    return "uploads/$sub/$name";
}

/** Normalizes a multi-file input (name="x[]") into a list of single-file arrays. */
function uploaded_files(string $field): array
{
    $f = $_FILES[$field] ?? null;
    if (!$f || !is_array($f['name'])) {
        return [];
    }
    $out = [];
    foreach ($f['name'] as $i => $_) {
        $out[] = ['name' => $f['name'][$i], 'type' => $f['type'][$i], 'tmp_name' => $f['tmp_name'][$i], 'error' => $f['error'][$i], 'size' => $f['size'][$i]];
    }
    return $out;
}

/** Deletes an uploaded file; leaves site-shipped artwork ("/media/...") alone. */
function delete_upload(?string $path): void
{
    if (!$path || !str_starts_with($path, 'uploads/') || str_contains($path, '..')) {
        return;
    }
    $full = CMS_DIR . '/' . $path;
    if (is_file($full)) {
        @unlink($full);
    }
}

/* ---------- auth ---------- */

function start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    $https = ($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off';
    session_name('sonex_admin');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => cms_base_url() . '/admin',
        'secure' => $https,
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    session_start();
}

function current_admin(): ?string
{
    return $_SESSION['admin'] ?? null;
}

function admin_count(): int
{
    return (int) db()->query('SELECT COUNT(*) FROM admins')->fetchColumn();
}

function csrf_token(): string
{
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function check_csrf(): void
{
    if (!hash_equals($_SESSION['csrf'] ?? '', (string) ($_POST['csrf'] ?? ''))) {
        http_response_code(400);
        exit('Your session expired. Go back, refresh the page and try again.');
    }
}

function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}
