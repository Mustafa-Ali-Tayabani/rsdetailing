<?php
/**
 * Booking form → e-mail to the workshop, sent over SMTP through the Infomaniak mailbox.
 * Same contract as api/contact.mjs (used on Vercel): POST JSON {name, email, subject, text, website}.
 *
 * The password is NEVER in this repository. On the server, create this file one level ABOVE the
 * site's root folder (so it can't be downloaded), named rsdetailing-mail.php:
 *
 *   <?php return [
 *     'pass' => 'the info@rsdetailing.ch mailbox password',
 *     // optional: 'user' => 'info@rsdetailing.ch', 'host' => 'mail.infomaniak.com',
 *     //           'port' => 465, 'to' => 'info@rsdetailing.ch',
 *     //           'verify_tls' => false,  // local tests against a self-signed server only
 *   ];
 *
 * Without it the endpoint answers 503 and the form opens the visitor's e-mail app instead.
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function reply(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false]);
}

$config = null;
foreach ([dirname(__DIR__, 2) . '/rsdetailing-mail.php', dirname(__DIR__, 3) . '/rsdetailing-mail.php'] as $file) {
    if (is_file($file)) {
        $config = require $file;
        break;
    }
}
if (!is_array($config) || empty($config['pass'])) {
    reply(503, ['ok' => false, 'reason' => 'not-configured']);
}
$user = $config['user'] ?? 'info@rsdetailing.ch';
$host = $config['host'] ?? 'mail.infomaniak.com';
$port = (int) ($config['port'] ?? 465);
$to = $config['to'] ?? 'info@rsdetailing.ch';

$raw = file_get_contents('php://input', false, null, 0, 20000);
$in = json_decode($raw ?: '', true);
if (!is_array($in)) {
    reply(400, ['ok' => false, 'reason' => 'invalid']);
}
// Bots fill every field; people never see this one.
if (!empty($in['website'])) {
    reply(200, ['ok' => true]);
}

/** One line only: no CR/LF can reach a header. */
function line($v, int $max): string
{
    return mb_substr(trim(preg_replace('/[\r\n\t]+/', ' ', (string) ($v ?? ''))), 0, $max);
}
$name = line($in['name'] ?? '', 120);
$email = line($in['email'] ?? '', 200);
$subject = line($in['subject'] ?? '', 200) ?: "Demande de rendez-vous — $name";
$text = mb_substr((string) ($in['text'] ?? ''), 0, 8000);
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || trim($text) === '') {
    reply(400, ['ok' => false, 'reason' => 'invalid']);
}

/** RFC 2047 for non-ASCII header text. */
function enc(string $s): string
{
    return preg_match('/[^\x20-\x7e]/', $s) ? '=?UTF-8?B?' . base64_encode($s) . '?=' : $s;
}
function quoted(string $display): string
{
    return preg_match('/[^\x20-\x7e]/', $display) ? enc($display) : '"' . addcslashes($display, '"\\') . '"';
}

$body = preg_replace("/\r?\n/", "\r\n", $text);
// Dot-stuffing: a line starting with "." must be doubled in SMTP DATA.
$body = preg_replace('/^\./m', '..', $body);
$domain = substr(strrchr($user, '@'), 1);
$headers = [
    'Date: ' . date(DATE_RFC2822),
    'From: ' . enc('RS Detailing — site web') . " <$user>",
    "To: <$to>",
    'Reply-To: ' . quoted($name) . " <$email>",
    'Subject: ' . enc($subject),
    'Message-ID: <' . bin2hex(random_bytes(12)) . "@$domain>",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];
$message = implode("\r\n", $headers) . "\r\n\r\n" . $body;

try {
    smtp_send($host, $port, $user, $config['pass'], $user, $to, $message, ($config['verify_tls'] ?? true) !== false);
    reply(200, ['ok' => true]);
} catch (Throwable $e) {
    error_log('SMTP send failed: ' . $e->getMessage());
    reply(502, ['ok' => false, 'reason' => 'send-failed']);
}

/** Minimal SMTP client: implicit TLS on 465, STARTTLS otherwise, AUTH LOGIN. */
function smtp_send(string $host, int $port, string $user, string $pass, string $from, string $to, string $message, bool $verify = true): void
{
    $remote = ($port === 465 ? 'ssl://' : 'tcp://') . "$host:$port";
    $ctx = stream_context_create(['ssl' => ['verify_peer' => $verify, 'verify_peer_name' => $verify, 'allow_self_signed' => !$verify, 'peer_name' => $host]]);
    $s = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$s) {
        throw new RuntimeException("connect: $errstr ($errno)");
    }
    stream_set_timeout($s, 20);
    $expect = function (int $code) use ($s): string {
        $all = '';
        while (($l = fgets($s, 1024)) !== false) {
            $all .= $l;
            if (strlen($l) < 4 || $l[3] === ' ') {
                break;
            }
        }
        if ((int) substr($all, 0, 3) !== $code) {
            throw new RuntimeException('expected ' . $code . ', got: ' . trim($all));
        }
        return $all;
    };
    $cmd = function (string $c, int $code) use ($s, $expect): string {
        fwrite($s, $c . "\r\n");
        return $expect($code);
    };
    $helo = gethostname() ?: 'localhost';
    $expect(220);
    $ehlo = $cmd("EHLO $helo", 250);
    if ($port !== 465) {
        if (stripos($ehlo, 'STARTTLS') === false) {
            throw new RuntimeException('server offers no STARTTLS');
        }
        $cmd('STARTTLS', 220);
        if (!stream_socket_enable_crypto($s, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
            throw new RuntimeException('STARTTLS failed');
        }
        $cmd("EHLO $helo", 250);
    }
    $cmd('AUTH LOGIN', 334);
    $cmd(base64_encode($user), 334);
    $cmd(base64_encode($pass), 235);
    $cmd("MAIL FROM:<$from>", 250);
    $cmd("RCPT TO:<$to>", 250);
    $cmd('DATA', 354);
    $cmd($message . "\r\n.", 250);
    fwrite($s, "QUIT\r\n");
    fclose($s);
}
