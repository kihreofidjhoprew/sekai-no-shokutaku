<?php
// お問い合わせフォームの送信先。内容をメールで運営者に届け、contact.html に結果を返す。
header('X-Robots-Tag: noindex, nofollow');
date_default_timezone_set('Asia/Tokyo');
$back = function ($r) { header('Location: contact.html?r=' . $r, true, 303); exit; };
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { $back('err'); }

$TO = 'workcontact416@gmail.com';
$FROM = 'noreply@tabisurukitchen.com';

$f = function ($k, $max) {
  $v = isset($_POST[$k]) ? (string) $_POST[$k] : '';
  $v = str_replace("\0", '', $v);
  return mb_substr(trim($v), 0, $max, 'UTF-8');
};
$name = $f('name', 80);
$email = $f('email', 200);
$kind = $f('kind', 40);
$page = $f('page', 300);
$body = $f('body', 5000);
$trap = $f('website', 200);
$t = (int) $f('t', 20);

// 機械的な送信を落とす(見えない欄が埋まっている、入力が速すぎる)。見た目は送信成功と同じにする
if ($trap !== '') { $back('ok'); }
if ($t > 0 && (microtime(true) * 1000 - $t) < 3000) { $back('ok'); }

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $body === '' || empty($_POST['agree'])) { $back('input'); }
// ヘッダーに改行を入れられないようにする
$oneline = function ($s) { return preg_replace('/[\r\n]+/', ' ', $s); };
$name = $oneline($name); $email = $oneline($email); $kind = $oneline($kind); $page = $oneline($page);

// 同じ送信元からの連続送信を制限する(1時間に5件まで)。IPはハッシュにして公開フォルダの外に一時保存
$dir = dirname(__DIR__) . '/contact-rl';
if (!is_dir($dir)) { @mkdir($dir, 0700, true); }
$ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '';
$key = $dir . '/' . substr(hash('sha256', 'tk-contact|' . $ip), 0, 32) . '.txt';
$now = time();
$hist = array();
if (is_file($key)) { foreach (file($key, FILE_IGNORE_NEW_LINES) as $x) { if ((int) $x > $now - 3600) { $hist[] = (int) $x; } } }
if (count($hist) >= 5) { $back('many'); }
$hist[] = $now;
@file_put_contents($key, implode("\n", $hist), LOCK_EX);
// 古い記録を片づける
foreach (glob($dir . '/*.txt') as $g) { if (@filemtime($g) < $now - 86400) { @unlink($g); } }

mb_language('uni');
mb_internal_encoding('UTF-8');
$subject = '【旅するキッチン】お問い合わせ: ' . $kind;
$text = "旅するキッチンのお問い合わせフォームから送信がありました。\n\n"
  . "お名前: " . ($name !== '' ? $name : '(未記入)') . "\n"
  . "メールアドレス: $email\n"
  . "種類: $kind\n"
  . "対象のページ: " . ($page !== '' ? $page : '(未記入)') . "\n"
  . "送信日時: " . date('Y-m-d H:i:s') . "\n\n"
  . "----- お問い合わせ内容 -----\n$body\n";
$headers = "From: " . mb_encode_mimeheader('旅するキッチン お問い合わせ') . " <$FROM>\r\n"
  . "Reply-To: $email\r\n";
$ok = @mb_send_mail($TO, $subject, $text, $headers, '-f' . $FROM);
$back($ok ? 'ok' : 'err');
