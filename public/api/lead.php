<?php
// Receives the website lead form (JSON POST), saves it to MySQL, emails it, and keeps a CSV backup.
require __DIR__ . '/lib.php';
header('Content-Type: application/json');
header('X-Robots-Tag: noindex');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }
$d = json_decode(file_get_contents('php://input'), true);
if (!is_array($d)) { http_response_code(400); echo '{"ok":false}'; exit; }

$clean = fn($v) => trim(mb_substr(strip_tags((string)$v), 0, 2000));
$lead = [];
foreach (GWG_FIELDS as $f) $lead[$f] = isset($d[$f]) ? $clean($d[$f]) : '';
if ($lead['name'] === '' || strlen(preg_replace('/\D/', '', $lead['phone'])) < 8) { http_response_code(422); echo '{"ok":false,"error":"name_phone"}'; exit; }
$lead['ip'] = gwg_client_ip();
$lead['user_agent'] = mb_substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 255);
$lead['created_at'] = date('Y-m-d H:i:s');

// Rate limit: 5 leads per IP per hour
$rl = sys_get_temp_dir() . '/tud_rl_' . md5($lead['ip']);
$hits = array_values(array_filter(@json_decode(@file_get_contents($rl), true) ?: [], fn($t) => $t > time() - 3600));
if (count($hits) >= 5) { http_response_code(429); echo '{"ok":false}'; exit; }
$hits[] = time(); @file_put_contents($rl, json_encode($hits));

$cfg = gwg_config();
$saved = ['db' => false, 'csv' => false, 'mail' => false];

// 0) Spam check: suspected spam is saved with status 'spam' but not emailed. The reply is the
// same either way, so bots learn nothing.
$spam = '';
try { $spam = gwg_spam_reason($lead, $d, gwg_db()); } catch (Throwable $e) { $spam = gwg_spam_reason($lead, $d, null); }
if ($spam === '') $spam = gwg_turnstile_reason($cfg, (string)($d['cf_token'] ?? ''), $lead['ip']);

// 1) Database
$id = 0;
try {
  $id = gwg_save_db($lead); $saved['db'] = (bool)$id;
  if ($id && $spam !== '') gwg_db()->prepare('UPDATE tud_leads SET status = ?, notes = ? WHERE id = ?')->execute(['spam', 'Auto spam: ' . $spam, $id]);
} catch (Throwable $e) { error_log('TUD lead DB error: ' . $e->getMessage()); }

// 2) CSV backup (always, so nothing is lost if the DB is down)
$dir = $cfg['csv_dir'] ?? (__DIR__ . '/../../tud-leads');
if (!is_dir($dir)) { @mkdir($dir, 0750, true); @file_put_contents($dir . '/.htaccess', "Require all denied\n"); }
$csv = $dir . '/leads-' . date('Y-m') . '.csv';
$isNew = !is_file($csv) || filesize($csv) === 0;
if ($fh = @fopen($csv, 'a')) {
  $row = array_merge(['id' => $id, 'created_at' => $lead['created_at'], 'ip' => $lead['ip']], array_intersect_key($lead, array_flip(GWG_FIELDS)));
  if ($isNew) { fwrite($fh, "\xEF\xBB\xBF"); fputcsv($fh, array_keys($row)); }
  fputcsv($fh, $row); fclose($fh); $saved['csv'] = true;
}

// Reply to the visitor as soon as the lead is safely stored (database or CSV), then send the
// notification email after the connection is closed, so the visitor does not wait for Gmail.
$stored = $saved['db'] || $saved['csv'];
if ($stored) {
  ignore_user_abort(true);
  $body = json_encode(['ok' => true, 'id' => $id]);
  http_response_code(200); header('Content-Length: ' . strlen($body)); header('Connection: close');
  echo $body;
  if (function_exists('litespeed_finish_request')) litespeed_finish_request();
  elseif (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
  else { @ob_end_flush(); flush(); }
}

// 3) Email
$to =$cfg['mail_to'] ?? 'info@tudspaces.com';
$from = $cfg['mail_from'] ?? 'website@tudspaces.com';
$subject = 'New enquiry: ' . $lead['name'] . ' — ' . ($lead['service'] ?: 'Website');
$rows = '';
$labels = ['name' => 'Name', 'phone' => 'Phone / WhatsApp', 'email' => 'Email', 'company' => 'Company', 'service' => 'Interested in', 'goal' => 'Main goal', 'budget' => 'Budget / choice', 'message' => 'Message', 'page' => 'Page', 'utm_source' => 'Source', 'utm_campaign' => 'Campaign', 'gclid' => 'Google click ID', 'fbclid' => 'Facebook click ID', 'referrer' => 'Came from'];
foreach ($labels as $k => $l) if ($lead[$k] !== '') $rows .= '<tr><td style="padding:8px 12px;color:#5A6275;border-bottom:1px solid #eee">' . $l . '</td><td style="padding:8px 12px;border-bottom:1px solid #eee"><b>' . gwg_h($lead[$k]) . '</b></td></tr>';
$wa = 'https://wa.me/' . preg_replace('/\D/', '', (strlen(preg_replace('/\D/', '', $lead['phone'])) === 10 ? '91' : '') . $lead['phone']);
$html = '<div style="font-family:Arial,sans-serif;max-width:620px"><h2 style="margin:0 0 6px">New website enquiry' . ($id ? ' #' . $id : '') . '</h2><p style="color:#5A6275;margin:0 0 16px">' . $lead['created_at'] . ' IST</p>'
  . '<table style="border-collapse:collapse;width:100%;font-size:14px">' . $rows . '</table>'
  . '<p style="margin-top:18px"><a href="' . $wa . '" style="background:#1FAF55;color:#fff;padding:10px 16px;border-radius:20px;text-decoration:none">Reply on WhatsApp</a></p></div>';
$headers = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: TUD Spaces Website <$from>\r\n";
if (filter_var($lead['email'], FILTER_VALIDATE_EMAIL)) $headers .= "Reply-To: {$lead['email']}\r\n";
// Prefer SMTP (reliable with Google Workspace mail); fall back to the server's mail()
$replyTo = filter_var($lead['email'], FILTER_VALIDATE_EMAIL) ? $lead['email'] : '';
// Suspected spam is not emailed (it waits in the panel's Spam tab)
$saved['mail'] = $spam === '' && (gwg_smtp_send($cfg, $to, $subject, $html, $replyTo)
  || @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $html, $headers, '-f' . $from));

if (!$stored) { // nothing stored: report the email result (the site falls back to WhatsApp on failure)
  http_response_code($saved['mail'] ? 200 : 500);
  echo json_encode(['ok' => $saved['mail'], 'id' => $id]);
}
