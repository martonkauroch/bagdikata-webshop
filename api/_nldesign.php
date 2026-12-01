<?php
if (!defined('BK_API')) { exit; }

function nld_presets() {
    return array(
        'natur' => array('noteBorder' => '#8c4a2f', 'noteBg' => '#f6e3c6', 'noteText' => '#2b2523', 'bg' => '#f3ede4', 'card' => '#fffdf9', 'text' => '#2b2523', 'muted' => '#7a706a', 'accent' => '#8c4a2f', 'btnText' => '#ffffff', 'line' => '#e8dfd3', 'font' => 'serif', 'radius' => 14),
        'feher' => array('noteBorder' => '#18181b', 'noteBg' => '#fef3c7', 'noteText' => '#18181b', 'bg' => '#f4f4f5', 'card' => '#ffffff', 'text' => '#18181b', 'muted' => '#71717a', 'accent' => '#18181b', 'btnText' => '#ffffff', 'line' => '#e4e4e7', 'font' => 'sans', 'radius' => 6),
        'erdo' => array('noteBorder' => '#3f6b4a', 'noteBg' => '#e2edda', 'noteText' => '#1f2a22', 'bg' => '#eef1ea', 'card' => '#fcfdfb', 'text' => '#1f2a22', 'muted' => '#66705f', 'accent' => '#3f6b4a', 'btnText' => '#ffffff', 'line' => '#dbe3d6', 'font' => 'serif', 'radius' => 14),
        'ejkek' => array('noteBorder' => '#2f4a8c', 'noteBg' => '#e1e8f7', 'noteText' => '#1a2238', 'bg' => '#e9ecf3', 'card' => '#ffffff', 'text' => '#1a2238', 'muted' => '#5f6b85', 'accent' => '#2f4a8c', 'btnText' => '#ffffff', 'line' => '#d9deea', 'font' => 'sans', 'radius' => 10),
    );
}
function nld_defaults() { $p = nld_presets(); return array_merge(array('preset' => 'natur', 'logo' => true, 'badge' => array('hu' => 'Egyedi darab', 'en' => 'One of a kind'), 'teaser' => array('hu' => 'Nézd meg közelebbről →', 'en' => 'Take a closer look →'), 'soldBadge' => array('hu' => 'Elfogyott', 'en' => 'Sold out'), 'nameFallback' => array('hu' => 'Barátunk', 'en' => 'friend'), 'nameMode' => 'given'), $p['natur']); }
function nld_clean($in) {
    $d = nld_defaults(); $in = is_array($in) ? $in : array(); $out = $d;
    $P = nld_presets();
    if (isset($in['preset']) && is_string($in['preset']) && (isset($P[$in['preset']]) || $in['preset'] === 'egyeni')) { $out['preset'] = $in['preset']; }
    if (isset($P[$out['preset']])) { $out = array_merge($out, $P[$out['preset']]); }
    foreach (array('bg', 'card', 'text', 'muted', 'accent', 'btnText', 'line', 'noteBorder', 'noteBg', 'noteText') as $k) {
        if (isset($in[$k]) && is_string($in[$k]) && preg_match('/^#[0-9a-fA-F]{6}$/', $in[$k])) { $out[$k] = strtolower($in[$k]); }
    }
    if (isset($in['font']) && in_array($in['font'], array('serif', 'sans'), true)) { $out['font'] = $in['font']; }
    if (isset($in['radius']) && is_numeric($in['radius'])) { $out['radius'] = max(0, min(24, (int) $in['radius'])); }
    if (isset($in['logo'])) { $out['logo'] = (bool) $in['logo']; }
    if (isset($in['nameMode']) && in_array($in['nameMode'], array('given', 'full'), true)) { $out['nameMode'] = $in['nameMode']; }
    foreach (array('badge', 'teaser', 'soldBadge', 'nameFallback') as $k) { foreach (array('hu', 'en') as $l) { if (isset($in[$k][$l]) && is_string($in[$k][$l])) { $out[$k][$l] = mb_substr(trim(preg_replace('/\s+/u', ' ', $in[$k][$l])), 0, 40, 'UTF-8'); } } }
    return $out;
}
function nld_name($raw, $en, $D) {
    $n = trim(preg_replace('/\s+/u', ' ', preg_replace('/[\[\]\*{}<>#!\r\n\t]/u', ' ', preg_replace('#\S*(://|www\.)\S*#iu', ' ', (string) $raw))));
    $n = mb_substr($n, 0, 60, 'UTF-8');
    $fb = isset($D['nameFallback'][$en ? 'en' : 'hu']) ? trim($D['nameFallback'][$en ? 'en' : 'hu']) : '';
    if ($n === '') { return $fb; }
    if ((isset($D['nameMode']) ? $D['nameMode'] : 'given') === 'given') {
        $p = array_values(array_filter(explode(' ', $n), function ($x) { return !preg_match('/^(dr|ifj|id|özv|prof|mr|mrs|ms|miss)\.?$/iu', $x); }));
        if ($p) { $n = $en ? $p[0] : $p[count($p) - 1]; }
    }
    return $n;
}
function nld_get() { $raw = read_raw('nl_design'); return nld_clean($raw ? json_decode($raw, true) : null); }

function nld_img_url($ref, $hero = false) {
    if (!is_string($ref) || !preg_match('/^srv:([a-f0-9]{32})\.(jpg|png|webp|gif)$/', $ref, $m)) { return ''; }
    if (!is_file(DATA_DIR . '/img/' . $m[1] . '.' . $m[2])) { return ''; }
    return mail_site_url() . '/assets/' . ($hero ? 'nlh' : 'nli') . '/' . $m[1] . '.' . $m[2];
}

function nld_parse($body) {
    $items = array(); $para = array(); $list = null;
    $flush = function () use (&$items, &$para, &$list) {
        if ($para) { $items[] = array('p', implode("\n", $para)); $para = array(); }
        if ($list) { $items[] = array('ul', $list); $list = null; }
    };
    foreach (preg_split('/\r\n|\r|\n/', (string) $body) as $raw) {
        $ln = rtrim($raw);
        if (preg_match('/^\s*!!\s?(.*)$/u', $ln, $m)) {
            if ($para || $list) { $flush(); }
            $last = count($items) - 1;
            if ($last >= 0 && $items[$last][0] === 'note' && empty($items[$last][2])) { $items[$last][1][] = $m[1]; }
            else { $items[] = array('note', array($m[1])); }
            continue;
        }
        if (isset($items[count($items) - 1]) && $items[count($items) - 1][0] === 'note') { $items[count($items) - 1][2] = true; }
        if (trim($ln) === '') { $flush(); continue; }
        if (preg_match('/^\s*\[\[termek:([A-Za-z0-9_-]{1,80})\]\]\s*$/u', $ln, $m)) {
            $flush();
            $last = count($items) - 1;
            if ($last >= 0 && $items[$last][0] === 'prod' && count($items[$last][1]) < 2 && empty($items[$last][2])) { $items[$last][1][] = $m[1]; }
            else { $items[] = array('prod', array($m[1])); }
            continue;
        }
        if (preg_match('/^\s*\[\[kupon:([A-Za-z0-9_-]{3,24})\]\]\s*$/u', $ln, $m)) { $flush(); $items[] = array('coupon', strtoupper($m[1])); continue; }
        if (preg_match('/^\s*\[\[kep:(srv:[a-f0-9]{32}\.(?:jpg|png|webp|gif))\]\]\s*$/', $ln, $m)) { $flush(); $items[] = array('img', $m[1]); continue; }
        if (preg_match('/^\s*---+\s*$/', $ln)) { $flush(); $items[] = array('hr'); continue; }
        if (preg_match('/^\s*##\s+(.+)$/u', $ln, $m)) { $flush(); $items[] = array('h', trim($m[1])); continue; }
        if (preg_match('/^\s*[-•*]\s+(.+)$/u', $ln, $m)) { if ($para) { $items[] = array('p', implode("\n", $para)); $para = array(); } if (!$list) { $list = array(); } $list[] = trim($m[1]); continue; }
        if ($list) { $items[] = array('ul', $list); $list = null; }
        $para[] = $ln;
    }
    $flush();
    foreach ($items as $i => $it) { if ($it[0] === 'prod') { $items[$i][2] = true; } }
    return $items;
}

function nld_inline($s, $D, $lnk = null) {
    $parts = preg_split('#(https?://[^\s<>"\']+[^\s<>"\'.,;:!?)])#u', (string) $s, -1, PREG_SPLIT_DELIM_CAPTURE);
    $h = '';
    foreach ($parts as $i => $p) {
        if ($i % 2 === 1) { $href = $lnk ? call_user_func($lnk, $p) : $p; $h .= '<a href="' . htmlspecialchars($href, ENT_QUOTES, 'UTF-8') . '" style="color:' . $D['accent'] . ';text-decoration:underline">' . htmlspecialchars($p, ENT_QUOTES, 'UTF-8') . '</a>'; }
        else { $h .= preg_replace('/\*\*(.+?)\*\*/u', '<strong>$1</strong>', htmlspecialchars($p, ENT_QUOTES, 'UTF-8')); }
    }
    return nl2br($h);
}
function nld_plain($s) { return preg_replace('/\*\*(.+?)\*\*/u', '$1', (string) $s); }

function nld_render($o) {
    $D = $o['design']; $en = $o['en'];
    $ff = $D['font'] === 'serif' ? "Georgia,'Times New Roman',serif" : "'Helvetica Neue',Helvetica,Arial,sans-serif";
    $bf = "'Helvetica Neue',Helvetica,Arial,sans-serif";
    $r = (int) $D['radius'];
    $esc = function ($x) { return htmlspecialchars((string) $x, ENT_QUOTES, 'UTF-8'); };
    $lk = isset($o['link']) && is_callable($o['link']) ? $o['link'] : null;
    $site = mail_site_url();
    $H = array(); $T = array();
    if ($o['title'] !== '') {
        $H[] = '<h1 style="margin:0 0 18px;font-family:' . $ff . ';font-weight:400;font-size:30px;line-height:1.2;color:' . $D['text'] . '">' . $esc($o['title']) . '</h1>';
        $T[] = mb_strtoupper($o['title'], 'UTF-8'); $T[] = '';
    }
    foreach ($o['items'] as $it) {
        if ($it[0] === 'p') { $H[] = '<p style="margin:0 0 16px;font-family:' . $bf . ';font-size:16px;line-height:1.65;color:' . $D['text'] . '">' . nld_inline($it[1], $D, $lk) . '</p>'; $T[] = nld_plain($it[1]); $T[] = ''; }
        elseif ($it[0] === 'h') { $H[] = '<h2 style="margin:26px 0 10px;font-family:' . $ff . ';font-weight:400;font-size:22px;line-height:1.3;color:' . $D['text'] . '">' . $esc($it[1]) . '</h2>'; $T[] = $it[1]; $T[] = str_repeat('-', min(40, mb_strlen($it[1], 'UTF-8'))); }
        elseif ($it[0] === 'ul') {
            $li = ''; foreach ($it[1] as $x) { $li .= '<tr><td valign="top" style="width:20px;padding:0 0 8px;font-family:' . $bf . ';font-size:16px;line-height:1.6;color:' . $D['accent'] . '">&#9679;</td><td style="padding:0 0 8px;font-family:' . $bf . ';font-size:16px;line-height:1.6;color:' . $D['text'] . '">' . nld_inline($x, $D, $lk) . '</td></tr>'; $T[] = '• ' . nld_plain($x); }
            $H[] = '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 12px">' . $li . '</table>'; $T[] = '';
        }
        elseif ($it[0] === 'hr') { $H[] = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0"><tr><td align="center"><div style="width:64px;height:2px;background:' . $D['accent'] . ';opacity:.5;line-height:2px;font-size:0">&nbsp;</div></td></tr></table>'; $T[] = '* * *'; $T[] = ''; }
        elseif ($it[0] === 'img') { $u = nld_img_url($it[1]); if ($u !== '') { $H[] = '<img src="' . $esc($u) . '" width="536" alt="" style="display:block;width:100%;max-width:536px;height:auto;margin:6px 0 20px;border:0;border-radius:' . max(0, $r - 4) . 'px">'; } }
        elseif ($it[0] === 'note') {
            $ls = $it[1]; while ($ls && trim(end($ls)) === '') { array_pop($ls); }
            $ttl = ''; if ($ls && preg_match('/^##\s*(.+)$/u', trim($ls[0]), $mm)) { $ttl = trim($mm[1]); array_shift($ls); }
            $paras = array(); $cur = array();
            foreach ($ls as $x) { if (trim($x) === '') { if ($cur) { $paras[] = implode("\n", $cur); $cur = array(); } } else { $cur[] = $x; } }
            if ($cur) { $paras[] = implode("\n", $cur); }
            $nb = $D['noteBorder']; $nbg = $D['noteBg']; $ntx = $D['noteText'];
            $Dn = $D; $Dn['accent'] = $nb;
            $inner = ($ttl !== '' ? '<div style="font-family:' . $bf . ';font-size:12px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:' . $nb . ';margin:0 0 10px">&#9733;&nbsp; ' . $esc($ttl) . ' &nbsp;&#9733;</div>' : '');
            foreach ($paras as $i => $pp) { $inner .= '<p style="margin:' . ($i ? '12px' : '0') . ' 0 0;font-family:' . $ff . ';font-size:20px;line-height:1.45;color:' . $ntx . '">' . nld_inline($pp, $Dn, $lk) . '</p>'; }
            $rr = max(6, $r - 2);
            $H[] = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:12px 0 26px"><tr><td style="border:2px solid ' . $nb . ';border-radius:' . $rr . 'px;padding:5px;background:' . $D['card'] . '">'
                . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="background:' . $nbg . ';border:1.5px dashed ' . $nb . ';border-radius:' . max(4, $rr - 4) . 'px;padding:22px 24px;text-align:center">' . $inner . '</td></tr></table></td></tr></table>';
            $T[] = '*** ' . ($ttl !== '' ? mb_strtoupper($ttl, 'UTF-8') . ': ' : '') . nld_plain(implode(' ', $paras)) . ' ***'; $T[] = '';
        }
        elseif ($it[0] === 'coupon') {
            require_once __DIR__ . '/_coupon.php';
            $cp = coupon_find($it[1]); $pct = $cp && isset($cp['percent']) ? (int) $cp['percent'] : 0;
            $lbl = $en ? 'COUPON CODE' : 'KUPONKÓD';
            $off = $pct > 0 ? ($en ? $pct . '% off' : $pct . '% kedvezmény') : '';
            $how = $en ? 'Enter it in the “Coupon code” box at checkout.' : 'Írd be a pénztárban a „Kuponkód” mezőbe.';
            $H[] = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:10px 0 24px"><tr><td align="center" style="border:2px dashed ' . $D['accent'] . ';border-radius:' . max(6, $r - 2) . 'px;padding:20px 16px;background:' . $D['bg'] . '">'
                . '<div style="font-family:' . $bf . ';font-size:11px;letter-spacing:3px;color:' . $D['muted'] . '">' . $lbl . '</div>'
                . '<div style="font-family:\'Courier New\',Courier,monospace;font-size:28px;font-weight:700;letter-spacing:4px;color:' . $D['accent'] . ';margin:6px 0 4px">' . $esc($it[1]) . '</div>'
                . ($off !== '' ? '<div style="font-family:' . $ff . ';font-size:18px;color:' . $D['text'] . ';margin:2px 0 6px">' . $esc($off) . '</div>' : '')
                . '<div style="font-family:' . $bf . ';font-size:13px;color:' . $D['muted'] . '">' . $esc($how) . '</div></td></tr></table>';
            $T[] = $lbl . ': ' . $it[1] . ($off !== '' ? ' (' . $off . ')' : ''); $T[] = $how; $T[] = '';
        }
        elseif ($it[0] === 'prod') {
            $cards = array();
            foreach ($it[1] as $pid) { $c = call_user_func($o['card'], $pid); if ($c) { $cards[] = $c->product; } }
            if (!$cards) { continue; }
            $two = count($cards) === 2;
            $L = $en ? 'en' : 'hu';
            $cell = function ($p) use ($D, $ff, $bf, $esc, $r, $two, $L) {
                $img = !empty($p->img) ? '<a href="' . $esc($p->url) . '"><img src="' . $esc($p->img) . '" width="' . ($two ? 258 : 536) . '" alt="' . $esc($p->name) . '" style="display:block;width:100%;height:auto;border:0;border-radius:' . max(0, $r - 4) . 'px ' . max(0, $r - 4) . 'px 0 0"></a>' : '';
                $bd = trim(!empty($p->sold) ? $D['soldBadge'][$L] : $D['badge'][$L]); $tz = trim($D['teaser'][$L]);
                $badge = $bd !== '' ? '<div style="margin:0 0 8px"><span style="display:inline-block;background:' . (!empty($p->sold) ? $D['muted'] : $D['accent']) . ';color:' . $D['btnText'] . ';font-family:' . $bf . ';font-size:10.5px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;padding:4px 10px;border-radius:999px">' . $esc($bd) . '</span></div>' : '';
                $teaser = $tz !== '' ? '<a href="' . $esc($p->url) . '" style="display:inline-block;margin-top:8px;font-family:' . $bf . ';font-size:14px;font-weight:600;color:' . $D['accent'] . ';text-decoration:none;border-bottom:1.5px solid ' . $D['accent'] . ';padding-bottom:1px">' . $esc($tz) . '</a>' : '';
                return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ' . $D['line'] . ';border-radius:' . max(0, $r - 4) . 'px;border-collapse:separate;background:' . $D['card'] . '">'
                    . ($img !== '' ? '<tr><td style="padding:0">' . $img . '</td></tr>' : '')
                    . '<tr><td style="padding:16px 16px 18px;text-align:' . ($two ? 'center' : 'left') . '">' . $badge
                    . '<a href="' . $esc($p->url) . '" style="text-decoration:none;font-family:' . $ff . ';font-size:' . ($two ? 18 : 21) . 'px;line-height:1.3;color:' . $D['text'] . '">' . $esc($p->name) . '</a>'
                    . ($teaser !== '' ? '<div>' . $teaser . '</div>' : '') . '</td></tr></table>';
            };
            if ($two) { $H[] = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 22px"><tr><td width="50%" valign="top" style="padding-right:8px">' . $cell($cards[0]) . '</td><td width="50%" valign="top" style="padding-left:8px">' . $cell($cards[1]) . '</td></tr></table>'; }
            else { $H[] = '<div style="margin:8px 0 22px">' . $cell($cards[0]) . '</div>'; }
            foreach ($cards as $p) { $T[] = $p->name; $T[] = (trim($D['teaser'][$L]) !== '' ? trim($D['teaser'][$L]) . ' ' : '') . $p->url; $T[] = ''; }
        }
    }
    if ($o['cta']) {
        $H[] = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:14px 0 4px"><tr><td align="center"><a href="' . $esc($o['cta'][1]) . '" style="display:inline-block;background:' . $D['accent'] . ';color:' . $D['btnText'] . ';padding:14px 30px;border-radius:999px;text-decoration:none;font-family:' . $bf . ';font-size:16px;font-weight:600">' . $esc($o['cta'][0]) . '</a></td></tr></table>';
        $T[] = $o['cta'][0] . ': ' . $o['cta'][1]; $T[] = '';
    }
    $hero = $o['hero'] !== '' ? nld_img_url($o['hero'], true) : '';
    list($lgu, $lgw) = mtpl_logo();
    $head = '';
    if (!empty($o['webUrl'])) { $head .= '<div style="font-family:' . $bf . ';font-size:11px;color:' . $D['muted'] . ';margin:0 0 14px">' . ($en ? 'Trouble viewing this e-mail? ' : 'Nem jelenik meg jól a levél? ') . '<a href="' . $esc($o['webUrl']) . '" style="color:' . $D['muted'] . ';text-decoration:underline">' . ($en ? 'View it in your browser' : 'Megnyitás böngészőben') . '</a></div>'; }
    if ($D['logo']) { $head .= '<a href="' . $esc($site) . '" style="text-decoration:none"><img src="' . $esc($lgu) . '" width="' . max(48, (int) $lgw) . '" alt="Bagdi Kata" style="display:block;margin:0 auto;border:0"></a>'; }
    if ($o['header'] !== '') { $head .= '<div style="font-family:' . $bf . ';font-size:11px;letter-spacing:2px;text-transform:uppercase;color:' . $D['muted'] . ';margin-top:' . ($D['logo'] ? 10 : 0) . 'px">' . $esc($o['header']) . '</div>'; }
    $pre = $o['preheader'] !== '' ? '<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">' . $esc($o['preheader']) . str_repeat('&#8199;&#847; ', 30) . '</div>' : '';
    $html = '<!doctype html><html lang="' . ($en ? 'en' : 'hu') . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>' . $esc($o['subject']) . '</title>'
        . '<style>@media (max-width:620px){.bk-pad{padding:24px 20px !important}.bk-two td{display:block !important;width:100% !important;padding:0 0 14px !important}}</style></head>'
        . '<body style="margin:0;padding:0;background:' . $D['bg'] . '">' . $pre
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' . $D['bg'] . '"><tr><td align="center" style="padding:28px 12px">'
        . '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px">'
        . ($head !== '' ? '<tr><td align="center" style="padding:0 0 22px">' . $head . '</td></tr>' : '')
        . '<tr><td style="background:' . $D['card'] . ';border-radius:' . $r . 'px;overflow:hidden;border:1px solid ' . $D['line'] . '">'
        . ($hero !== '' ? '<img src="' . $esc($hero) . '" width="600" alt="" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:' . $r . 'px ' . $r . 'px 0 0">' : '')
        . '<div class="bk-pad" style="padding:36px 32px 30px">' . implode('', $H) . '</div></td></tr>'
        . '<tr><td style="padding:22px 18px 0;font-family:' . $bf . ';font-size:12px;line-height:1.6;color:' . $D['muted'] . ';text-align:center">' . str_replace('color:#161314', 'color:' . $D['muted'], $o['footHtml'])
        . '<p style="margin:8px 0 0">Bagdi Kata &middot; <a href="' . $esc($site) . '" style="color:' . $D['muted'] . '">' . $esc(preg_replace('#^https?://#i', '', $site)) . '</a></p></td></tr>'
        . '</table></td></tr></table></body></html>';
    $html = str_replace('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 22px"><tr><td width="50%"', '<table class="bk-two" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 22px"><tr><td width="50%"', $html);
    if (!empty($o['webUrl'])) { array_unshift($T, ($en ? 'View in your browser: ' : 'Megnyitás böngészőben: ') . $o['webUrl'], ''); }
    $text = implode("\r\n", $T) . "\r\n\r\n-- \r\n" . $o['footText'] . "\r\n" . $site;
    return array($text, $html);
}
