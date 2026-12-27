<?php
// 料理ページ(kind=f のときは特集ページ)の閲覧数を数える(ファイルに保存。公開フォルダの外に置く)
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
$id = isset($_GET['id']) ? $_GET['id'] : '';
if (!preg_match('/^[a-z0-9_-]{1,40}$/', $id) || !is_file(__DIR__ . "/$id.html")) {
  http_response_code(400); echo '{}'; exit;
}
$dir = dirname(__DIR__) . '/pv-counts' . ((isset($_GET['kind']) && $_GET['kind'] === 'f') ? '/f' : '');
if (!is_dir($dir)) { @mkdir($dir, 0700, true); }
$inc = (isset($_GET['inc']) && $_GET['inc'] === '1');
$ua = isset($_SERVER['HTTP_USER_AGENT']) ? $_SERVER['HTTP_USER_AGENT'] : '';
if ($ua === '' || preg_match('/bot|crawl|spider|slurp|preview|facebookexternalhit|curl|wget|python|headless/i', $ua)) { $inc = false; }
$h = @fopen("$dir/$id.txt", 'c+');
if (!$h) { http_response_code(500); echo '{}'; exit; }
flock($h, LOCK_EX);
$n = (int) stream_get_contents($h);
if ($inc) { $n++; ftruncate($h, 0); rewind($h); fwrite($h, (string) $n); fflush($h); }
flock($h, LOCK_UN); fclose($h);
echo json_encode(array('id' => $id, 'n' => $n));
