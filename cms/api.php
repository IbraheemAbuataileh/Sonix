<?php
/**
 * Public API for the website.
 *   GET  api.php?resource=products            → published products, in display order
 *   GET  api.php?resource=product&slug=<slug> → one published product, or 404
 *   GET  api.php?resource=settings            → contact page details and home page stats
 *   POST api.php?resource=contact             → stores a contact form message (JSON body)
 */

declare(strict_types=1);

require __DIR__ . '/lib.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

/** Messages allowed per visitor: 5 per 10 minutes and 20 per day. */
const CONTACT_LIMITS = [['-10 minutes', 5], ['-1 day', 20]];

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

/** Trims a submitted field and drops control characters (keeping line breaks and tabs). */
function clean_field(mixed $value): string
{
    if (!is_string($value) || !mb_check_encoding($value, 'UTF-8')) {
        return '';
    }
    return trim(preg_replace('/[^\P{Cc}\n\t]/u', '', str_replace("\r\n", "\n", $value)) ?? '');
}

function handle_contact(): never
{
    header('Cache-Control: no-store');
    // Requiring JSON means other sites cannot post here with a plain HTML form.
    if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
        respond(415, ['error' => 'Send the form as JSON']);
    }
    $input = json_decode((string) file_get_contents('php://input', false, null, 0, 32_000), true);
    if (!is_array($input)) {
        respond(400, ['error' => 'Invalid request']);
    }
    // Honeypot: a field hidden from people. Bots that fill it get a normal-looking reply.
    if (clean_field($input['website'] ?? '') !== '') {
        respond(201, ['ok' => true]);
    }

    $data = [
        'name' => clean_field($input['name'] ?? ''),
        'email' => clean_field($input['email'] ?? ''),
        'company' => clean_field($input['company'] ?? ''),
        'service' => clean_field($input['service'] ?? ''),
        'message' => clean_field($input['message'] ?? ''),
    ];
    $limits = ['name' => 120, 'email' => 200, 'company' => 160, 'service' => 120, 'message' => 5000];
    $invalid = [];
    foreach ($limits as $key => $max) {
        if (mb_strlen($data[$key]) > $max) {
            $invalid[] = $key;
        }
    }
    foreach (['name', 'service', 'message'] as $key) {
        if ($data[$key] === '') {
            $invalid[] = $key;
        }
    }
    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        $invalid[] = 'email';
    }
    if ($invalid) {
        respond(422, ['error' => 'Please check the highlighted fields', 'fields' => array_values(array_unique($invalid))]);
    }

    $ip = client_ip_hash();
    $count = db()->prepare("SELECT COUNT(*) FROM messages WHERE ip_hash = ? AND created_at > datetime('now', ?)");
    foreach (CONTACT_LIMITS as [$window, $max]) {
        $count->execute([$ip, $window]);
        if ((int) $count->fetchColumn() >= $max) {
            respond(429, ['error' => 'Too many messages. Please try again later.']);
        }
    }

    db()->prepare('INSERT INTO messages (name, email, company, service, message, language, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?)')
        ->execute([...array_values($data), ($input['language'] ?? '') === 'ar' ? 'ar' : 'en', $ip]);
    respond(201, ['ok' => true]);
}

try {
    $resource = $_GET['resource'] ?? 'products';
    $method = $_SERVER['REQUEST_METHOD'];

    if ($resource === 'contact') {
        if ($method !== 'POST') {
            respond(405, ['error' => 'Method not allowed']);
        }
        handle_contact();
    }

    if ($method !== 'GET') {
        respond(405, ['error' => 'Method not allowed']);
    }
    header('Cache-Control: public, max-age=60');

    if ($resource === 'products') {
        $rows = db()->query('SELECT * FROM products WHERE published = 1 ORDER BY sort_order, id')->fetchAll();
        respond(200, ['products' => array_map(fn ($p) => product_to_public($p, product_images((int) $p['id'])), $rows)]);
    }

    if ($resource === 'product') {
        $stmt = db()->prepare('SELECT * FROM products WHERE slug = ? AND published = 1');
        $stmt->execute([(string) ($_GET['slug'] ?? '')]);
        $p = $stmt->fetch();
        if (!$p) {
            respond(404, ['error' => 'Product not found']);
        }
        respond(200, ['product' => product_to_public($p, product_images((int) $p['id']))]);
    }

    if ($resource === 'settings') {
        respond(200, settings_to_public());
    }

    respond(404, ['error' => 'Unknown resource']);
} catch (Throwable $e) {
    error_log('[sonex-cms] ' . $e);
    header('Cache-Control: no-store');
    respond(500, ['error' => 'Server error']);
}
