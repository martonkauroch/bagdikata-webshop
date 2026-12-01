<?php
define('BK_API', 1);
require __DIR__ . '/_lib.php';
require __DIR__ . '/_newsletter.php';
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
function nlv_gone() {
    http_response_code(404);
    header('Content-Type: text/html; charset=utf-8');
    $f = __DIR__ . '/../404.html';
    $h = is_file($f) ? (string) file_get_contents($f) : '';
    if ($h === '') { echo '<!doctype html><meta charset="utf-8"><title>Bagdi Kata</title><p>Ez a hírlevél már nem érhető el.</p>'; exit; }
    $h = str_replace(array('<title>Az oldal nem található – Bagdi Kata</title>', '<h1>Ez az oldal nem található</h1>', '<p>Lehet, hogy elgépelték a címet, vagy az oldal már nem létezik.</p>', 'Page not found – the address may be mistyped or the page no longer exists.'),
        array('<title>A hírlevél nem érhető el – Bagdi Kata</title>', '<h1>Ez a hírlevél már nem érhető el</h1>', '<p>A hírlevél böngészős nézete lejárt, vagy a link hibás. A legfrissebb újdonságokat a webshopban találod.</p>', 'This newsletter is no longer available – the browser view has expired or the link is invalid.'), $h);
    echo $h;
    exit;
}
$cfg = load_config();
if (!$cfg || (!isset($_GET['t']) && !isset($_GET['v']))) { nlv_gone(); }
$t = isset($_GET['t']) && is_string($_GET['t']) && preg_match('/^[a-f0-9]{24}$/', $_GET['t']) ? $_GET['t'] : '';
if ($cfg && $t !== '') {
    $raw = read_raw('nl_testviews'); $all = $raw ? json_decode($raw, true) : array();
    $e = is_array($all) && isset($all[$t]) ? $all[$t] : null;
    if (!$e || !is_array($e['d'])) { nlv_gone(); }
    $GLOBALS['bk_nl_design'] = nld_clean($e['z']); $GLOBALS['bk_nl_weburl'] = '';
    $r = nl_send_one($cfg, $e['d'], array('id' => '0000000000000000', 'email' => (string) $e['e'], 'lang' => $e['l'] === 'en' ? 'en' : 'hu', 'consentAt' => date('c', (int) $e['at'])), true, true);
    header('Content-Type: text/html; charset=utf-8');
    echo $r['html'];
    exit;
}
$v = isset($_GET['v']) && is_string($_GET['v']) && preg_match('/^([a-f0-9]{12})\.([a-f0-9]{16})\.([a-f0-9]{16})$/', $_GET['v'], $m) ? $m : null;
$camp = ($cfg && $v && hash_equals(nl_trk_sig($cfg, array('v', $v[1], $v[2])), $v[3])) ? nl_camp_find($v[1]) : null;
$sub = null;
if ($camp && strtotime(isset($camp['createdAt']) ? $camp['createdAt'] : 'now') < time() - 180 * 86400) { $camp = null; }
if ($camp) { foreach (nl_list() as $s) { if (isset($s['id']) && $s['id'] === $v[2]) { $sub = $s; break; } } }
if (!$camp || !$sub) { nlv_gone(); }
$r = nl_send_one($cfg, $camp, $sub, false, true, true);
header('Content-Type: text/html; charset=utf-8');
echo $r['html'];
