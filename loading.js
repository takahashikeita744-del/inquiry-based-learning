/* ===== ローディング画面 =====
 * ・サイトに入ったときと、ページを切り替えるときに、真っ白な画面を出します。
 * ・右下に「ローディング中」の表示、中央に「ロゴの枠」があります。
 * ・ロゴを入れるには、picture フォルダに logo.png を置くだけです(置くまでは点線の枠が出ます)。
 * ・最初に入ったとき(タブを開いて最初の1回)だけ、画像を先に読み込みます。
 * 各ページの <head> の先頭で、このファイルを読み込みます。
 */
(function(){
  if(window.__ldStarted)return;window.__ldStarted=true;
  var root=document.documentElement,cs=document.currentScript;
  var base=cs&&cs.src?cs.src.replace(/loading\.js(\?.*)?$/,""):"";
  var MIN_MS=260;            // 点滅して見えないように、最低これだけは出します
  var MAX_MS=6000;           // 何かが遅くても、これ以上は待たせません
  var t0=Date.now(),hidden=false,sw=false;

  // ---- 見た目 ----
  var st=document.createElement("style");
  st.textContent=
    "#ld{position:fixed;inset:0;z-index:2147483647;background:#fff;opacity:1;transition:opacity .28s ease;display:block}"+
    "#ld.off{opacity:0;pointer-events:none}"+
    "#ld .ld-logo{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:min(220px,50vw);aspect-ratio:1/1;display:grid;place-items:center}"+
    "#ld .ld-logo img{max-width:100%;max-height:100%;object-fit:contain;display:block}"+
    "#ld .ld-logo.nologo{border:2px dashed #c9d8ea;border-radius:16px;color:#a9bbd2;font:700 15px/1 'Hiragino Sans','Yu Gothic','Meiryo',sans-serif;letter-spacing:.2em}"+
    "#ld .ld-logo.nologo img{display:none}"+
    "#ld .ld-logo:not(.nologo) span{display:none}"+
    "#ld .ld-st{position:absolute;right:18px;bottom:16px;display:flex;align-items:center;gap:10px;color:#17365f;font:700 14px/1 'Hiragino Sans','Yu Gothic','Meiryo',sans-serif}"+
    "#ld .ld-sp{width:22px;height:22px;border-radius:50%;border:3px solid #d6e6f7;border-top-color:#2d8cf0;animation:ldspin .8s linear infinite}"+
    "#ld .ld-pc{min-width:3em;text-align:right;color:#35557a;font-variant-numeric:tabular-nums}"+
    "@keyframes ldspin{to{transform:rotate(360deg)}}"+
    "@media (prefers-reduced-motion:reduce){#ld .ld-sp{animation-duration:2.4s}#ld{transition:none}}";
  var box=document.createElement("div");
  box.id="ld";box.setAttribute("role","status");box.setAttribute("aria-live","polite");
  box.innerHTML=
    '<div class="ld-logo"><img alt="" src="'+base+'picture/logo.png"><span>LOGO</span></div>'+
    '<div class="ld-st"><span class="ld-pc" id="ldPc"></span><span>ローディング中</span><i class="ld-sp"></i></div>';
  root.appendChild(st);root.appendChild(box);
  var logo=box.querySelector(".ld-logo"),img=logo.querySelector("img");
  var setNo=function(){logo.classList.add("nologo")};
  img.onerror=setNo;
  if(img.complete&&img.naturalWidth===0&&img.src)setTimeout(function(){if(!img.naturalWidth)setNo()},0);

  function show(){hidden=false;box.classList.remove("off");box.style.display="block"}
  function hide(){
    if(hidden)return;
    var wait=Math.max(0,MIN_MS-(Date.now()-t0));
    setTimeout(function(){
      hidden=true;box.classList.add("off");
      setTimeout(function(){if(hidden)box.style.display="none"},320);
    },wait);
  }

  // ---- 最初の1回だけ: 画像を先に読み込む ----
  var first=false;
  try{first=!sessionStorage.getItem("ld_seen_v1");sessionStorage.setItem("ld_seen_v1","1")}catch(e){}
  var pics=["background.png","background1.png","background2.png","background3.png","coin.png","English_icon.png","Japanese_icon.png","Nihonshi_icon.png","Science_icon.png","Seibutu.png","Cobun.png","Bungakushi.png","Mission_icon.png","Ranking_icon.png","Other.png"];
  var pre={done:true};
  if(first&&base){
    pre.done=false;var n=0,pc=document.getElementById("ldPc");
    var step=function(){n++;if(pc)pc.textContent=Math.round(n/pics.length*100)+"%";if(n>=pics.length)pre.done=true;tryHide()};
    pics.forEach(function(p){var i=new Image();i.onload=i.onerror=step;i.src=base+"picture/"+p});
  }

  // ---- 消すタイミング: ページの読み込みが終わったら ----
  var domReady=document.readyState!=="loading";
  function tryHide(){if(domReady&&pre.done)hide()}
  if(!domReady)document.addEventListener("DOMContentLoaded",function(){domReady=true;tryHide()});
  else tryHide();
  setTimeout(hide,MAX_MS);

  // 最初に入ったとき(ホーム)は、ランキングを裏で先に取っておく(あとで開いたとき、すぐ出るように)
  window.addEventListener("load",function(){
    if(!first)return;
    setTimeout(function(){
      try{if(window.FB&&FB.fetchAll&&FB.cacheRows&&/(^|\/)(index\.html)?$/.test(location.pathname))FB.fetchAll().then(FB.cacheRows).catch(function(){})}catch(e){}
    },1200);
  });

  // ---- ページを切り替えるとき: すぐに白い画面にする ----
  function leaving(){if(sw)return;sw=true;t0=Date.now();show();
    // 移動しなかったとき(ダウンロードなど)は、少ししたら元に戻す
    setTimeout(function(){sw=false;hide()},4000)}
  document.addEventListener("click",function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;
    if(!a||a.target&&a.target!=="_self"||a.hasAttribute("download"))return;
    var h=a.getAttribute("href")||"";
    if(!h||h.charAt(0)==="#"||/^(javascript:|mailto:|tel:)/i.test(h))return;
    try{var u=new URL(a.href,location.href);if(u.origin!==location.origin)return;if(u.pathname===location.pathname&&u.search===location.search&&u.hash)return}catch(x){return}
    leaving();
  },true);
  // 「戻る」で戻ってきたとき(前の画面がそのまま出る場合)は、白い画面を消す
  window.addEventListener("pageshow",function(e){if(e.persisted){sw=false;t0=Date.now();domReady=true;pre.done=true;hide()}});
  // ボタンなどでページ移動したとき(location の変更)も、できるだけ白くする
  window.addEventListener("beforeunload",function(){if(document.readyState!=="loading")leaving()});
})();
