<?php
define('BK_API', 1);
require __DIR__ . '/_lib.php';
require __DIR__ . '/_newsletter.php';
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
$cfg = load_config();
$t = isset($_GET['t']) && is_string($_GET['t']) && preg_match('/^[a-f0-9]{24}$/', $_GET['t']) ? $_GET['t'] : '';
if ($cfg && $t !== '') {
    $raw = read_raw('nl_testviews'); $all = $raw ? json_decode($raw, true) : array();
    $e = is_array($all) && isset($all[$t]) ? $all[$t] : null;
    if (!$e || !is_array($e['d'])) { nl_page('A levél nem található', 'A teszt-hírlevél böngészős nézete már nem érhető el (30 napig tároljuk).', 'hu'); exit; }
    $GLOBALS['bk_nl_design'] = nld_clean($e['z']); $GLOBALS['bk_nl_weburl'] = '';
    $r = nl_send_one($cfg, $e['d'], array('id' => '0000000000000000', 'email' => (string) $e['e'], 'lang' => $e['l'] === 'en' ? 'en' : 'hu', 'consentAt' => date('c', (int) $e['at'])), true, true);
    header('Content-Type: text/html; charset=utf-8');
    echo $r['html'];
    exit;
}
$v = isset($_GET['v']) && is_string($_GET['v']) && preg_match('/^([a-f0-9]{12})\.([a-f0-9]{16})\.([a-f0-9]{16})$/', $_GET['v'], $m) ? $m : null;
$camp = ($cfg && $v && hash_equals(nl_trk_sig($cfg, array('v', $v[1], $v[2])), $v[3])) ? nl_camp_find($v[1]) : null;
$sub = null;
if ($camp) { foreach (nl_list() as $s) { if (isset($s['id']) && $s['id'] === $v[2]) { $sub = $s; break; } } }
if (!$camp || !$sub) { nl_page('A levél nem található', 'Ez a link nem érvényes, vagy a hírlevél már nem érhető el.', 'hu'); exit; }
$r = nl_send_one($cfg, $camp, $sub, false, true, true);
header('Content-Type: text/html; charset=utf-8');
echo $r['html'];
