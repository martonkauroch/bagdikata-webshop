<?php
define('BK_API', 1);
require __DIR__ . '/_lib.php';
require __DIR__ . '/_newsletter.php';
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
$cfg = load_config();
$v = isset($_GET['v']) && is_string($_GET['v']) && preg_match('/^([a-f0-9]{12})\.([a-f0-9]{16})\.([a-f0-9]{16})$/', $_GET['v'], $m) ? $m : null;
$camp = ($cfg && $v && hash_equals(nl_trk_sig($cfg, array('v', $v[1], $v[2])), $v[3])) ? nl_camp_find($v[1]) : null;
$sub = null;
if ($camp) { foreach (nl_list() as $s) { if (isset($s['id']) && $s['id'] === $v[2]) { $sub = $s; break; } } }
if (!$camp || !$sub) { nl_page('A levél nem található', 'Ez a link nem érvényes, vagy a hírlevél már nem érhető el.', 'hu'); exit; }
$r = nl_send_one($cfg, $camp, $sub, false, true, true);
header('Content-Type: text/html; charset=utf-8');
echo $r['html'];
