// 運営者情報・お問い合わせ・プライバシーポリシー・免責事項・404 のページを作る。gen.js から読み込む。
module.exports=({D,SITE,BASE,abs,fs,path,OUT})=>{
const UPD='2027年1月1日';
const page=(file,title,desc,body,{noindex=false}={})=>{
const ttl=`${title} - ${SITE}`;
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ttl}</title><meta name="description" content="${desc}">
${noindex?'<meta name="robots" content="noindex">'+(BASE?`<base href="${BASE}/">`:''):''}${BASE&&!noindex?`<link rel="canonical" href="${abs(file)}">`:''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dishes/dish.css?v=${SV}">
<style>
.doc{max-width:760px;margin:0 auto 56px}
.doc h1{font-size:clamp(26px,4vw,36px);margin:8px 0 10px}
.doc .lead{color:var(--mute);margin:0 0 28px;line-height:1.9}
.doc h2{font-size:19px;margin:34px 0 10px;padding-left:12px;border-left:4px solid var(--red)}
.doc p,.doc li{line-height:1.95;font-size:15.5px}
.doc ul{padding-left:1.3em}
.doc dl{display:grid;grid-template-columns:9em 1fr;gap:0;border-top:1px solid var(--line);margin:0}
.doc dt,.doc dd{margin:0;padding:12px 4px;border-bottom:1px solid var(--line);line-height:1.8}
.doc dt{font-weight:700;color:var(--mute)}
.doc .pupd{color:var(--mute);font-size:13px;margin-top:36px}
@media(max-width:560px){.doc dl{grid-template-columns:1fr}.doc dt{border-bottom:0;padding-bottom:0}}
.cf{display:flex;flex-direction:column;gap:16px;margin-top:10px}
.cf label{display:flex;flex-direction:column;gap:6px;font-weight:700;font-size:15px}
.cf label small{font-weight:400;color:var(--mute)}
.cf input,.cf select,.cf textarea{font:inherit;font-size:16px;padding:12px 14px;border:1px solid var(--line);border-radius:6px;background:var(--card);color:var(--ink)}
.cf textarea{min-height:180px;resize:vertical}
.cf input:focus,.cf select:focus,.cf textarea:focus{outline:2px solid var(--red);outline-offset:1px}
.cf .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.cf .agree{flex-direction:row;align-items:flex-start;gap:10px;font-weight:400}
.cf .agree input{width:20px;height:20px;margin-top:4px;flex:none}
.cf button{align-self:flex-start;min-height:48px;padding:0 32px;border:0;border-radius:6px;background:var(--red);color:#fff;font:inherit;font-weight:700;font-size:16px;cursor:pointer}
.cf button:hover{filter:brightness(1.08)}
.msg{padding:14px 16px;border-radius:6px;margin:0 0 20px;line-height:1.8}
.msg.ok{background:#e6f2e8;color:#1f5a2c}.msg.ng{background:#fbe9e4;color:#8a2a12}
.nf{text-align:center;padding:30px 0 10px}.nf .big{font-family:"Dela Gothic One",sans-serif;font-size:72px;color:var(--red);margin:0;line-height:1}
.nfl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;margin-top:20px}
.nfl a{display:block;text-decoration:none;color:inherit}.nfl img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:6px;display:block}
.nfl b{display:block;margin-top:6px;font-size:14px}
.nfs{display:flex;gap:8px;max-width:420px;margin:18px auto 0}
.nfs input{flex:1;font:inherit;font-size:16px;padding:10px 12px;border:1px solid var(--line);border-radius:6px}
.nfs button{min-height:44px;padding:0 18px;border:0;border-radius:6px;background:var(--red);color:#fff;font:inherit;font-weight:700;cursor:pointer}
</style>
</head><body>
<header><div class="wrap"><a class="logo" href="index.html">${SITE}</a><nav><a href="list.html">料理一覧</a><a href="features.html">特集</a><a href="glossary.html">食材・スパイス辞典</a></nav></div></header>
<main class="wrap">
<p class="crumb" style="font-size:13px;margin:14px 0"><a href="index.html">${SITE}</a> › ${title}</p>
<div class="doc">${body}</div>
</main>
<footer><div class="wrap"><a href="index.html">${SITE}</a></div></footer>
<script src="dishes/side.js?v=${SV}" defer></script>
</body></html>`;
fs.writeFileSync(path.join(OUT,file),html)};

/* 運営者情報 */
page('about.html','運営者情報・このサイトについて',`${SITE}の運営者情報と、サイトの目的、記事の作り方について。`,`
<h1>運営者情報・このサイトについて</h1>
<p class="lead">${SITE}は、世界各地の料理を、家庭で作れるレシピと、その料理が生まれた土地の歴史や文化の小話と一緒に紹介するサイトです。</p>
<h2>運営者</h2>
<dl>
<dt>サイト名</dt><dd>${SITE}</dd>
<dt>URL</dt><dd>https://tabisurukitchen.com/</dd>
<dt>運営者</dt><dd>${SITE} 管理人(個人運営)</dd>
<dt>開設</dt><dd>2026年12月</dd>
<dt>掲載数</dt><dd>${D.length}皿(毎日少しずつ追加しています)</dd>
<dt>お問い合わせ</dt><dd><a href="contact.html">お問い合わせフォーム</a></dd>
</dl>
<h2>サイトの目的</h2>
<p>知らない国の料理は、その土地への一番近い入口です。ふだんなかなか出会わない国の料理でも、作り方と背景を知れば、台所からその国を旅することができます。${SITE}は、日本ではあまり知られていない料理も含めて、世界の食卓を一皿ずつ紹介していきます。</p>
<h2>記事の作り方</h2>
<ul>
<li>料理の歴史や文化の話は、各国の公的機関、博物館、報道、専門書などの資料をもとに、事実関係を確かめて書いています。諸説ある話は「〜といわれます」「〜という説があります」と書き分けています。</li>
<li>レシピは、それぞれの土地で一般的な作り方をもとに、日本の家庭で作りやすい分量と手順にまとめています。手に入りにくい材料には、代わりになる材料も紹介しています。</li>
<li>文章の作成には生成AIを補助的に使っています。公開する内容は、資料と照らし合わせて確認しています。</li>
<li>写真は、主にWikimedia Commonsで公開されている、自由に使えるライセンスの写真を使っています。撮影者とライセンスは<a href="credits.html">画像の著作権表示</a>のページにまとめています。</li>
</ul>
<h2>誤りを見つけたら</h2>
<p>内容の誤りや、写真の権利に関するご指摘は、<a href="contact.html">お問い合わせフォーム</a>からお知らせください。確認のうえ、すみやかに修正します。</p>
<p class="pupd">最終更新: ${UPD}</p>`);

/* お問い合わせ */
page('contact.html','お問い合わせ',`${SITE}へのお問い合わせはこちらのフォームから。記事内容の誤り、写真の権利、その他のご連絡を受け付けています。`,`
<h1>お問い合わせ</h1>
<div id="cmsg"></div>
<p class="lead">記事の内容の誤り、写真の権利に関するご連絡、その他のお問い合わせは、下のフォームからお送りください。内容を確認のうえ、必要に応じてメールでお返事します。お返事までに数日かかることがあります。</p>
<form class="cf" action="contact.php" method="post" accept-charset="UTF-8">
<label>お名前<small>ニックネームでもかまいません(任意)</small><input type="text" name="name" maxlength="80" autocomplete="name"></label>
<label>メールアドレス<small>お返事に使います(必須)</small><input type="email" name="email" maxlength="200" required autocomplete="email"></label>
<label>お問い合わせの種類<select name="kind"><option>記事の内容について</option><option>写真・画像の権利について</option><option>サイトへのご意見・ご感想</option><option>その他</option></select></label>
<label>対象のページ<small>わかれば、ページのURLや料理名(任意)</small><input type="text" name="page" maxlength="300"></label>
<label>お問い合わせ内容(必須)<textarea name="body" maxlength="5000" required></textarea></label>
<div class="hp" aria-hidden="true"><label>空欄のままにしてください<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
<input type="hidden" name="t" id="ct" value="">
<label class="agree"><input type="checkbox" name="agree" value="1" required><span><a href="privacy.html">プライバシーポリシー</a>に同意して送信します</span></label>
<button type="submit">送信する</button>
</form>
<p class="pupd">お電話でのお問い合わせは受け付けていません。営業・広告のご案内にはお返事できない場合があります。</p>
<script>
(()=>{document.getElementById('ct').value=Date.now();
const q=new URLSearchParams(location.search).get('r'),m=document.getElementById('cmsg');
if(q==='ok')m.innerHTML='<p class="msg ok">お問い合わせを送信しました。ありがとうございます。</p>';
else if(q)m.innerHTML='<p class="msg ng">送信できませんでした。'+(q==='input'?'メールアドレスとお問い合わせ内容を確認して、もう一度お試しください。':q==='many'?'短い時間に何度も送信されたため、しばらく時間をおいてからお試しください。':'時間をおいて、もう一度お試しください。')+'</p>';})();
</script>`);

/* プライバシーポリシー */
page('privacy.html','プライバシーポリシー',`${SITE}のプライバシーポリシー。アクセス解析(Googleアナリティクス)、Cookie、お問い合わせで受け取る情報の扱いについて。`,`
<h1>プライバシーポリシー</h1>
<p class="lead">${SITE}(以下「当サイト」)は、利用者の個人情報とプライバシーを大切に扱います。当サイトでの情報の扱いについて、次のとおり定めます。</p>
<h2>アクセス解析ツールについて</h2>
<p>当サイトでは、Google LLCが提供するアクセス解析ツール「Googleアナリティクス」を利用しています。Googleアナリティクスは、Cookie(クッキー)を使って、利用者のアクセス情報(閲覧したページ、滞在時間、おおまかな地域、使っている端末やブラウザの種類など)を収集します。この情報は匿名で収集され、個人を特定するものではありません。</p>
<p>収集された情報は、Googleのプライバシーポリシーに基づいて管理されます。詳しくは<a href="https://marketingplatform.google.com/about/analytics/terms/jp/" rel="noopener" target="_blank">Googleアナリティクス利用規約</a>と<a href="https://policies.google.com/technologies/partner-sites?hl=ja" rel="noopener" target="_blank">Googleのサービスを使用するサイトやアプリから収集した情報のGoogleによる使用</a>をご覧ください。</p>
<p>Cookieはブラウザの設定で無効にできます。また、<a href="https://tools.google.com/dlpage/gaoptout?hl=ja" rel="noopener" target="_blank">Googleアナリティクス オプトアウト アドオン</a>を使うと、Googleアナリティクスによる情報の収集を止めることができます。</p>
<h2>閲覧数の集計について</h2>
<p>当サイトでは、人気ランキングを表示するために、各ページが読まれた回数を当サイトのサーバーで数えています。集計しているのはページごとの回数だけで、利用者を特定する情報は保存していません。</p>
<h2>お問い合わせで受け取る情報について</h2>
<p>お問い合わせフォームでは、お名前(任意)、メールアドレス、お問い合わせ内容を受け取ります。これらの情報は、お問い合わせへの返信と、必要な連絡のためだけに使い、法令に基づく場合を除いて、本人の同意なく第三者に提供することはありません。また、迷惑な送信を防ぐために、送信元のIPアドレスをもとにした短時間の送信回数の記録を一時的に保存することがあります。</p>
<h2>広告について</h2>
<p>当サイトでは、現在広告を掲載していません。今後、広告を掲載する場合は、このページでお知らせします。</p>
<h2>外部サイトへのリンクについて</h2>
<p>当サイトには、資料や写真の出典として外部サイトへのリンクがあります。リンク先での個人情報の扱いについては、それぞれのサイトのプライバシーポリシーをご確認ください。</p>
<h2>このポリシーの変更について</h2>
<p>当サイトは、必要に応じてこのプライバシーポリシーを変更することがあります。変更した場合は、このページでお知らせします。</p>
<h2>お問い合わせ</h2>
<p>このポリシーに関するお問い合わせは、<a href="contact.html">お問い合わせフォーム</a>からお送りください。</p>
<p class="pupd">制定日: ${UPD}</p>`);

/* 免責事項 */
page('disclaimer.html','免責事項',`${SITE}の免責事項。レシピ、アレルギー、掲載情報の正確性、外部リンク、著作権について。`,`
<h1>免責事項</h1>
<p class="lead">${SITE}(以下「当サイト」)をご利用いただく前に、次の内容をご確認ください。</p>
<h2>レシピについて</h2>
<p>当サイトのレシピの分量、調理時間、辛さの目安は、一般的な作り方をもとにした目安です。材料や調理器具、火加減によって仕上がりは変わります。調理の際は、火や刃物、油の扱いに十分ご注意ください。</p>
<h2>アレルギーと食品の安全について</h2>
<p>料理によっては、小麦、卵、乳、えび、かに、そば、落花生(ピーナッツ)、ナッツ類などのアレルギーの原因になる食材を使っています。食物アレルギーのある方は、材料を必ずご自身でご確認ください。また、肉や魚介、卵、内臓などは十分に加熱し、生ものは鮮度と衛生に注意して扱ってください。妊娠中の方、乳幼児、高齢の方、持病のある方は、食材や調理方法について、必要に応じて医師などの専門家にご相談ください。</p>
<h2>掲載している情報について</h2>
<p>料理の歴史や文化の話は、資料をもとにできるだけ正確に書くよう努めていますが、料理の起源などには諸説あるものも多く、内容の正確さや最新性を保証するものではありません。誤りに気づかれた場合は、<a href="contact.html">お問い合わせフォーム</a>からお知らせください。</p>
<p>当サイトの情報を利用したことによって生じた損害やトラブルについて、当サイトは責任を負いかねます。あらかじめご了承ください。</p>
<h2>外部リンクについて</h2>
<p>当サイトからリンクしている外部サイトの内容について、当サイトは責任を負いません。リンク先のサイトのご利用は、それぞれの利用規約に従ってください。</p>
<h2>著作権と写真について</h2>
<p>当サイトの文章の著作権は当サイトに帰属します。文章の無断転載はご遠慮ください。引用する場合は、出典として当サイトの名前とページのURLを明記してください。</p>
<p>当サイトの写真は、主にWikimedia Commonsなどで公開されている、自由に利用できるライセンスの写真を、それぞれのライセンスに従って使っています。撮影者とライセンスは<a href="credits.html">画像の著作権表示</a>のページに記載しています。写真の権利者の方で、掲載に問題がある場合は、<a href="contact.html">お問い合わせフォーム</a>からご連絡ください。確認のうえ、すみやかに対応します。</p>
<p class="pupd">制定日: ${UPD}</p>`);

/* 404 */
const pick=[...D].sort((a,b)=>(b.no||0)-(a.no||0)).slice(0,8);
page('404.html','ページが見つかりません','お探しのページは見つかりませんでした。',`
<div class="nf"><p class="big">404</p><h1>ページが見つかりません</h1>
<p class="lead">お探しのページは、移動したか削除された可能性があります。トップページや料理一覧から、または下の料理からどうぞ。</p>
<p style="margin-top:18px"><a href="index.html">トップページへ</a> ・ <a href="list.html">料理一覧</a> ・ <a href="ranking.html">人気ランキング</a></p></div>
<h2>新しく追加した料理</h2>
<div class="nfl">${pick.map(d=>`<a href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="" loading="lazy" width="300" height="300"><b>${d.n}</b></a>`).join('')}</div>`,{noindex:true});
};
