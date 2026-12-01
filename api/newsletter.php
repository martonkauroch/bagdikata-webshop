<?php
define('BK_API', 1);
require __DIR__ . '/_lib.php';
require __DIR__ . '/_newsletter.php';
ensure_data();
$cfg = load_config();
if (!$cfg) { fail(503, 'Nincs beállítva'); }
$method = $_SERVER['REQUEST_METHOD'];

function nl_find_lang($id) { foreach (nl_list() as $s) { if (isset($s['id']) && $s['id'] === $id) { return (isset($s['lang']) && $s['lang'] === 'en') ? 'en' : 'hu'; } } return 'hu'; }
function nl_set_status($id, $status) {
    $found = false;
    mutate_json('newsletter', function ($cur) use ($id, $status, &$found) {
        $a = is_array($cur) ? json_decode(json_encode($cur), true) : array();
        if (!is_array($a)) { $a = array(); }
        foreach ($a as $i => $s) {
            if (!isset($s['id']) || $s['id'] !== $id) { continue; }
            $found = true;
            if ($status === 'confirmed' && (!isset($s['status']) || $s['status'] !== 'confirmed')) { $a[$i]['status'] = 'confirmed'; $a[$i]['confirmedAt'] = date('c'); }
            if ($status === 'unsubscribed' && (!isset($s['status']) || $s['status'] !== 'unsubscribed')) { $a[$i]['status'] = 'unsubscribed'; $a[$i]['unsubscribedAt'] = date('c'); }
        }
        return array_values($a);
    });
    return $found;
}

if ($method === 'GET' && isset($_GET['c'])) {
    $rawId = (string) $_GET['c']; $rawT = isset($_GET['t']) ? (string) $_GET['t'] : '';
    $id = preg_match('/^\s*([a-f0-9]{16})/i', $rawId, $m) ? strtolower($m[1]) : $rawId;
    $t = preg_match('/^\s*([a-f0-9]{32})/i', $rawT, $m) ? strtolower($m[1]) : $rawT;
    $lang = nl_find_lang($id); $en = ($lang === 'en');
    if (!nl_token_ok($cfg, $id, 'confirm', $t)) {
        mail_log('HIBA hírlevél-megerősítés: hibás vagy csonka link (azonosító ' . strlen($rawId) . ' karakter, kód ' . strlen($rawT) . ' karakter)');
        nl_page($en ? 'Invalid link' : 'Érvénytelen link', $en ? 'This confirmation link is not valid or incomplete (some mail programs cut long links). Please open the link from the e-mail again, or subscribe again.' : 'Ez a megerősítő link nem érvényes vagy hiányos (egyes levelezőprogramok elvágják a hosszú linkeket). Kérjük, nyisd meg újra a levélben lévő gombbal, vagy iratkozz fel újra.', $lang);
    }
    $prev = null;
    foreach (nl_list() as $s) { if (isset($s['id']) && $s['id'] === $id) { $prev = isset($s['status']) ? $s['status'] : 'pending'; break; } }
    if ($prev === null || !nl_set_status($id, 'confirmed')) {
        mail_log('HIBA hírlevél-megerősítés: a feliratkozó már nem szerepel a listán (törölve)');
        nl_page($en ? 'Subscription not found' : 'A feliratkozás nem található', $en ? 'This subscription is no longer on our list (it may have been removed in the meantime). Please subscribe again in the webshop.' : 'Ez a feliratkozás már nem szerepel a listánkon (lehet, hogy közben törölték). Kérjük, iratkozz fel újra a webshopban.', $lang);
    }
    if ($prev !== 'confirmed') {
        try { $tp = nl_tpl(); if (!empty($tp['welcome']['enabled'])) { foreach (nl_list() as $ws) { if (isset($ws['id']) && $ws['id'] === $id) { nl_send_sys($cfg, 'welcome', $ws, $tp); break; } } } } catch (Throwable $e) { }
        try { require_once __DIR__ . '/_push.php'; push_notify('nl', 'Hírlevél-feliratkozás megerősítve', 'Egy új olvasó megerősítette a feliratkozását.', 'Egy új olvasó megerősítette a feliratkozását.', '/#/admin/hirlevel', 'nlc-' . $id); } catch (Throwable $e) { }
    }
    if ($prev === 'confirmed') {
        nl_page($en ? 'Already confirmed' : 'Már megerősítve', $en ? 'You have already confirmed your subscription – no further action is needed.' : 'A feliratkozásodat már korábban megerősítetted – nincs további teendőd.', $lang);
    }
    nl_page($en ? 'Subscription confirmed' : 'Feliratkozás megerősítve', $en ? 'Thank you! You are now subscribed to the Bagdi Kata newsletter. You can unsubscribe at any time from the link at the bottom of each newsletter.' : 'Köszönjük! Mostantól kapod a Bagdi Kata hírlevelét. Bármikor leiratkozhatsz a hírlevelek alján lévő linkkel.', $lang);
}
if (($method === 'GET' && isset($_GET['u'])) || ($method === 'POST' && (isset($_POST['u']) || isset($_GET['u'])))) {
    $id = (string) (isset($_POST['u']) ? $_POST['u'] : $_GET['u']);
    $t = (string) (isset($_POST['t']) ? $_POST['t'] : (isset($_GET['t']) ? $_GET['t'] : ''));
    $lang = nl_find_lang($id); $en = ($lang === 'en');
    if (!nl_token_ok($cfg, $id, 'unsub', $t)) { nl_page($en ? 'Invalid link' : 'Érvénytelen link', $en ? 'This unsubscribe link is not valid. Please send us a message using the contact form at ' . mail_site_url() . '/#/en/kapcsolat and we will remove you manually.' : 'Ez a leiratkozó link nem érvényes. Írj nekünk a webshop üzenetküldő űrlapján (' . mail_site_url() . '/#/kapcsolat), és kézzel töröljük a címedet.', $lang); }
    if ($method === 'POST') {
        $us = null; foreach (nl_list() as $x) { if (isset($x['id']) && $x['id'] === $id) { $us = $x; break; } }
        nl_set_status($id, 'unsubscribed');
        if ($us && (!isset($us['status']) || $us['status'] !== 'unsubscribed')) { try { $tp = nl_tpl(); if (!empty($tp['unsub']['enabled'])) { nl_send_sys($cfg, 'unsub', $us, $tp); } } catch (Throwable $e) { } }
        if (isset($_POST['List-Unsubscribe'])) { header('Content-Type: text/plain; charset=utf-8'); echo 'OK'; exit; }
        nl_page($en ? 'You have unsubscribed' : 'Leiratkoztál', $en ? 'We will not send you any more newsletters. You can subscribe again at any time.' : 'Nem küldünk több hírlevelet erre a címre. Bármikor újra feliratkozhatsz.', $lang);
    }
    $btn = '<form method="post" action="newsletter.php" style="margin-top:1.2rem"><input type="hidden" name="u" value="' . htmlspecialchars($id) . '"><input type="hidden" name="t" value="' . htmlspecialchars($t) . '">'
        . '<button type="submit" style="background:#161314;color:#fff;border:0;padding:.8rem 1.4rem;font-size:1rem;cursor:pointer">' . ($en ? 'Yes, unsubscribe me' : 'Igen, leiratkozom') . '</button></form>';
    nl_page($en ? 'Unsubscribe' : 'Leiratkozás a hírlevélről', $en ? 'Do you want to stop receiving the Bagdi Kata newsletter?' : 'Szeretnél leiratkozni a Bagdi Kata hírlevélről?', $lang, $btn);
}

function nl_seen_at() { $raw = read_raw('nl_seen'); $d = $raw ? json_decode($raw, true) : null; return (is_array($d) && isset($d['at'])) ? (int) $d['at'] : 0; }
function nl_unseen() {
    $seen = nl_seen_at(); $n = 0;
    foreach (nl_list() as $s) {
        if (isset($s['status']) && $s['status'] === 'unsubscribed') { continue; }
        $t = isset($s['consentAt']) && $s['consentAt'] ? strtotime($s['consentAt']) : (isset($s['createdAt']) ? strtotime($s['createdAt']) : 0);
        if ($t > $seen) { $n++; }
    }
    return $n;
}
if ($method === 'GET' && isset($_GET['unseen'])) {
    if (!has_admin($cfg)) { fail(401, 'Admin belépés szükséges'); }
    header('Cache-Control: no-store');
    json_out(array('ok' => true, 'unseen' => nl_unseen()));
}

if ($method === 'GET' && isset($_GET['export'])) {
    if (!has_admin($cfg)) { fail(401, 'Admin belépés szükséges'); }
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="hirlevel-feliratkozok-' . date('Y-m-d') . '.csv"');
    header('Cache-Control: no-store');
    echo "\xEF\xBB\xBF";
    $out = fopen('php://output', 'w');
    fputcsv($out, array('email', 'nev', 'allapot', 'nyelv', 'forras', 'hozzajarulas', 'megerositve', 'leiratkozott'), ';');
    $safe = function ($v) { $v = (string) $v; return (preg_match('/^[=+\-@\t\r]/', $v)) ? "'" . $v : $v; };
    foreach (nl_list() as $s) {
        fputcsv($out, array($safe($s['email']), $safe(isset($s['name']) ? $s['name'] : ''), isset($s['status']) ? $s['status'] : '', isset($s['lang']) ? $s['lang'] : '', isset($s['source']) ? $s['source'] : '',
            isset($s['consentAt']) ? $s['consentAt'] : '', isset($s['confirmedAt']) ? $s['confirmedAt'] : '', isset($s['unsubscribedAt']) ? $s['unsubscribedAt'] : ''), ';');
    }
    exit;
}

require_post();
$d = body_json(40000);
$act = (is_object($d) && isset($d->action) && is_string($d->action)) ? $d->action : '';

if ($act === 'subscribe') {
    $src = (isset($d->source) && $d->source === 'landing') ? 'landing' : 'footer';
    if ($src !== 'landing') { require_site($cfg); }
    if (rl_blocked('nlsub', 20, 3600)) { fail(429, 'Túl sok próbálkozás. Próbáld később.'); }
    rl_hit('nlsub', 3600);
    if (!empty($d->hp)) { json_out(array('ok' => true)); }
    if (empty($d->consent)) { fail(400, 'A feliratkozáshoz hozzájárulás szükséges.'); }
    if (!bot_verify(isset($d->captcha) ? $d->captcha : '')) { fail(400, 'A robotellenőrzés nem sikerült.'); }
    $email = (isset($d->email) && is_string($d->email)) ? $d->email : '';
    if (!mail_valid(trim($email))) { fail(400, 'Érvénytelen e-mail-cím'); }
    nl_subscribe($cfg, $email, (isset($d->name) && is_string($d->name)) ? $d->name : '', (isset($d->lang) && $d->lang === 'en') ? 'en' : 'hu', $src);
    try { live_push('nl', array('src' => $src)); } catch (Throwable $e) { }
    json_out(array('ok' => true));
}

require_admin($cfg);

function nl_public($s) {
    return array('id' => $s['id'], 'email' => $s['email'], 'name' => isset($s['name']) ? $s['name'] : '', 'lang' => isset($s['lang']) ? $s['lang'] : 'hu',
        'status' => isset($s['status']) ? $s['status'] : 'pending', 'source' => isset($s['source']) ? $s['source'] : '', 'consentAt' => isset($s['consentAt']) ? $s['consentAt'] : null,
        'confirmedAt' => isset($s['confirmedAt']) ? $s['confirmedAt'] : null, 'unsubscribedAt' => isset($s['unsubscribedAt']) ? $s['unsubscribedAt'] : null);
}
function nl_camps() { $raw = read_raw('nl_campaigns'); $a = $raw !== null ? json_decode($raw, true) : array(); return is_array($a) ? array_values($a) : array(); }
function nl_camp_public($c) {
    static $st = null;
    if ($st === null) { $raw = read_raw('nl_stats'); $st = $raw ? json_decode($raw, true) : array(); if (!is_array($st)) { $st = array(); } }
    $e = isset($st[$c['id']]) ? $st[$c['id']] : array();
    return array('id' => $c['id'], 'subject' => $c['subject'], 'createdAt' => $c['createdAt'], 'total' => (int) (isset($c['total']) ? $c['total'] : 0), 'sent' => (int) (isset($c['sent']) ? $c['sent'] : 0), 'failed' => (int) (isset($c['failed']) ? $c['failed'] : 0),
        'remaining' => count(isset($c['queue']) ? $c['queue'] : array()), 'status' => $c['status'], 'lastError' => isset($c['lastError']) ? $c['lastError'] : '',
        'sendAt' => isset($c['sendAt']) ? $c['sendAt'] : null, 'updatedAt' => isset($c['updatedAt']) ? $c['updatedAt'] : null, 'auto' => !empty($c['auto']), 'trk' => !empty($c['trk']),
        'uniqueOpens' => isset($e['uo']) ? count($e['uo']) : 0, 'uniqueClicks' => isset($e['uc']) ? count($e['uc']) : 0, 'opens' => isset($e['o']) ? (int) $e['o'] : 0, 'clicks' => isset($e['c']) ? (int) $e['c'] : 0);
}
function nl_snapshot() {
    $subs = nl_list(); $n = array('confirmed' => 0, 'pending' => 0, 'unsubscribed' => 0);
    $pub = array();
    foreach ($subs as $s) { $st = isset($s['status']) ? $s['status'] : 'pending'; if (isset($n[$st])) { $n[$st]++; } $pub[] = nl_public($s); }
    usort($pub, function ($a, $b) { return strcmp((string) $b['consentAt'], (string) $a['consentAt']); });
    $camps = array(); foreach (array_slice(nl_camps(), 0, 40) as $c) { $camps[] = nl_camp_public($c); }
    return array('ok' => true, 'subscribers' => $pub, 'counts' => $n, 'campaigns' => $camps);
}
function nl_draft($d) {
    $subject = (isset($d->subject) && is_string($d->subject)) ? mb_substr(trim(preg_replace('/[\r\n\t]+/u', ' ', $d->subject)), 0, 150, 'UTF-8') : '';
    $body = (isset($d->body) && is_string($d->body)) ? mb_substr(str_replace("\r", '', $d->body), 0, 10000, 'UTF-8') : '';
    $subjectEn = (isset($d->subjectEn) && is_string($d->subjectEn)) ? mb_substr(trim(preg_replace('/[\r\n\t]+/u', ' ', $d->subjectEn)), 0, 150, 'UTF-8') : '';
    $bodyEn = (isset($d->bodyEn) && is_string($d->bodyEn)) ? mb_substr(str_replace("\r", '', $d->bodyEn), 0, 10000, 'UTF-8') : '';
    $cl = (isset($d->ctaLabel) && is_string($d->ctaLabel)) ? mb_substr(trim($d->ctaLabel), 0, 60, 'UTF-8') : '';
    $clEn = (isset($d->ctaLabelEn) && is_string($d->ctaLabelEn)) ? mb_substr(trim($d->ctaLabelEn), 0, 60, 'UTF-8') : '';
    $cu = (isset($d->ctaUrl) && is_string($d->ctaUrl)) ? trim($d->ctaUrl) : '';
    if ($subject === '' || trim($body) === '') { fail(400, 'A tárgy és a levél szövege kötelező.'); }
    if (($cl !== '' || $cu !== '') && (!preg_match('#^https://[^\s<>"]{4,300}$#i', $cu) || $cl === '')) { fail(400, 'A gombhoz címke és https:// kezdetű link is kell.'); }
    if (($subjectEn !== '') !== (trim($bodyEn) !== '')) { fail(400, 'Az angol változathoz tárgy és szöveg is kell (vagy mindkettő maradjon üresen).'); }
    $one = function ($k, $max) use ($d) { return (isset($d->$k) && is_string($d->$k)) ? mb_substr(trim(preg_replace('/[\r\n\t]+/u', ' ', $d->$k)), 0, $max, 'UTF-8') : ''; };
    $hero = (isset($d->hero) && is_string($d->hero) && preg_match('/^srv:[a-f0-9]{32}\.(jpg|png|webp|gif)$/', $d->hero)) ? $d->hero : '';
    return array('subject' => $subject, 'body' => $body, 'subjectEn' => $subjectEn, 'bodyEn' => $bodyEn, 'ctaLabel' => $cu === '' ? '' : $cl, 'ctaLabelEn' => ($cu === '' || $subjectEn === '') ? '' : $clEn, 'ctaUrl' => $cu,
        'title' => $one('title', 120), 'titleEn' => $subjectEn === '' ? '' : $one('titleEn', 120), 'preheader' => $one('preheader', 150), 'preheaderEn' => $subjectEn === '' ? '' : $one('preheaderEn', 150), 'hero' => $hero);
}

if ($act === 'list') { try { nl_sched_run($cfg, 15); } catch (Throwable $e) { } json_out(nl_snapshot()); }
if ($act === 'camp_get') {
    $cid = (isset($d->id) && is_string($d->id) && preg_match('/^[a-f0-9]{12}$/', $d->id)) ? $d->id : '';
    $c = nl_camp_find($cid);
    if (!$c) { fail(404, 'A hírlevél nem található.'); }
    $f = array(); foreach (array('subject', 'body', 'subjectEn', 'bodyEn', 'ctaLabel', 'ctaLabelEn', 'ctaUrl', 'title', 'titleEn', 'preheader', 'preheaderEn', 'hero') as $k) { $f[$k] = isset($c[$k]) ? (string) $c[$k] : ''; }
    json_out(array('ok' => true, 'id' => $c['id'], 'status' => $c['status'], 'sendAt' => isset($c['sendAt']) ? $c['sendAt'] : null, 'f' => $f));
}
if ($act === 'camp_save') {
    $dr = nl_draft($d);
    $cid = (isset($d->id) && is_string($d->id) && preg_match('/^[a-f0-9]{12}$/', $d->id)) ? $d->id : '';
    $sendAt = null;
    if (isset($d->sendAt) && is_string($d->sendAt) && $d->sendAt !== '') {
        $ts = strtotime($d->sendAt);
        if (!$ts) { fail(400, 'Hibás időpont.'); }
        if ($ts < time() + 120) { fail(400, 'Az időzítés legalább 2 perccel későbbre szóljon (azonnali küldéshez a Kiküldés gombot használd).'); }
        if ($ts > time() + 366 * 86400) { fail(400, 'Legfeljebb egy évre előre lehet időzíteni.'); }
        $sendAt = date('c', $ts);
    }
    $ok = false; $newId = $cid !== '' ? $cid : bin2hex(random_bytes(6));
    mutate_json('nl_campaigns', function ($cur) use ($dr, $cid, $sendAt, $newId, &$ok) {
        $a = is_array($cur) ? json_decode(json_encode($cur), true) : array(); if (!is_array($a)) { $a = array(); }
        $rec = array_merge($dr, array('id' => $newId, 'trk' => 1, 'status' => $sendAt ? 'scheduled' : 'draft', 'sendAt' => $sendAt, 'updatedAt' => date('c'), 'total' => 0, 'sent' => 0, 'failed' => 0, 'queue' => array(), 'busyUntil' => 0, 'lastError' => ''));
        if ($cid !== '') {
            foreach ($a as $i => $c) { if (isset($c['id']) && $c['id'] === $cid) { if (!in_array($c['status'], array('draft', 'scheduled'), true)) { return $a; } $rec['createdAt'] = $c['createdAt']; $a[$i] = $rec; $ok = true; return array_values($a); } }
            return $a;
        }
        $rec['createdAt'] = date('c'); $ok = true;
        array_unshift($a, $rec);
        return array_slice($a, 0, 60);
    });
    if (!$ok) { fail(409, 'Ez a hírlevél már nem szerkeszthető (kiküldés folyamatban vagy kész).'); }
    $r = nl_snapshot(); $r['savedId'] = $newId; json_out($r);
}
if ($act === 'camp_delete') {
    $cid = (isset($d->id) && is_string($d->id) && preg_match('/^[a-f0-9]{12}$/', $d->id)) ? $d->id : '';
    mutate_json('nl_campaigns', function ($cur) use ($cid) {
        $a = is_array($cur) ? json_decode(json_encode($cur), true) : array(); if (!is_array($a)) { $a = array(); }
        return array_values(array_filter($a, function ($c) use ($cid) { return !(isset($c['id']) && $c['id'] === $cid && in_array($c['status'], array('draft', 'scheduled'), true)); }));
    });
    json_out(nl_snapshot());
}
if ($act === 'tpl_get') { json_out(array('ok' => true, 'tpl' => nl_tpl(), 'defaults' => nl_tpl_defaults())); }
if ($act === 'tpl_save') {
    $tp = nl_tpl_clean(isset($d->tpl) ? json_decode(json_encode($d->tpl), true) : null);
    write_raw('nl_tpl', json_encode($tp, JSON_UNESCAPED_UNICODE));
    json_out(array('ok' => true, 'tpl' => $tp, 'defaults' => nl_tpl_defaults()));
}
if ($act === 'tpl_preview' || $act === 'tpl_test') {
    $tp = nl_tpl_clean(isset($d->tpl) ? json_decode(json_encode($d->tpl), true) : null);
    $kind = (isset($d->kind) && in_array($d->kind, array('confirm', 'welcome', 'unsub'), true)) ? $d->kind : 'confirm';
    $lang = (isset($d->lang) && $d->lang === 'en') ? 'en' : 'hu';
    $fake = array('id' => '0000000000000000', 'email' => $act === 'tpl_test' ? $cfg['admin_email'] : 'feliratkozo@example.com', 'name' => '', 'lang' => $lang);
    if ($act === 'tpl_preview') { list($sj, $tx, $ht) = nl_sys_build($cfg, $kind, $fake, $tp); json_out(array('ok' => true, 'subject' => $sj, 'html' => $ht)); }
    if (rl_blocked('nltest', 20, 3600)) { fail(429, 'Túl sok tesztlevél. Próbáld később.'); }
    rl_hit('nltest', 3600);
    if (!nl_send_sys($cfg, $kind, $fake, $tp, $cfg['admin_email'], '[TESZT] ')) { fail(502, 'A tesztlevelet nem sikerült elküldeni (lásd mail.log).'); }
    json_out(array('ok' => true));
}
if ($act === 'seen') { write_raw('nl_seen', json_encode(array('at' => time()))); json_out(array('ok' => true, 'unseen' => 0)); }
if ($act === 'delete' || $act === 'unsub') {
    $id = (isset($d->id) && is_string($d->id) && preg_match('/^[a-f0-9]{16}$/', $d->id)) ? $d->id : '';
    if ($id === '') { fail(400, 'Hibás azonosító'); }
    if ($act === 'unsub') { nl_set_status($id, 'unsubscribed'); }
    else {
        mutate_json('newsletter', function ($cur) use ($id) {
            $a = is_array($cur) ? json_decode(json_encode($cur), true) : array(); if (!is_array($a)) { $a = array(); }
            $out = array(); foreach ($a as $s) { if (isset($s['id']) && $s['id'] === $id) { continue; } $out[] = $s; } return $out;
        });
    }
    json_out(nl_snapshot());
}
if ($act === 'design_get') { json_out(array('ok' => true, 'design' => nld_get(), 'presets' => nld_presets(), 'defaults' => nld_defaults())); }
if ($act === 'design_save') {
    $Dn = nld_clean(isset($d->design) ? json_decode(json_encode($d->design), true) : null);
    write_raw('nl_design', json_encode($Dn));
    json_out(array('ok' => true, 'design' => $Dn, 'presets' => nld_presets(), 'defaults' => nld_defaults()));
}
if ($act === 'preview') {
    if (isset($d->design) && is_object($d->design)) { $GLOBALS['bk_nl_design'] = nld_clean(json_decode(json_encode($d->design), true)); }
    $dr = nl_draft($d);
    $lang = (isset($d->lang) && $d->lang === 'en') ? 'en' : 'hu';
    $fake = array('id' => '0000000000000000', 'email' => 'feliratkozo@example.com', 'lang' => $lang, 'consentAt' => date('c'));
    $r = nl_send_one($cfg, $dr, $fake, true, true);
    $r['subject'] = preg_replace('/^\[TESZT\] /', '', $r['subject']);
    $r['ok'] = true;
    json_out($r);
}
if ($act === 'test') {
    $dr = nl_draft($d);
    $lang = (isset($d->lang) && $d->lang === 'en') ? 'en' : 'hu';
    $tos = array();
    foreach ((isset($d->to) && is_array($d->to) ? array_slice($d->to, 0, 5) : array()) as $a) { if (is_string($a) && mail_valid(trim($a))) { $tos[strtolower(trim($a))] = trim($a); } }
    if (!$tos) { $tos = array(strtolower($cfg['admin_email']) => $cfg['admin_email']); }
    if (isset($d->design) && is_object($d->design)) { $GLOBALS['bk_nl_design'] = nld_clean(json_decode(json_encode($d->design), true)); }
    $Dz = isset($GLOBALS['bk_nl_design']) ? $GLOBALS['bk_nl_design'] : nld_get();
    $sent = array(); $errs = array();
    foreach ($tos as $to) {
        if (rl_blocked('nltest', 30, 3600)) { $errs[] = 'túl sok tesztlevél egy órán belül'; break; }
        rl_hit('nltest', 3600);
        $GLOBALS['bk_nl_weburl'] = mail_site_url() . '/api/nlv.php?t=' . nl_testview_save($dr, $Dz, $lang, $to);
        $fake = array('id' => '0000000000000000', 'email' => $to, 'lang' => $lang, 'consentAt' => date('c'));
        $err = nl_send_one($cfg, $dr, $fake, true);
        if ($err) { $errs[] = $to . ': ' . $err; } else { $sent[] = $to; }
    }
    unset($GLOBALS['bk_nl_weburl']);
    if (!$sent) { fail(502, 'A tesztlevél küldése nem sikerült: ' . implode('; ', $errs)); }
    json_out(array('ok' => true, 'to' => implode(', ', $sent), 'errors' => $errs));
}
if ($act === 'campaign_create') {
    $dr = nl_draft($d);
    $queue = array();
    foreach (nl_list() as $s) { if (isset($s['status']) && $s['status'] === 'confirmed') { $queue[] = $s['id']; } }
    if (!count($queue)) { fail(400, 'Nincs megerősített feliratkozó, akinek a levelet ki lehetne küldeni.'); }
    $queue = array_slice($queue, 0, 5000);
    $fromId = (isset($d->id) && is_string($d->id) && preg_match('/^[a-f0-9]{12}$/', $d->id)) ? $d->id : '';
    if ($fromId !== '') {
        mutate_json('nl_campaigns', function ($cur) use ($fromId) {
            $a = is_array($cur) ? json_decode(json_encode($cur), true) : array(); if (!is_array($a)) { $a = array(); }
            return array_values(array_filter($a, function ($c) use ($fromId) { return !(isset($c['id']) && $c['id'] === $fromId && in_array($c['status'], array('draft', 'scheduled'), true)); }));
        });
    }
    $c = array_merge($dr, array('id' => bin2hex(random_bytes(6)), 'trk' => 1, 'createdAt' => date('c'), 'total' => count($queue), 'sent' => 0, 'failed' => 0, 'queue' => $queue, 'status' => 'sending', 'busyUntil' => 0, 'lastError' => ''));
    mutate_json('nl_campaigns', function ($cur) use ($c) { $a = is_array($cur) ? json_decode(json_encode($cur), true) : array(); if (!is_array($a)) { $a = array(); } array_unshift($a, $c); return array_slice($a, 0, 60); });
    $r = nl_snapshot(); $r['campaignId'] = $c['id']; json_out($r);
}
if ($act === 'campaign_send' || $act === 'campaign_cancel') {
    $cid = (isset($d->id) && is_string($d->id) && preg_match('/^[a-f0-9]{12}$/', $d->id)) ? $d->id : '';
    if ($cid === '') { fail(400, 'Hibás kampányazonosító'); }
    if ($act === 'campaign_cancel') {
        mutate_json('nl_campaigns', function ($cur) use ($cid) {
            $a = is_array($cur) ? json_decode(json_encode($cur), true) : array(); if (!is_array($a)) { $a = array(); }
            foreach ($a as $i => $c) { if ($c['id'] === $cid && $c['status'] !== 'done') { $a[$i]['status'] = 'stopped'; $a[$i]['queue'] = array(); } }
            return array_values($a);
        });
        json_out(nl_snapshot());
    }
    $r = nl_camp_batch($cfg, $cid, 20, 25);
    if ($r === 'busy') { fail(409, 'Ennél a kampánynál már fut egy kiküldés. Várj pár másodpercet.'); }
    json_out(nl_snapshot());
}
fail(400, 'Ismeretlen művelet');
