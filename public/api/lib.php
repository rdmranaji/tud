<?php
date_default_timezone_set('Asia/Kolkata');
// Shared helpers for the lead handler and the leads dashboard.
function gwg_config() {
  static $cfg = null;
  if ($cfg !== null) return $cfg;
  foreach ([__DIR__ . '/../../tud-config.php', __DIR__ . '/config.php'] as $f) {
    if (is_file($f)) { $cfg = require $f; return $cfg; }
  }
  $cfg = [];
  return $cfg;
}

const GWG_FIELDS = ['name','phone','email','company','service','goal','budget','message','consent','page','page_title','landing','referrer',
  'utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','submitted_at'];

function gwg_db() {
  static $pdo = null;
  if ($pdo !== null) return $pdo;
  $c = gwg_config();
  if (empty($c['dsn']) && (empty($c['db_name']) || ($c['db_pass'] ?? '') === 'CHANGE_ME')) return null;
  $dsn = $c['dsn'] ?? ('mysql:host=' . ($c['db_host'] ?? 'localhost') . ';dbname=' . $c['db_name'] . ';charset=utf8mb4');
  $pdo = new PDO($dsn, $c['db_user'] ?? null, $c['db_pass'] ?? null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
  $sqlite = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite';
  $id = $sqlite ? 'id INTEGER PRIMARY KEY AUTOINCREMENT' : 'id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY';
  $cols = [];
  foreach (GWG_FIELDS as $f) $cols[] = in_array($f, ['message','page_title','referrer','landing','page']) ? "$f TEXT" : "$f VARCHAR(255)";
  $pdo->exec("CREATE TABLE IF NOT EXISTS gwg_block (id " . ($sqlite ? 'INTEGER PRIMARY KEY AUTOINCREMENT' : 'INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY') . ", kind VARCHAR(10) NOT NULL, value VARCHAR(255) NOT NULL, created_at DATETIME NOT NULL)" . ($sqlite ? '' : ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4'));
  $pdo->exec("CREATE TABLE IF NOT EXISTS tud_leads ($id, created_at DATETIME NOT NULL, status VARCHAR(20) NOT NULL DEFAULT 'new', notes TEXT, ip VARCHAR(64), user_agent VARCHAR(255), " . implode(', ', $cols) . ")" . ($sqlite ? '' : ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4'));
  return $pdo;
}

function gwg_save_db(array $lead) {
  $pdo = gwg_db();
  if (!$pdo) return false;
  $cols = array_merge(['created_at','ip','user_agent'], GWG_FIELDS);
  $st = $pdo->prepare('INSERT INTO tud_leads (' . implode(',', $cols) . ') VALUES (' . implode(',', array_fill(0, count($cols), '?')) . ')');
  $st->execute(array_map(fn($c) => $lead[$c] ?? '', $cols));
  return (int)$pdo->lastInsertId();
}

// The visitor's real IP. The site is behind Cloudflare, so REMOTE_ADDR is a Cloudflare edge address
// shared by many visitors; Cloudflare puts the visitor's IP in CF-Connecting-IP.
function gwg_client_ip() {
  foreach (['HTTP_CF_CONNECTING_IP', 'HTTP_X_REAL_IP'] as $h) {
    $v = trim((string)($_SERVER[$h] ?? ''));
    if ($v !== '' && filter_var($v, FILTER_VALIDATE_IP)) return $v;
  }
  $xff = explode(',', (string)($_SERVER['HTTP_X_FORWARDED_FOR'] ?? ''))[0];
  if (filter_var(trim($xff), FILTER_VALIDATE_IP)) return trim($xff);
  return $_SERVER['REMOTE_ADDR'] ?? '';
}

// Cloudflare Turnstile (invisible "are you human" check). Active only when turnstile_secret is set
// in the config. Returns '' if the visitor passed, else the reason.
function gwg_turnstile_reason(array $cfg, string $token, string $ip) {
  $secret = trim((string)($cfg['turnstile_secret'] ?? ''));
  if ($secret === '') return '';
  if ($token === '') return 'no human check token';
  $ctx = stream_context_create(['http' => ['method' => 'POST', 'timeout' => 8, 'header' => "Content-Type: application/x-www-form-urlencoded\r\n",
    'content' => http_build_query(['secret' => $secret, 'response' => $token, 'remoteip' => $ip])]]);
  $res = @file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $ctx);
  if ($res === false) return ''; // Cloudflare unreachable: do not lose the lead, the other checks still run
  $j = json_decode($res, true);
  return !empty($j['success']) ? '' : 'failed human check (' . implode(',', (array)($j['error-codes'] ?? [])) . ')';
}

// ---------- Spam check (layers 1-3). Returns '' for a real lead, else the reason. ----------
// Suspected spam is still saved (status 'spam'), never emailed, so a real lead is never lost.
// Words only sellers and bots use; real prospects asking for SEO or traffic are not caught.
const GWG_SPAM_WORDS = ['backlink', 'guest post', 'link building', 'crypto', 'bitcoin', 'casino', 'viagra', 'cialis',
  'rank your website', 'your website ranking', 'increase your traffic', 'buy followers', 'forex', 'loan offer',
  'investment opportunity', 'dear sir/madam', 'we are a leading', 'whitehat seo', 'white hat seo'];
function gwg_norm_phone($p) { $d = preg_replace('/\D/', '', (string)$p); return strlen($d) > 10 ? substr($d, -10) : $d; }
function gwg_spam_reason(array $lead, array $raw, $pdo) {
  if (trim((string)($raw['hp'] ?? '')) !== '') return 'hidden field filled';
  $ms = isset($raw['elapsed_ms']) ? (int)$raw['elapsed_ms'] : -1;
  if ($ms >= 0 && $ms < 3000) return 'sent in under 3 seconds';
  if ($ms < 0) return 'not sent from the website form';
  $text = mb_strtolower($lead['name'] . ' ' . $lead['company'] . ' ' . $lead['message'] . ' ' . $lead['goal']);
  if (preg_match('~https?://|www\.|\[url|<a\s~i', $text)) return 'contains a link';
  if (preg_match('~https?://|www\.|\.(com|net|org|ru|xyz|top)\b~i', $lead['name'])) return 'website in the name';
  foreach (GWG_SPAM_WORDS as $w) if (strpos($text, $w) !== false) return "spam words: \"$w\"";
  if ($pdo) {
    $st = $pdo->prepare('SELECT kind FROM gwg_block WHERE (kind = ? AND value = ?) OR (kind = ? AND value = ?) OR (kind = ? AND value = ?) LIMIT 1');
    $st->execute(['phone', gwg_norm_phone($lead['phone']), 'email', mb_strtolower(trim($lead['email'])), 'ip', $lead['ip']]);
    if ($k = $st->fetchColumn()) return "blocked $k";
  }
  return '';
}

function gwg_h($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }

// Send an HTML email over SMTP (SSL on port 465, or STARTTLS on 587), e.g. Google Workspace with an
// app password. Returns true on success. Used when smtp_user and smtp_pass are set in the config.
function gwg_smtp_send(array $c, string $to, string $subject, string $html, string $replyTo = ''): bool {
  $host = $c['smtp_host'] ?? 'smtp.gmail.com'; $port = (int)($c['smtp_port'] ?? 465);
  $user = trim($c['smtp_user'] ?? ''); $pass = preg_replace('/\s+/', '', (string)($c['smtp_pass'] ?? '')); // Google shows app passwords with spaces
  $GLOBALS['gwg_smtp_error'] = '';
  if ($user === '' || $pass === '') { $GLOBALS['gwg_smtp_error'] = 'smtp_user or smtp_pass is empty in the config'; return false; }
  $from = $c['mail_from'] ?? $user;
  $fp = @stream_socket_client(($port === 465 ? 'ssl://' : 'tcp://') . $host . ':' . $port, $en, $es, 20);
  if (!$fp) { $GLOBALS['gwg_smtp_error'] = "Could not connect to $host:$port ($es)"; error_log("GWG SMTP connect failed: $es"); return false; }
  stream_set_timeout($fp, 20);
  $read = function () use ($fp) { $out = ''; while (($l = fgets($fp, 515)) !== false) { $out .= $l; if (isset($l[3]) && $l[3] === ' ') break; } return $out; };
  $cmd = function ($s, $want) use ($fp, $read) { if ($s !== null) fwrite($fp, $s . "\r\n"); $r = $read(); if ((int)substr($r, 0, 3) !== $want) throw new RuntimeException(trim($r)); return $r; };
  try {
    $cmd(null, 220); $cmd('EHLO tudspaces.com', 250);
    if ($port !== 465) { $cmd('STARTTLS', 220); if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) throw new RuntimeException('TLS failed'); $cmd('EHLO tudspaces.com', 250); }
    $cmd('AUTH LOGIN', 334); $cmd(base64_encode($user), 334); $cmd(base64_encode($pass), 235);
    $cmd('MAIL FROM:<' . $user . '>', 250);
    foreach (array_filter(array_map('trim', explode(',', $to))) as $rcpt) $cmd('RCPT TO:<' . $rcpt . '>', 250);
    $cmd('DATA', 354);
    $h = "From: TUD Spaces Website <$from>\r\nTo: $to\r\nSubject: =?UTF-8?B?" . base64_encode($subject) . "?=\r\nMIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\nDate: " . date('r') . "\r\n";
    if ($replyTo !== '') $h .= "Reply-To: $replyTo\r\n";
    $cmd($h . "\r\n" . chunk_split(base64_encode($html)) . "\r\n.", 250);
    $cmd('QUIT', 221);
  } catch (Throwable $e) { $GLOBALS['gwg_smtp_error'] = $e->getMessage(); error_log('GWG SMTP error: ' . $e->getMessage()); fclose($fp); return false; }
  fclose($fp); return true;
}
