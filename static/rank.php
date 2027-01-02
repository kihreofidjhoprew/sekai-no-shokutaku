<?php
// 閲覧数ランキング(上位N件)を返す。kind=f のときは特集ページ
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
$lim = isset($_GET['n']) ? max(1, min(400, (int) $_GET['n'])) : 5;
$dir = dirname(__DIR__) . '/pv-counts' . ((isset($_GET['kind']) && $_GET['kind'] === 'f') ? '/f' : '');
$out = array();
if (is_dir($dir)) {
  foreach (glob("$dir/*.txt") as $f) {
    $id = basename($f, '.txt');
    if (!preg_match('/^[a-z0-9_-]{1,40}$/', $id) || !is_file(__DIR__ . "/$id.html")) continue;
    $n = (int) @file_get_contents($f);
    if ($n > 0) $out[] = array('id' => $id, 'n' => $n);
  }
}
usort($out, function ($a, $b) { return $b['n'] - $a['n'] ?: strcmp($a['id'], $b['id']); });
echo json_encode(array_slice($out, 0, $lim));
