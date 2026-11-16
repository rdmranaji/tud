<?php
// Leads dashboard: https://tudspaces.com/api/leads.php  (password from config)
require __DIR__ . '/lib.php';
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
$cfg = gwg_config();
$pass = $cfg['admin_password'] ?? '';
if ($pass === '' || $pass === 'CHANGE_ME_TO_A_LONG_PASSWORD') { http_response_code(503); exit('Set admin_password in config.php first.'); }

// Login is a signed cookie (no PHP sessions: they do not persist reliably on this host).
// Value = expiry "." HMAC(expiry) keyed with the admin password; changing the password logs everyone out.
const GWG_COOKIE = 'gwg_admin';
$sign = fn($exp) => hash_hmac('sha256', 'tud-leads|' . $exp, $pass);
$cookieOpts = fn($exp) => ['expires' => $exp, 'path' => '/api/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax'];
$authed = false; $tok = (string)($_COOKIE[GWG_COOKIE] ?? '');
if (preg_match('/^(\d{10})\.([0-9a-f]{64})$/', $tok, $m) && (int)$m[1] > time() && hash_equals($sign($m[1]), $m[2])) $authed = true;

if (isset($_GET['logout'])) { setcookie(GWG_COOKIE, '', $cookieOpts(time() - 3600)); header('Location: leads.php'); exit; }
if (($_POST['action'] ?? '') === 'login') {
  usleep(400000);
  if (hash_equals($pass, (string)($_POST['password'] ?? ''))) {
    $exp = (string)(time() + 7 * 86400);
    $tok = $exp . '.' . $sign($exp);
    setcookie(GWG_COOKIE, $tok, $cookieOpts((int)$exp));
    $authed = true; $_POST = []; // show the dashboard straight away, no redirect
  } else $err = 'Wrong password';
}
$csrf = $authed ? substr(hash_hmac('sha256', 'csrf|' . $tok, $pass), 0, 32) : '';
if (!$authed) { ?>
<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>GWG Leads</title>
<body style="font-family:system-ui;background:#070B18;display:grid;place-items:center;min-height:100vh;margin:0">
<form method="post" style="background:#fff;padding:32px;border-radius:18px;width:320px"><h2 style="margin:0 0 16px">GWG Leads</h2>
<?php if (!empty($err)) echo '<p style="color:#C53D5A">' . $err . '</p>'; ?>
<input type="hidden" name="action" value="login"><input type="password" name="password" placeholder="Password" autofocus style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;box-sizing:border-box">
<button style="margin-top:12px;width:100%;padding:12px;border:0;border-radius:10px;background:#5B4CFF;color:#fff;font-weight:600">Log in</button></form></body>
<?php exit; }

$pdo = gwg_db();
if (!$pdo) exit('Database not configured. Fill in db_* in config.php.');
$STAT = ['new' => 'New', 'contacted' => 'Contacted', 'qualified' => 'Qualified', 'won' => 'Won', 'lost' => 'Lost', 'spam' => 'Spam'];

// Block: future enquiries from this phone, email or IP go straight to Spam (never emailed)
if (($_POST['action'] ?? '') === 'block' && hash_equals($csrf, (string)($_POST['csrf'] ?? ''))) {
  $st = $pdo->prepare('SELECT phone, email, ip, notes FROM tud_leads WHERE id = ?'); $st->execute([(int)$_POST['id']]);
  if ($r = $st->fetch()) {
    $ins = $pdo->prepare('INSERT INTO gwg_block (kind, value, created_at) VALUES (?, ?, ?)');
    // Phone and email only: mobile networks share one IP across many real people
    foreach (['phone' => gwg_norm_phone($r['phone']), 'email' => mb_strtolower(trim($r['email']))] as $k => $v)
      if ($v !== '' && strlen($v) > 5) $ins->execute([$k, $v, date('Y-m-d H:i:s')]);
    $pdo->prepare("UPDATE tud_leads SET status = 'spam', notes = ? WHERE id = ?")->execute([trim(($r['notes'] ?? '') . ' [blocked]'), (int)$_POST['id']]);
  }
  header('Location: leads.php?' . http_build_query(array_intersect_key($_GET, array_flip(['q', 'status'])))); exit;
}

if (($_POST['action'] ?? '') === 'update' && hash_equals($csrf, (string)($_POST['csrf'] ?? ''))) {
  $s = array_key_exists($_POST['status'] ?? '', $STAT) ? $_POST['status'] : 'new';
  $pdo->prepare('UPDATE tud_leads SET status = ?, notes = ? WHERE id = ?')->execute([$s, mb_substr((string)($_POST['notes'] ?? ''), 0, 2000), (int)$_POST['id']]);
  header('Location: leads.php?' . http_build_query(array_intersect_key($_GET, array_flip(['q', 'status'])))); exit;
}

// "Send test email": shows exactly why lead emails fail (SMTP reply), without exposing passwords
$mailMsg = '';
if (($_POST['action'] ?? '') === 'testmail' && hash_equals($csrf, (string)($_POST['csrf'] ?? ''))) {
  $to = $cfg['mail_to'] ?? ($cfg['smtp_user'] ?? '');
  $ok = gwg_smtp_send($cfg, $to, 'GWG website: test email', '<p>This is a test email from the TUD leads panel. Lead emails are working.</p>');
  $mailMsg = $ok ? 'Test email sent to ' . gwg_h($to) . ' through ' . gwg_h($cfg['smtp_host'] ?? 'smtp.gmail.com') . '. Check the inbox.'
                 : 'Email failed: ' . gwg_h($GLOBALS['gwg_smtp_error'] ?? 'unknown error');
}

$q = trim((string)($_GET['q'] ?? '')); $fs = $_GET['status'] ?? '';
$where = []; $args = [];
if ($q !== '') { $where[] = '(name LIKE ? OR phone LIKE ? OR email LIKE ? OR company LIKE ? OR service LIKE ?)'; array_push($args, ...array_fill(0, 5, "%$q%")); }
if (isset($STAT[$fs])) { $where[] = 'status = ?'; $args[] = $fs; }
else $where[] = "status <> 'spam'"; // "All" hides spam; it has its own tab
$sql = 'SELECT * FROM tud_leads' . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY id DESC';

if (isset($_GET['export'])) {
  header('Content-Type: text/csv; charset=UTF-8'); header('Content-Disposition: attachment; filename="tud-leads-' . date('Y-m-d') . '.csv"');
  $out = fopen('php://output', 'w'); fwrite($out, "\xEF\xBB\xBF"); $st = $pdo->prepare($sql); $st->execute($args); $first = true;
  while ($r = $st->fetch()) { if ($first) { fputcsv($out, array_keys($r)); $first = false; } fputcsv($out, $r); }
  exit;
}
$st = $pdo->prepare($sql . ' LIMIT 500'); $st->execute($args); $rows = $st->fetchAll();
$counts = []; foreach ($pdo->query('SELECT status, COUNT(*) c FROM tud_leads GROUP BY status') as $r) $counts[$r['status']] = $r['c'];
$today = $pdo->query("SELECT COUNT(*) FROM tud_leads WHERE status <> 'spam' AND created_at >= '" . date('Y-m-d') . " 00:00:00'")->fetchColumn();
$real = array_sum($counts) - (int)($counts['spam'] ?? 0);
?>
<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GWG Leads</title>
<style>
body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:0;background:#F6F5F0;color:#151A2B;font-size:14px}
header{background:#070B18;color:#fff;padding:16px 24px;display:flex;justify-content:space-between;align-items:center}
header a{color:#9EA8C4;text-decoration:none;margin-left:16px}
.wrap{padding:20px 24px}
.kpis{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}.kpis a{background:#fff;border:1px solid #E3E1D8;border-radius:12px;padding:10px 16px;text-decoration:none;color:inherit}.kpis a.on{border-color:#5B4CFF;background:#F1EFFF}.kpis b{font-size:18px;display:block}
form.search{display:flex;gap:8px;margin-bottom:16px}form.search input{flex:1;max-width:360px;padding:10px 12px;border:1px solid #E3E1D8;border-radius:10px}
.btn{padding:10px 14px;border-radius:10px;border:0;background:#5B4CFF;color:#fff;font-weight:600;cursor:pointer;text-decoration:none;display:inline-block}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden}
th,td{padding:10px 12px;border-bottom:1px solid #EEE;text-align:left;vertical-align:top}th{background:#FAFAF7;font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:#5A6275}
small{color:#5A6275}.st{display:flex;gap:6px;flex-direction:column;min-width:170px}.st select,.st input{padding:6px 8px;border:1px solid #E3E1D8;border-radius:8px}
.pill{display:inline-block;padding:3px 8px;border-radius:999px;font-size:11px;font-weight:700;background:#EEE}.new{background:#E8E6FF;color:#3A2BE0}.won{background:#D9F7EC;color:#0B7A5A}.lost{background:#FDECEF;color:#9B1C3A}
@media(max-width:800px){table,thead,tbody,tr,td,th{display:block}thead{display:none}tr{border-bottom:8px solid #F6F5F0}}
</style></head><body>
<header><b>GWG Leads</b><span><?= (int)$today ?> today · <?= $real ?> total<a href="?export=1&<?= gwg_h(http_build_query(['q' => $q, 'status' => $fs])) ?>">Export CSV</a><a href="?logout=1">Log out</a></span></header>
<div class="wrap">
<form method="post" style="margin:0 0 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><input type="hidden" name="action" value="testmail"><input type="hidden" name="csrf" value="<?= $csrf ?>"><button class="btn" style="background:#3B2A1E">Send test email</button><?php if ($mailMsg) echo '<span style="padding:8px 12px;border-radius:10px;background:' . (strpos($mailMsg, 'failed') ? '#FDECEF;color:#9B1C3A' : '#D9F7EC;color:#0B7A5A') . '">' . $mailMsg . '</span>'; ?></form>
<div class="kpis"><a href="leads.php" class="<?= $fs === '' ? 'on' : '' ?>"><b><?= $real ?></b>All</a>
<?php foreach ($STAT as $k => $l): ?><a href="?status=<?= $k ?>" class="<?= $fs === $k ? 'on' : '' ?>"><b><?= (int)($counts[$k] ?? 0) ?></b><?= $l ?></a><?php endforeach; ?></div>
<form class="search"><input name="q" value="<?= gwg_h($q) ?>" placeholder="Search name, phone, email, company…"><?php if ($fs) echo '<input type="hidden" name="status" value="' . gwg_h($fs) . '">'; ?><button class="btn">Search</button></form>
<table><thead><tr><th>#</th><th>Lead</th><th>Interested in</th><th>Source</th><th>Status & notes</th></tr></thead><tbody>
<?php foreach ($rows as $r):
  $p = preg_replace('/\D/', '', $r['phone']); $wa = 'https://wa.me/' . (strlen($p) === 10 ? '91' : '') . $p; ?>
<tr><td><b><?= (int)$r['id'] ?></b><br><small><?= gwg_h(date('d M, H:i', strtotime($r['created_at']))) ?></small></td>
<td><b><?= gwg_h($r['name']) ?></b><br><a href="tel:<?= gwg_h($r['phone']) ?>"><?= gwg_h($r['phone']) ?></a> · <a href="<?= gwg_h($wa) ?>" target="_blank">WhatsApp</a><br><small><?= gwg_h($r['email']) ?> <?= $r['company'] ? '· ' . gwg_h($r['company']) : '' ?></small></td>
<td><?= gwg_h($r['service']) ?><br><small><?= gwg_h($r['goal']) ?> <?= $r['budget'] ? '· ' . gwg_h($r['budget']) : '' ?></small><?= $r['message'] ? '<br><small>“' . gwg_h($r['message']) . '”</small>' : '' ?></td>
<td><small><?= gwg_h($r['utm_source'] ?: ($r['gclid'] ? 'google ads' : ($r['fbclid'] ? 'facebook' : $r['referrer']))) ?><?= $r['utm_campaign'] ? ' · ' . gwg_h($r['utm_campaign']) : '' ?><br><?= gwg_h($r['page']) ?></small></td>
<td><form method="post" class="st"><input type="hidden" name="action" value="update"><input type="hidden" name="csrf" value="<?= $csrf ?>"><input type="hidden" name="id" value="<?= (int)$r['id'] ?>">
<select name="status" onchange="this.form.submit()"><?php foreach ($STAT as $k => $l) echo '<option value="' . $k . '"' . ($r['status'] === $k ? ' selected' : '') . '>' . $l . '</option>'; ?></select>
<input name="notes" value="<?= gwg_h($r['notes']) ?>" placeholder="Add a note, press Enter"></form>
<?php if ($r['status'] !== 'spam' || strpos((string)$r['notes'], '[blocked]') === false): ?><form method="post" onsubmit="return confirm('Block this phone number and email? Their future enquiries go straight to Spam.')"><input type="hidden" name="action" value="block"><input type="hidden" name="csrf" value="<?= $csrf ?>"><input type="hidden" name="id" value="<?= (int)$r['id'] ?>"><button style="margin-top:6px;background:none;border:0;color:#9B1C3A;cursor:pointer;font-size:12px;padding:0">Block sender</button></form><?php endif; ?></td></tr>
<?php endforeach; if (!$rows) echo '<tr><td colspan="5">No leads yet.</td></tr>'; ?>
</tbody></table></div></body></html>
