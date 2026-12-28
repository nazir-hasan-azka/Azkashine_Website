<?php
/**
 * The contact form's endpoint: validates an enquiry and sends it by email through Resend.
 *
 * The one piece of the site that runs on the server. Hostinger serves the static export
 * and runs PHP beside it, so this file ships in `public/api/` and needs nothing else.
 *
 * THE KEY AND THE RECIPIENTS ARE NOT IN THIS REPOSITORY, which is public. The deploy
 * workflow writes them from the repository's secrets (RESEND_API_KEY, CONTACT_TO) into
 * `contact-config.php` beside this file. That file opens with `<?php exit; ?>`, so
 * requested over the web it prints nothing, and `.htaccess` refuses it as well.
 *
 * Written for PHP 7.4 and later: the host's version is not pinned anywhere we control.
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply($status, $body)
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function clip($value, $max)
{
    $value = is_string($value) ? trim($value) : '';
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'method']);
}

/* Configuration first, so an empty request tells the deploy check whether the secrets
   arrived without sending anything. */
$configFile = __DIR__ . '/contact-config.php';
$raw = is_file($configFile) ? (string) file_get_contents($configFile) : '';
$config = json_decode((string) substr($raw, (int) strpos($raw, "\n") + 1), true);
if (!is_array($config) || empty($config['key']) || empty($config['to'])) {
    reply(503, ['ok' => false, 'error' => 'unconfigured']);
}

$input = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($input)) {
    reply(400, ['ok' => false, 'error' => 'invalid']);
}

/* The honeypot: a field people never see. A bot that fills it is told it succeeded, so it
   has no reason to try again, and nothing is sent. */
if (!empty($input['website'])) {
    reply(200, ['ok' => true]);
}

$name = str_replace(["\r", "\n"], ' ', clip($input['name'] ?? '', 120));
$email = clip($input['email'] ?? '', 200);
$company = str_replace(["\r", "\n"], ' ', clip($input['company'] ?? '', 160));
$topic = str_replace(["\r", "\n"], ' ', clip($input['topic'] ?? '', 80));
$message = clip($input['message'] ?? '', 5000);

$invalid = [];
if ($name === '') {
    $invalid[] = 'name';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $invalid[] = 'email';
}
if (strlen($message) < 10) {
    $invalid[] = 'message';
}
if ($invalid) {
    reply(422, ['ok' => false, 'error' => 'invalid', 'fields' => $invalid]);
}

/* Five enquiries an hour from one address. The site sits behind Hostinger's CDN, so the
   visitor's address is the first one it forwards, not the connection's. */
$forwarded = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '');
$ip = trim($forwarded[0]) !== '' ? trim($forwarded[0]) : ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$bucket = sys_get_temp_dir() . '/azk-contact-' . hash('sha256', $ip);
$now = time();
$hits = is_file($bucket) ? explode(',', (string) file_get_contents($bucket)) : [];
$hits = array_values(array_filter(array_map('intval', $hits), function ($t) use ($now) {
    return $t > $now - 3600;
}));
if (count($hits) >= 5) {
    reply(429, ['ok' => false, 'error' => 'limit']);
}
$hits[] = $now;
@file_put_contents($bucket, implode(',', $hits));

$lines = [
    'Name: ' . $name,
    'Email: ' . $email,
    'Company: ' . ($company !== '' ? $company : '-'),
    'About: ' . ($topic !== '' ? $topic : '-'),
    '',
    $message,
    '',
    '-- ',
    'Sent from the contact form on www.azkashine.com. Reply to this email to answer ' . $name . '.',
];

$payload = json_encode([
    'from' => 'Azkashine website <website@azkashine.com>',
    'to' => $config['to'],
    'reply_to' => $email,
    'subject' => 'Website enquiry from ' . $name . ($topic !== '' ? ' (' . $topic . ')' : ''),
    'text' => implode("\n", $lines),
]);
$headers = [
    'Authorization: Bearer ' . $config['key'],
    'Content-Type: application/json',
];

if (function_exists('curl_init')) {
    $ch = curl_init('https://api.resend.com/emails');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
    ]);
    $result = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
} else {
    $result = @file_get_contents('https://api.resend.com/emails', false, stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => implode("\r\n", $headers),
            'content' => $payload,
            'timeout' => 15,
            'ignore_errors' => true,
        ],
    ]));
    $status = 0;
    foreach ($http_response_header ?? [] as $line) {
        if (preg_match('#^HTTP/\S+\s+(\d{3})#', $line, $m)) {
            $status = (int) $m[1];
        }
    }
}

if ($result === false || $status < 200 || $status >= 300) {
    error_log('contact form: Resend answered ' . $status . ' ' . (is_string($result) ? $result : ''));
    reply(502, ['ok' => false, 'error' => 'send']);
}

reply(200, ['ok' => true]);
