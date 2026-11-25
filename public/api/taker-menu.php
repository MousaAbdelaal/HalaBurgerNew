<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=60');

$branchId = isset($_GET['branchId']) ? (int) $_GET['branchId'] : 27;
if ($branchId <= 0) {
    $branchId = 27;
}

$deliveryType = (isset($_GET['deliveryType']) && $_GET['deliveryType'] === 'd') ? 'd' : 'p';
$base = 'https://halaburger.my.taker.io/api';

function fetchJson(string $url, array $headers = ['Accept: application/json']): ?array {
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_TIMEOUT => 10,
            CURLOPT_HTTPHEADER => $headers,
        ]);
        $body = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if ($body !== false && $code >= 200 && $code < 300) {
            $decoded = json_decode($body, true);
            return is_array($decoded) ? $decoded : null;
        }
        return null;
    }

    $context = stream_context_create([
        'http' => [
            'method' => 'GET',
            'timeout' => 10,
            'header' => implode("\r\n", $headers),
        ],
    ]);
    $body = @file_get_contents($url, false, $context);
    if ($body === false) {
        return null;
    }
    $decoded = json_decode($body, true);
    return is_array($decoded) ? $decoded : null;
}

$branchesUrl = "{$base}/v4/branches?per_page=200&sort_field=location&is_delete=0&status=1";
$menuUrl = "{$base}/v4/categories/products?branch_id={$branchId}&delivery_type={$deliveryType}&from=0&with_featured=1";

$branches = fetchJson($branchesUrl, ['Accept: application/json']);
$menu = fetchJson($menuUrl, ['Accept: application/json', 'Accept-Language: en,ar']);

if ($branches === null || $menu === null) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Upstream Taker API unavailable']);
    exit;
}

echo json_encode([
    'ok' => true,
    'branchId' => $branchId,
    'deliveryType' => $deliveryType,
    'branches' => $branches,
    'menu' => $menu,
]);
