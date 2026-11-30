<?php
/**
 * Public read-only products API for the website.
 *   GET api.php?resource=products            → published products, in display order
 *   GET api.php?resource=product&slug=<slug> → one published product, or 404
 */

declare(strict_types=1);

require __DIR__ . '/lib.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: public, max-age=60');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(405, ['error' => 'Method not allowed']);
}

try {
    $resource = $_GET['resource'] ?? 'products';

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

    respond(404, ['error' => 'Unknown resource']);
} catch (Throwable $e) {
    error_log('[sonex-cms] ' . $e);
    respond(500, ['error' => 'Server error']);
}
