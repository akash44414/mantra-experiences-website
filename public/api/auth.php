<?php
require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    sendJson([
        'authenticated' => isAdminAuthenticated(),
        'mode' => 'cpanel-php-mysql',
    ]);
}

if ($method === 'POST') {
    $body = readJsonInput();
    $password = $body['password'] ?? '';
    if (!verifyAdminPassword($password)) {
        sendJson(['error' => 'Incorrect admin password.'], 401);
    }
    setAdminCookie();
    sendJson(['authenticated' => true, 'mode' => 'cpanel-php-mysql']);
}

if ($method === 'DELETE') {
    clearAdminCookie();
    sendJson(['authenticated' => false]);
}

sendJson(['error' => 'Method not allowed.'], 405);
