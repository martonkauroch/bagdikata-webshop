<?php
define('BK_API', 1);
require __DIR__ . '/_lib.php';
$f = isset($_GET['f']) && is_string($_GET['f']) && preg_match('/^([a-f0-9]{32})\.(jpg|png|webp|gif)$/', $_GET['f'], $m) ? $m : null;
$src = $f ? DATA_DIR . '/img/' . $f[0] : '';
$crop = !empty($_GET['hero']); $card = !empty($_GET['card']);
if (!$f || !is_file($src)) { http_response_code(404); exit; }
$dir = DATA_DIR . '/og';
if (!is_dir($dir)) { @mkdir($dir, 0755, true); }
$cache = $dir . '/nl-' . sha1($src . '|' . filemtime($src) . '|v1|' . ($crop ? 'h' : '') . ($card ? 'c' : '')) . '.jpg';
if (!is_file($cache)) {
    $info = @getimagesize($src); $im = null;
    if ($info && function_exists('imagecreatetruecolor')) {
        if ($info[2] === IMAGETYPE_JPEG) { $im = @imagecreatefromjpeg($src); }
        elseif ($info[2] === IMAGETYPE_PNG) { $im = @imagecreatefrompng($src); }
        elseif ($info[2] === IMAGETYPE_WEBP && function_exists('imagecreatefromwebp')) { $im = @imagecreatefromwebp($src); }
        elseif ($info[2] === IMAGETYPE_GIF) { $im = @imagecreatefromgif($src); }
    }
    if (!$im) { http_response_code(404); exit; }
    $w = imagesx($im); $h = imagesy($im); $sy = 0; $sh = $h;
    $sx = 0; $sw = $w;
    if ($crop && $w / $h < 1.6) { $sh = (int) round($w / 1.6); $sy = (int) round(($h - $sh) * 0.3); }
    if ($card) { if ($w / $h > 0.8) { $sw = (int) round($h * 0.8); $sx = (int) round(($w - $sw) / 2); } else { $sh = (int) round($w / 0.8); $sy = (int) round(($h - $sh) * 0.3); } }
    $W = min($card ? 640 : 1200, $sw); $Hh = (int) round($sh * $W / $sw);
    $dst = imagecreatetruecolor($W, $Hh);
    imagefill($dst, 0, 0, imagecolorallocate($dst, 255, 255, 255));
    imagecopyresampled($dst, $im, 0, 0, $sx, $sy, $W, $Hh, $sw, $sh);
    imagejpeg($dst, $cache, 85);
}
header('Content-Type: image/jpeg');
header('Cache-Control: public, max-age=2592000');
header('Content-Length: ' . filesize($cache));
readfile($cache);
