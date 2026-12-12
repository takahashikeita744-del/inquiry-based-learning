/* ランキング・お知らせ用: Firebase(Firestore)との同期。index.html / ranking.html / mail.html / mission.html と各クイズが読み込みます。
   ・1日の切り替わりは「午後9時」です(日付を3時間ずらして数えています: SHIFT)。
   ・コインの増減は各クイズページが localStorage の coin_log_v1 に日付ごとに記録します。
   ・その記録(直近70日)をそのまま Firestore の players コレクションに送り、日間・週間・月間の合計は
     ランキング側で計算します。 */
(function(){
  var CFG={
    apiKey:"AIzaSyBYKjGXBXDDLPyn4NQFWsVxsILWpwNaEdw",
    authDomain:"quiz-ranking-c7ad2.firebaseapp.com",
    projectId:"quiz-ranking-c7ad2",
    storageBucket:"quiz-ranking-c7ad2.firebasestorage.app",
    messagingSenderId:"707691236123",
    appId:"1:707691236123:web:629f20f5fe1f4bc952e1be"
  };
  var COL="players",SHIFT=3*3600*1000,DAILY_MAX=1000000,   // DAILY_MAX: 1日に獲得できるコインの上限。これを超えた日は不正とみなして数えません(Firestoreのルールと同じ値にしてください)
      MAIL_KEY="mail_v1",WD=["日","月","火","水","木","金","土"];
  function gnow(){return new Date(Date.now()+SHIFT)}
  function p2(n){return String(n).padStart(2,"0")}
  function ymd(d){return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
  function parse(k){return new Date(k+"T00:00:00")}
  function weekKey(d){var m=new Date(d.getFullYear(),d.getMonth(),d.getDate());m.setDate(m.getDate()-((m.getDay()+6)%7));return ymd(m)}
  function monthKey(d){return ymd(d).slice(0,7)}
  function rd(k,f){try{var v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return f}}
  function pid(){
    var id=null;
    try{id=localStorage.getItem("player_id_v1");
      if(!id){id="p"+Date.now().toString(36)+Math.random().toString(36).slice(2,10);localStorage.setItem("player_id_v1",id)}
    }catch(e){}
    return id||"p_temp";
  }
  function name(){try{return(localStorage.getItem("username_v1")||"").trim().slice(0,20)||"ゲスト"}catch(e){return"ゲスト"}}
  // ===== アイコンの画像 =====
  // 一覧に使う小さい画像(players に保存)と、1位の枠に使う大きい画像(icons に保存)の2つを作ります。
  // 一覧は小さくして軽く、大きい画像は1位のぶんだけ後から読むので、画質を上げても動きが重くなりません。
  var SMALL_PX=128,SMALL_MAX=24000,BIG_PX=512,BIG_MAX=300000;
  function canWebp(){try{var c=document.createElement("canvas");c.width=c.height=1;return c.toDataURL("image/webp").indexOf("data:image/webp")===0}catch(e){return false}}
  // 画像(dataURL)を、正方形に切り取り・縮小して、文字数が max 以内になるように圧縮します(WebPが使えれば優先)
  function makeIcon(src,px,max,q0){
    return new Promise(function(res){
      var im=new Image();
      im.onerror=function(){res("")};
      im.onload=function(){
        try{
          var cv=document.createElement("canvas");cv.width=cv.height=px;
          var x=cv.getContext("2d"),m=Math.min(im.width,im.height);
          x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
          x.fillStyle="#fff";x.fillRect(0,0,px,px);
          x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,px,px);
          var web=canWebp(),mime=web?"image/webp":"image/jpeg",q=q0,d=cv.toDataURL(mime,q);
          while(d.length>max&&q>.35){q-=.07;d=cv.toDataURL(mime,q)}
          res(d.length>max?"":d);
        }catch(e){res("")}
      };
      im.src=src;
    });
  }
  function iconP(){
    var u="",c="";
    try{u=localStorage.getItem("usericon_v1")||"";c=localStorage.getItem("usericon_s_v4")||""}catch(e){}
    if(!u)return Promise.resolve("");
    if(c)return Promise.resolve(c);
    return makeIcon(u,SMALL_PX,SMALL_MAX,.9).then(function(d){try{localStorage.setItem("usericon_s_v4",d)}catch(e){}return d});
  }
  // 大きい画像は、設定した画像が変わったときだけ送ります
  function bigMark(u){return u.length+":"+u.slice(0,40)+":"+u.slice(-40)}
  function uploadBig(uid){
    var u="";try{u=localStorage.getItem("usericon_v1")||""}catch(e){}
    if(!u||!/^data:image\//.test(u))return Promise.resolve();
    var mk=bigMark(u),sent="";try{sent=localStorage.getItem("icon_big_sent_v1")||""}catch(e){}
    if(sent===mk+"|"+uid)return Promise.resolve();
    return makeIcon(u,BIG_PX,BIG_MAX,.92).then(function(d){
      if(!d)return;
      return init().collection("icons").doc(uid).set({data:d,updated:Date.now()}).then(function(){
        try{localStorage.setItem("icon_big_sent_v1",mk+"|"+uid)}catch(e){}
      });
    });
  }
  var bigMem={};
  function fetchIcon(id){
    if(bigMem[id]!==undefined)return Promise.resolve(bigMem[id]);
    return init().collection("icons").doc(id).get().then(function(s){
      var d=s.exists?(s.data().data||""):"";bigMem[id]=/^data:image\//.test(d)?d:"";return bigMem[id];
    }).catch(function(){return ""});
  }
  // ランキングの一覧を端末に残して、次に開いたとき、すぐ表示できるようにします(上位40人)
  var CACHE_KEY="ranking_cache_v1";
  function cacheRows(a){
    try{
      var t=a.map(function(r){return{id:r.id,name:r.name,icon:r.icon,log:r.log,weekKey:r.weekKey,weekCoins:r.weekCoins,monthKey:r.monthKey,monthCoins:r.monthCoins}})
        .sort(function(x,y){return(+y.monthCoins||0)-(+x.monthCoins||0)}).slice(0,40);
      localStorage.setItem(CACHE_KEY,JSON.stringify({t:Date.now(),rows:t}));
    }catch(e){}
  }
  function cachedRows(){try{var c=JSON.parse(localStorage.getItem(CACHE_KEY));return c&&Array.isArray(c.rows)?c:null}catch(e){return null}}
  function myLog(){return rd("coin_log_v1",{})}

  // type: "d"=日間 "w"=週間(月〜日) "m"=月間。ref は gnow() 基準の日付
  function inPeriod(type,k,ref){
    if(type==="d")return k===ymd(ref);
    if(type==="w")return weekKey(parse(k))===weekKey(ref);
    return k.slice(0,7)===monthKey(ref);
  }
  function sumLog(log,type,ref){
    var s=0,n=0;
    Object.keys(log||{}).forEach(function(k){if(inPeriod(type,k,ref)){var v=+log[k]||0;if(v>DAILY_MAX)v=0;s+=v;n++}});
    return{sum:s,n:n};
  }
  // 実際の時刻での期間の始まりと終わり(どれも午後9時)
  function bounds(type,ref){
    var y=ref.getFullYear(),m=ref.getMonth(),d=ref.getDate(),s,e;
    if(type==="d"){s=new Date(y,m,d-1,21,0);e=new Date(y,m,d,21,0)}
    else if(type==="w"){var w=parse(weekKey(ref));s=new Date(w.getFullYear(),w.getMonth(),w.getDate()-1,21,0);e=new Date(w.getFullYear(),w.getMonth(),w.getDate()+6,21,0)}
    else{s=new Date(y,m,0,21,0);e=new Date(y,m+1,0,21,0)}
    return{start:s,end:e};
  }
  function fmtT(d){return(d.getMonth()+1)+"/"+d.getDate()+"("+WD[d.getDay()]+") "+d.getHours()+":"+p2(d.getMinutes())}
  // 1人分のその期間の合計(記録が無ければ null)
  function valueOf(r,type,ref){
    if(r.log&&typeof r.log==="object"){var x=sumLog(r.log,type,ref);return x.n>0?x.sum:null}
    if(type==="w"&&r.weekKey===weekKey(ref))return+r.weekCoins||0;   // 古い形式のデータ
    if(type==="m"&&r.monthKey===monthKey(ref))return+r.monthCoins||0;
    return null;
  }
  function sums(){
    var g=gnow(),L=myLog();
    return{weekKey:weekKey(g),monthKey:monthKey(g),weekCoins:sumLog(L,"w",g).sum,monthCoins:sumLog(L,"m",g).sum};
  }

  var db=null;
  function init(){
    if(db)return db;
    if(typeof firebase==="undefined")throw new Error("Firebase を読み込めませんでした(ネットにつながっているか確認してください)");
    if(!firebase.apps.length)firebase.initializeApp(CFG);
    db=firebase.firestore();return db;
  }
  // ---- 匿名ログイン(ドキュメントIDをログインのIDにして、自分の記録だけ書けるようにします) ----
  var authP=null;
  function ensureAuth(){
    if(!authP){
      authP=new Promise(function(res,rej){
        init();
        if(!firebase.auth)return rej(new Error("Firebase Auth を読み込めませんでした"));
        var a=firebase.auth(),un=a.onAuthStateChanged(function(u){
          un();
          if(u)res(u.uid);else a.signInAnonymously().then(function(c){res(c.user.uid)},rej);
        },rej);
      });
      authP.catch(function(){authP=null});
    }
    return authP.then(function(uid){try{localStorage.setItem("player_id_v1",uid)}catch(e){}return uid});
  }
  // 送信は1つずつ順番に行います(クイズが終わるたびに送るため)
  var q=Promise.resolve();
  function sync(){
    function run(){return iconP().then(syncWith)}
    q=q.then(run,run);return q;
  }
  function syncSoon(){sync().catch(function(){})}
  // 今日と昨日の分だけを送ります(古い日はサーバーに残っているものを使い、70日より古い日は消します)
  function syncWith(ic){
    var s=sums(),L=myLog(),g=gnow(),t=ymd(g),y=ymd(new Date(g.getFullYear(),g.getMonth(),g.getDate()-1)),lg={},i;
    lg[t]=Math.min(Math.round(+L[t]||0),DAILY_MAX);
    if(L[y]!=null)lg[y]=Math.min(Math.round(+L[y]||0),DAILY_MAX);
    for(i=71;i<=90;i++)lg[ymd(new Date(g.getFullYear(),g.getMonth(),g.getDate()-i))]=firebase.firestore.FieldValue.delete();
    var doc={name:name(),weekKey:s.weekKey,weekCoins:s.weekCoins,monthKey:s.monthKey,monthCoins:s.monthCoins,
      updated:Date.now(),icon:ic,log:lg,ts:firebase.firestore.FieldValue.serverTimestamp()};
    return ensureAuth().then(function(uid){
      var ref=init().collection(COL).doc(uid);
      return ref.set(doc,{merge:true}).catch(function(e){
        // 古い形式の記録が残っていて拒否された場合は、自分の記録を一度消して作り直します(1回だけ)
        if(!e||e.code!=="permission-denied")throw e;
        return ref.delete().then(function(){return ref.set(doc,{merge:true})});
      });
    }).then(function(){
      // 1位の枠に出す大きい画像は、記録の送信とは別に、あとから静かに送ります(失敗しても気にしません)
      ensureAuth().then(uploadBig).catch(function(){});
      return s;
    });
  }
  function fetchAll(){
    return init().collection(COL).limit(1000).get().then(function(q){
      var a=[];q.forEach(function(d){var x=d.data();x.id=d.id;a.push(x)});return a;
    });
  }

  /* ---- お知らせ(メッセージ) ---- */
  function mailList(){var a=rd(MAIL_KEY,[]);return Array.isArray(a)?a:[]}
  function mailSave(a){try{localStorage.setItem(MAIL_KEY,JSON.stringify(a.slice(0,100)))}catch(e){}}
  function mailAdd(m){
    var a=mailList();
    if(a.some(function(x){return x.id===m.id}))return false;
    a.unshift({id:m.id,title:m.title,body:m.body,time:m.time||Date.now(),read:false});
    a.sort(function(x,y){return y.time-x.time});
    mailSave(a);return true;
  }
  function mailUnread(){return mailList().filter(function(x){return!x.read}).length}
  function mailSeed(){
    mailAdd({id:"welcome_v1",time:1,
      title:"【公式】ランキングへようこそ",
      body:"日間・週間・月間のコインランキングが始まりました。\n日間・週間・月間のランキングで1位になると、このお知らせに報告が届きます。\n\n1日の切り替わりは毎日 午後9時 です。週間は日曜日の午後9時、月間は月末の午後9時が締め切りです。"});
  }
  var TN={d:"日間",w:"週間",m:"月間"};
  // 終わった期間で自分が1位だったら、お知らせを届ける
  function collectAwards(){
    return fetchAll().then(function(rows){
      var g=gnow(),me=pid(),c=[],i;
      rows=rows.filter(function(r){return r.id!==me});rows.push({id:me,log:myLog()});
      for(i=1;i<=7;i++)c.push(["d",new Date(g.getFullYear(),g.getMonth(),g.getDate()-i)]);
      for(i=1;i<=4;i++)c.push(["w",new Date(g.getFullYear(),g.getMonth(),g.getDate()-7*i)]);
      for(i=1;i<=2;i++)c.push(["m",new Date(g.getFullYear(),g.getMonth()-i,15)]);
      c.forEach(function(x){
        var type=x[0],ref=x[1],vals=[];
        rows.forEach(function(r){var v=valueOf(r,type,ref);if(v!==null)vals.push({id:r.id,v:v})});
        if(!vals.length)return;
        var max=Math.max.apply(null,vals.map(function(o){return o.v}));
        if(max<=0)return;
        var mine=vals.filter(function(o){return o.id===me})[0];
        if(!mine||mine.v!==max)return;
        var tie=vals.filter(function(o){return o.v===max}).length>1,b=bounds(type,ref);
        var key=type==="d"?ymd(ref):type==="w"?weekKey(ref):monthKey(ref);
        mailAdd({id:"award_"+type+"_"+key,time:Date.now(),
          title:"【"+TN[type]+"ランキング】"+(tie?"同率":"")+"1位になりました!",
          body:TN[type]+"ランキングで"+(tie?"同率":"")+"1位になりました。おめでとうございます!\n\n期間:"+fmtT(b.start)+" 〜 "+fmtT(b.end)+"\n獲得コイン:"+max+"\n参加:"+vals.length+"人"});
      });
      return mailUnread();
    });
  }
  // 自分のランキング記録を消す(ゲストのまま別の端末のアカウントにログインするときに、二重表示を防ぐため)
  function deleteMine(){return ensureAuth().then(function(uid){
    var db=init();db.collection("icons").doc(uid).delete().catch(function(){});
    try{localStorage.removeItem("icon_big_sent_v1")}catch(e){}
    return db.collection(COL).doc(uid).delete()})}
  window.FB={fetchIcon:fetchIcon,cacheRows:cacheRows,cachedRows:cachedRows,init:init,ensureAuth:ensureAuth,deleteMine:deleteMine,sync:sync,syncSoon:syncSoon,fetchAll:fetchAll,sums:sums,pid:pid,name:name,gnow:gnow,ymd:ymd,weekKey:weekKey,monthKey:monthKey,
    valueOf:valueOf,bounds:bounds,fmtT:fmtT,collectAwards:collectAwards,
    mailList:mailList,mailSave:mailSave,mailUnread:mailUnread,mailSeed:mailSeed};
})();
