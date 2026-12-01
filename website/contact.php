<?php
/**
 * Enquiry form handler (contact page, DE + EN).
 * Receives the form via fetch (FormData), validates it, SAVES the enquiry
 * to a private CSV file and then e-mails it to the service inbox. Answers
 * with JSON; the page shows the status.
 *
 * Storage: one CSV per month (opens in Excel), kept OUTSIDE the public web
 * folder when the hosting allows it (../enquiries/ next to public_html),
 * otherwise in ./enquiries/, which .htaccess blocks from the web. Because the
 * enquiry is saved first, it is never lost when the mail server fails.
 *
 * Sending: authenticated SMTP (reliable) when mail-config.php exists next to
 * public_html (see dist/mail-config.example.php); otherwise PHP mail().
 * Every attempt is written to enquiries/mail-log.txt with the error, if any.
 *
 * Protection: POST only, same-origin check, honeypot, length limits,
 * header-injection filtering, simple per-IP rate limit.
 */

declare(strict_types=1);

// --- Settings ---------------------------------------------------------------
const RECIPIENT    = 'contact@laserexprts.de';      // main inbox (Germany)
const COPY_TO      = 'business@laserxprts.com';     // blind copy to the service team
const SITE_HOST    = 'laserexprts.de';              // www. is accepted as well
const FROM_ADDRESS = 'noreply@laserexprts.de';      // must be a mailbox of this hosting account
const RATE_LIMIT   = 5;                             // enquiries per IP ...
const RATE_WINDOW  = 3600;                          // ... per hour
const LOCAL_HOSTS  = ['localhost', '127.0.0.1'];    // local testing only

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method']);
}

// Same-origin check (browsers send Origin on fetch POST)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $host = strtolower((string) parse_url($origin, PHP_URL_HOST));
    if ($host !== SITE_HOST && $host !== 'www.' . SITE_HOST && !in_array($host, LOCAL_HOSTS, true)) {
        respond(403, ['ok' => false, 'error' => 'origin']);
    }
}

// Honeypot: real visitors leave this field empty
if (trim((string) ($_POST['website'] ?? '')) !== '') {
    respond(200, ['ok' => true]); // silently accept, send nothing
}

// --- Rate limit (hashed IP, temp directory) ---------------------------------
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/le-enquiry-' . hash('sha256', $ip . __FILE__);
$now = time();
$hits = [];
if (is_file($bucket)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($bucket))),
        static fn (int $t): bool => $t > $now - RATE_WINDOW
    );
}
if (count($hits) >= RATE_LIMIT) {
    respond(429, ['ok' => false, 'error' => 'rate']);
}

// --- Validation -------------------------------------------------------------
function field(string $key, int $max): string
{
    $value = trim((string) ($_POST[$key] ?? ''));
    $value = str_replace("\0", '', $value);
    return mb_substr($value, 0, $max);
}

// Single-line values must never contain line breaks (header injection)
function oneLine(string $value): string
{
    return trim(preg_replace('/[\r\n\t]+/', ' ', $value) ?? '');
}

$name    = oneLine(field('name', 120));
$email   = oneLine(field('email', 200));
$phone   = oneLine(field('phone', 40));
$message = field('message', 4000);
$privacy = isset($_POST['privacy']);

$errors = [];
if ($name === '')                                   $errors[] = 'name';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))     $errors[] = 'email';
if ($message === '')                                $errors[] = 'message';
if (!$privacy)                                      $errors[] = 'privacy';
if ($errors) {
    respond(422, ['ok' => false, 'error' => 'invalid', 'fields' => $errors]);
}

// --- Save (first, so no enquiry is ever lost) -------------------------------
$lang = str_contains((string) ($_SERVER['HTTP_REFERER'] ?? ''), '/en/') ? 'EN' : 'DE';
$time = gmdate('Y-m-d H:i');

function storageDir(): ?string
{
    // Preferred: outside the web root (e.g. /home/user/domains/x/enquiries)
    foreach ([dirname(__DIR__) . '/enquiries', __DIR__ . '/enquiries'] as $dir) {
        if (!is_dir($dir)) {
            @mkdir($dir, 0750, true);
        }
        if (is_dir($dir) && is_writable($dir)) {
            if (str_starts_with($dir, __DIR__) && !is_file($dir . '/.htaccess')) {
                @file_put_contents($dir . '/.htaccess', "Require all denied\nDeny from all\n");
            }
            return $dir;
        }
    }
    return null;
}

// Values starting with = + - @ are prefixed so Excel never runs them as formulas
function cell(string $value): string
{
    return preg_match('/^[=+\-@\t\r]/', $value) ? "'" . $value : $value;
}

$saved = false;
$dir = storageDir();
if ($dir !== null) {
    $file = $dir . '/enquiries-' . gmdate('Y-m') . '.csv';
    $isNew = !is_file($file);
    // Comma-separated (opens in columns in Excel with English/Indian settings).
    // A month file started earlier with semicolons keeps them, so rows never mix.
    $sep = ',';
    if (!$isNew) {
        $first = (string) @file_get_contents($file, false, null, 0, 200);
        if (str_contains($first, ';')) {
            $sep = ';';
        }
    }
    $fh = @fopen($file, 'ab');
    if ($fh !== false) {
        flock($fh, LOCK_EX);
        if ($isNew) {
            fwrite($fh, "\xEF\xBB\xBF"); // UTF-8 BOM so Excel shows umlauts correctly
            fputcsv($fh, ['Time (UTC)', 'Language', 'Name', 'E-mail', 'Phone', 'Machine and fault'], $sep);
        }
        $saved = fputcsv($fh, [$time, $lang, cell($name), cell($email), cell($phone), cell($message)], $sep) !== false;
        flock($fh, LOCK_UN);
        fclose($fh);
    }
}

// --- Send -------------------------------------------------------------------

/** SMTP settings from mail-config.php (outside the web root preferred). */
function smtpConfig(): ?array
{
    foreach ([dirname(__DIR__) . '/mail-config.php', __DIR__ . '/mail-config.php'] as $path) {
        if (is_file($path)) {
            $cfg = include $path;
            if (is_array($cfg) && ($cfg['pass'] ?? '') !== '') {
                return $cfg + ['host' => 'smtp.hostinger.com', 'port' => 465, 'user' => FROM_ADDRESS];
            }
        }
    }
    return null;
}

/**
 * Minimal SMTP client (implicit TLS on port 465, AUTH LOGIN).
 * Returns '' on success, otherwise a short error description.
 */
function smtpSend(array $cfg, string $from, array $to, string $data): string
{
    $sock = @stream_socket_client('ssl://' . $cfg['host'] . ':' . (int) $cfg['port'], $errno, $errstr, 15);
    if ($sock === false) {
        return "connect: $errstr";
    }
    stream_set_timeout($sock, 15);

    $read = static function () use ($sock): string {
        $reply = '';
        while (($line = fgets($sock, 1024)) !== false) {
            $reply .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        return $reply;
    };
    $cmd = static function (string $line, int $expect) use ($sock, $read): string {
        if ($line !== '') {
            fwrite($sock, $line . "\r\n");
        }
        $reply = $read();
        return (int) substr($reply, 0, 3) === $expect ? '' : trim(strtok($reply, "\r\n") ?: 'no reply');
    };

    $steps = [
        ['', 220],
        ['EHLO ' . SITE_HOST, 250],
        ['AUTH LOGIN', 334],
        [base64_encode((string) $cfg['user']), 334],
        [base64_encode((string) $cfg['pass']), 235],
        ["MAIL FROM:<$from>", 250],
    ];
    foreach ($to as $rcpt) {
        $steps[] = ["RCPT TO:<$rcpt>", 250];
    }
    $steps[] = ['DATA', 354];

    foreach ($steps as [$line, $expect]) {
        $error = $cmd($line, $expect);
        if ($error !== '') {
            fclose($sock);
            // Never write the credentials into the log
            $what = str_starts_with($line, 'AUTH') || $expect === 334 || $expect === 235 ? 'login' : strtok($line ?: 'greeting', ':');
            return "$what: $error";
        }
    }

    // Dot-stuffing: a line starting with "." gets an extra "."
    $data = preg_replace('/^\./m', '..', str_replace(["\r\n", "\r"], "\n", $data)) ?? $data;
    $error = $cmd(str_replace("\n", "\r\n", $data) . "\r\n.", 250);
    fwrite($sock, "QUIT\r\n");
    fclose($sock);
    return $error === '' ? '' : "send: $error";
}

$subject = '=?UTF-8?B?' . base64_encode("Technische Anfrage ($lang): $name") . '?=';

$body = "Neue Anfrage über das Kontaktformular\n"
      . "======================================\n\n"
      . "Name:    $name\n"
      . "E-Mail:  $email\n"
      . "Telefon: " . ($phone !== '' ? $phone : '–') . "\n"
      . "Sprache: $lang\n"
      . "Zeit:    $time UTC\n\n"
      . "Anlage und Fehlerbild:\n"
      . "----------------------\n"
      . $message . "\n";

$headers = [
    'From: Laser Experts Website <' . FROM_ADDRESS . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: laserexprts.de enquiry form',
];

$cfg = smtpConfig();
if ($cfg !== null) {
    $data = implode("\r\n", array_merge([
        'Date: ' . date(DATE_RFC2822),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . SITE_HOST . '>',
        'To: ' . RECIPIENT,
        'Subject: ' . $subject,
    ], $headers)) . "\r\n\r\n" . $body;
    $mailError = smtpSend($cfg, FROM_ADDRESS, [RECIPIENT, COPY_TO], $data);
    $via = 'smtp';
} else {
    $ok = @mail(RECIPIENT, $subject, $body, implode("\r\n", array_merge($headers, ['Bcc: ' . COPY_TO])), '-f' . FROM_ADDRESS);
    $mailError = $ok ? '' : 'mail() returned false';
    $via = 'mail()';
}
$sent = $mailError === '';
if (!$sent) {
    error_log("Enquiry form: $via failed ($mailError) at $time" . ($saved ? ' (saved to CSV)' : ' (NOT saved)'));
}

// Mail result per enquiry (shows at a glance if the mail server works)
if ($dir !== null) {
    @file_put_contents(
        $dir . '/mail-log.txt',
        "$time UTC | " . ($sent ? 'sent' : 'MAIL FAILED') . " | $via" . ($sent ? '' : " | $mailError") . " | $email\n",
        FILE_APPEND | LOCK_EX
    );
}

// Success when the enquiry is safe somewhere: saved, mailed or both
if (!$saved && !$sent) {
    respond(500, ['ok' => false, 'error' => 'mail']);
}

$hits[] = $now;
@file_put_contents($bucket, implode(',', $hits), LOCK_EX);

respond(200, ['ok' => true, 'saved' => $saved, 'mailed' => $sent]);
