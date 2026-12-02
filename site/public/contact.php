<?php
declare(strict_types=1);

// Contact form endpoint (FR-09, NFR-05). Stores messages in private/ (web access denied).
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

const MAX_BODY_BYTES = 10240;
const RATE_LIMIT = 5;
const RATE_WINDOW = 3600;

$privateDir = __DIR__ . '/private';
$messagesFile = $privateDir . '/messages.log';
$rateFile = $privateDir . '/ratelimit.json';

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (stripos($contentType, 'application/json') !== 0) {
    respond(415, ['ok' => false, 'error' => 'unsupported_media_type']);
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($raw === false || strlen($raw) > MAX_BODY_BYTES) {
    respond(413, ['ok' => false, 'error' => 'payload_too_large']);
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'invalid_json']);
}

// Honeypot: real users never see the "website" field.
if (!empty($data['website'])) {
    respond(400, ['ok' => false, 'error' => 'rejected']);
}

foreach (['name', 'email', 'message'] as $field) {
    if (isset($data[$field]) && !is_string($data[$field])) {
        respond(400, ['ok' => false, 'error' => 'invalid_' . $field]);
    }
}

$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$message = trim((string)($data['message'] ?? ''));
$lang = in_array($data['lang'] ?? '', ['kk', 'ru', 'en'], true) ? $data['lang'] : 'kk';

$nameLen = mb_strlen($name, 'UTF-8');
$messageLen = mb_strlen($message, 'UTF-8');
if ($nameLen < 2 || $nameLen > 80) {
    respond(400, ['ok' => false, 'error' => 'invalid_name']);
}
if (strlen($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(400, ['ok' => false, 'error' => 'invalid_email']);
}
if ($messageLen < 10 || $messageLen > 2000) {
    respond(400, ['ok' => false, 'error' => 'invalid_message']);
}

if (!is_dir($privateDir) && !mkdir($privateDir, 0700, true)) {
    respond(500, ['ok' => false, 'error' => 'storage_unavailable']);
}

// Rate limit per hashed IP (raw IPs are not stored).
$ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? 'unknown') . '|tsis01');
$now = time();
$fh = fopen($rateFile, 'c+');
if ($fh === false || !flock($fh, LOCK_EX)) {
    respond(500, ['ok' => false, 'error' => 'storage_unavailable']);
}
$rates = json_decode(stream_get_contents($fh) ?: '{}', true);
if (!is_array($rates)) {
    $rates = [];
}
foreach ($rates as $key => $times) {
    $rates[$key] = array_values(array_filter((array)$times, fn($t) => is_int($t) && $t > $now - RATE_WINDOW));
    if ($rates[$key] === []) {
        unset($rates[$key]);
    }
}
if (count($rates[$ipHash] ?? []) >= RATE_LIMIT) {
    flock($fh, LOCK_UN);
    fclose($fh);
    respond(429, ['ok' => false, 'error' => 'rate_limited']);
}
$rates[$ipHash][] = $now;
ftruncate($fh, 0);
rewind($fh);
fwrite($fh, json_encode($rates));
fflush($fh);
flock($fh, LOCK_UN);
fclose($fh);

$entry = json_encode([
    'time' => gmdate('c'),
    'lang' => $lang,
    'name' => $name,
    'email' => $email,
    'message' => $message,
], JSON_UNESCAPED_UNICODE);

if (file_put_contents($messagesFile, $entry . "\n", FILE_APPEND | LOCK_EX) === false) {
    respond(500, ['ok' => false, 'error' => 'storage_unavailable']);
}

respond(200, ['ok' => true]);
