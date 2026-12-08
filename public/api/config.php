<?php
/**
 * Mantra Experiences LLP — cPanel MySQL & Admin Auth Configuration
 *
 * Update DB_NAME, DB_USER, DB_PASS, ADMIN_PASSWORD, and SESSION_SECRET
 * right after creating the MySQL database in cPanel -> MySQL Databases.
 */

define('DB_HOST', 'localhost');
define('DB_NAME', 'CHANGE_ME_DB_NAME');
define('DB_USER', 'CHANGE_ME_DB_USER');
define('DB_PASS', 'CHANGE_ME_DB_PASSWORD');
define('DB_CHARSET', 'utf8mb4');

// Change this before uploading to production cPanel!
// You may use either a strong plain password or generate a bcrypt hash via password_hash().
define('ADMIN_PASSWORD', 'MantraAdmin@2026');
define('ADMIN_PASSWORD_HASH', '');

// Change this random secret string (32+ characters) for cookie signing.
define('SESSION_SECRET', 'CHANGE_THIS_TO_A_LONG_RANDOM_SECRET_KEY_2026');
define('COOKIE_NAME', 'mantra_admin_session');
define('COOKIE_TTL', 60 * 60 * 24 * 7); // 7 days

function sendJson($data, $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function getDb() {
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }

    if (DB_NAME === 'CHANGE_ME_DB_NAME' || DB_USER === 'CHANGE_ME_DB_USER') {
        sendJson([
            'error' => 'Database credentials not configured in api/config.php.',
            'needsSetup' => true,
        ], 503);
    }

    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=' . DB_CHARSET;
    try {
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        return $pdo;
    } catch (PDOException $e) {
        sendJson([
            'error' => 'Unable to connect to MySQL database.',
            'needsSetup' => true,
        ], 503);
    }
}

function readJsonInput() {
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }
    $decoded = json_decode($raw, true);
    if (json_last_error() !== JSON_ERROR_NONE || !is_array($decoded)) {
        sendJson(['error' => 'Invalid JSON request payload.'], 400);
    }
    return $decoded;
}

function verifyAdminPassword($inputPassword) {
    if (!is_string($inputPassword) || $inputPassword === '') {
        return false;
    }
    if (defined('ADMIN_PASSWORD_HASH') && ADMIN_PASSWORD_HASH !== '') {
        return password_verify($inputPassword, ADMIN_PASSWORD_HASH);
    }
    return hash_equals((string) ADMIN_PASSWORD, $inputPassword);
}

function makeAuthToken($expiresAt) {
    $payload = 'admin|' . (int) $expiresAt;
    $sig = hash_hmac('sha256', $payload, SESSION_SECRET);
    return base64_encode($payload . '|' . $sig);
}

function setAdminCookie() {
    $expiresAt = time() + COOKIE_TTL;
    $token = makeAuthToken($expiresAt);
    $isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';

    if (PHP_VERSION_ID >= 70300) {
        setcookie(COOKIE_NAME, $token, [
            'expires' => $expiresAt,
            'path' => '/',
            'secure' => $isHttps,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
    } else {
        setcookie(COOKIE_NAME, $token, $expiresAt, '/; samesite=Lax', '', $isHttps, true);
    }
}

function clearAdminCookie() {
    $isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    if (PHP_VERSION_ID >= 70300) {
        setcookie(COOKIE_NAME, '', [
            'expires' => time() - 3600,
            'path' => '/',
            'secure' => $isHttps,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
    } else {
        setcookie(COOKIE_NAME, '', time() - 3600, '/', '', $isHttps, true);
    }
}

function isAdminAuthenticated() {
    if (empty($_COOKIE[COOKIE_NAME])) {
        return false;
    }
    $decoded = base64_decode($_COOKIE[COOKIE_NAME], true);
    if ($decoded === false) {
        return false;
    }
    $parts = explode('|', $decoded);
    if (count($parts) !== 3 || $parts[0] !== 'admin') {
        return false;
    }
    $expiresAt = (int) $parts[1];
    if ($expiresAt < time()) {
        return false;
    }
    $expected = makeAuthToken($expiresAt);
    return hash_equals($expected, $_COOKIE[COOKIE_NAME]);
}

function requireAdmin() {
    if (!isAdminAuthenticated()) {
        sendJson(['error' => 'Unauthorized. Please log in to the Admin Portal.'], 401);
    }
}
