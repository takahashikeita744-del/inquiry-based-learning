/* アカウント(ログイン)とクラウド同期。ゲストのままでも、いままでどおり遊べます。
   ・メールアドレスで登録すると、この端末のデータがクラウド(Firestore の users コレクション)に保存され、
     ほかの端末でログインすると続きから遊べます。
   ・ゲストのまま遊んでいた人は、あとから「新規登録」すれば、いまのデータを引き継げます(匿名ログインを昇格させます)。
   ・同期は「統合(マージ)」で行います。どちらかを上書きせず、成績は大きいほう・記録は日ごとに大きいほう・
     追加した単語やお知らせは合わせる、というルールで合体させます(下の mergeKey)。
   ・ログインしていないとき(ゲスト)は、この機能は何もしません。 */
(function(){
  "use strict";
  var ls;try{ls=window.localStorage;ls.length}catch(e){return}
  var USERS="users",DEBOUNCE=4000,MT_KEY="acc_mt_v1",LAST_KEY="acc_last_v1",RELOAD_KEY="acc_reload_v1",SHIFT=3*3600*1000;
  // 同期する保存データ(player_id_v1 や usericon_s_v4 など、端末ごとのものは含めません)
  var FIXED=["daily_v1","coin_log_v1","mission_log_v1","mission_state_v1","study_log_v1","coins_v1","username_v1","usericon_v1","mail_v1","goal_daily_v1"];
  var NEWER=["username_v1","usericon_v1","goal_daily_v1"];   // 新しく変えたほうを使うもの
  var _set=Storage.prototype.setItem,_get=Storage.prototype.getItem,_rm=Storage.prototype.removeItem;

  function isSynced(k){return FIXED.indexOf(k)>=0||/_(stats|extra)_v\d+$/.test(k)}
  function J(s){try{return s==null?null:JSON.parse(s)}catch(e){return null}}
  function p2(n){return String(n).padStart(2,"0")}
  function dk(d){return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
  function cutoff(n){var d=new Date(Date.now()+SHIFT);d.setDate(d.getDate()-n);return dk(d)}

  /* ---- 「新しく変えたほうを使う」項目の更新時刻を覚えておく ---- */
  var merging=false;
  function readMt(){return J(_get.call(ls,MT_KEY))||{}}
  function stamp(k){try{var m=readMt();m[k]=Date.now();_set.call(ls,MT_KEY,JSON.stringify(m))}catch(e){}}
  Storage.prototype.setItem=function(k,v){_set.call(this,k,v);if(this===ls&&!merging&&NEWER.indexOf(k)>=0)stamp(k)};
  Storage.prototype.removeItem=function(k){_rm.call(this,k);if(this===ls&&!merging&&NEWER.indexOf(k)>=0)stamp(k)};

  /* ---- 統合のルール ---- */
  function mStats(a,b){
    var x=J(a)||{},y=J(b)||{},big=(x.ans||0)>(y.ans||0)?x:y;   // 回答数と正解数は、回答数が多いほうの組を使う
    var o={ans:big.ans||0,ok:big.ok||0,rounds:Math.max(x.rounds||0,y.rounds||0),w:{}},wx=x.w||{},wy=y.w||{};
    Object.keys(wx).concat(Object.keys(wy)).forEach(function(k){
      if(o.w[k])return;var p=wx[k],q=wy[k];
      o.w[k]=!p?q:!q?p:((p.c||0)+(p.n||0))>((q.c||0)+(q.n||0))?p:q;   // 単語ごとに、回答の多いほう
    });
    return JSON.stringify(o);
  }
  function mLines(a,b){
    var seen={},out=[];
    [J(a),J(b)].forEach(function(t){String(t||"").split("\n").forEach(function(l){var s=l.trim();if(s&&!seen[s]){seen[s]=1;out.push(s)}})});
    return JSON.stringify(out.join("\n"));
  }
  function mDaily(a,b){
    var x=J(a)||{},y=J(b)||{},o={};
    Object.keys(x).concat(Object.keys(y)).forEach(function(k){if(o[k])return;var p=x[k],q=y[k];o[k]=!p?q:!q?p:((p.ans||0)>(q.ans||0)?p:q)});
    return JSON.stringify(o);
  }
  function mCoinLog(a,b){
    var x=J(a)||{},y=J(b)||{},o={};
    Object.keys(x).concat(Object.keys(y)).forEach(function(k){o[k]=Math.max(+x[k]||0,+y[k]||0)});
    var ks=Object.keys(o).sort();while(ks.length>70)delete o[ks.shift()];
    return JSON.stringify(o);
  }
  function mStudy(a,b,days){
    var x=J(a)||{},y=J(b)||{},o={},cut=cutoff(days);
    Object.keys(x).concat(Object.keys(y)).forEach(function(d){
      if(o[d]||d<cut)return;var p=x[d]||{},q=y[d]||{},r={};
      Object.keys(p).concat(Object.keys(q)).forEach(function(id){if(r[id])return;var u=p[id],v=q[id];r[id]=!u?v:!v?u:((u.a||0)>(v.a||0)?u:v)});
      o[d]=r;
    });
    return JSON.stringify(o);
  }
  function mMission(a,b,days){
    var x=J(a)||{},y=J(b)||{},o={},cut=cutoff(days);
    Object.keys(x).concat(Object.keys(y)).forEach(function(d){
      if(o[d]||d<cut)return;var p=x[d]||{},q=y[d]||{},r={a:0,o:0,q:{}},pq=p.q||{},cq=q.q||{};
      Object.keys(pq).concat(Object.keys(cq)).forEach(function(id){if(r.q[id])return;var u=pq[id],v=cq[id];r.q[id]=!u?v:!v?u:((u.a||0)>(v.a||0)?u:v)});
      var ids=Object.keys(r.q);
      if(ids.length){ids.forEach(function(id){r.a+=r.q[id].a||0;r.o+=r.q[id].o||0})}
      else{var big=(p.a||0)>(q.a||0)?p:q;r.a=big.a||0;r.o=big.o||0}
      o[d]=r;
    });
    return JSON.stringify(o);
  }
  function mState(a,b){   // ミッションの状態: 日と週ごとに、新しいほう(同じなら受け取りの多いほう。同数ならクラウド)を使う
    var x=J(a)||{},y=J(b)||{};
    function pick(kk,cl){
      if(!x[kk])return y;if(!y[kk])return x;
      if(x[kk]!==y[kk])return x[kk]>y[kk]?x:y;
      return (x[cl]||[]).length>(y[cl]||[]).length?x:y;
    }
    var d=pick("dayKey","dClaimed"),w=pick("weekKey","wClaimed");
    return JSON.stringify({dayKey:d.dayKey,daily:d.daily,dClaimed:d.dClaimed||[],weekKey:w.weekKey,weekly:w.weekly,wClaimed:w.wClaimed||[]});
  }
  function mMail(a,b){
    var m={};
    [J(a),J(b)].forEach(function(l){(Array.isArray(l)?l:[]).forEach(function(x){if(!x||!x.id)return;var p=m[x.id];if(!p)m[x.id]=x;else p.read=!!(p.read||x.read)})});
    return JSON.stringify(Object.keys(m).map(function(k){return m[k]}).sort(function(p,q){return (q.time||0)-(p.time||0)}).slice(0,100));
  }
  function mergeKey(k,a,b,lmt,cmt){
    if(a==null)return b;if(b==null)return a;if(a===b)return a;
    if(NEWER.indexOf(k)>=0)return (lmt[k]||0)>(cmt[k]||0)?a:b;
    if(/_stats_v\d+$/.test(k))return mStats(a,b);
    if(/_extra_v\d+$/.test(k))return mLines(a,b);
    switch(k){
      case"daily_v1":return mDaily(a,b);
      case"coin_log_v1":return mCoinLog(a,b);
      case"mission_log_v1":return mMission(a,b,21);
      case"study_log_v1":return mStudy(a,b,120);
      case"mission_state_v1":return mState(a,b);
      case"coins_v1":return String(Math.max(parseInt(a)||0,parseInt(b)||0));
      case"mail_v1":return mMail(a,b);
    }
    return b;
  }
  function mergeAll(loc,cloud,lmt,cmt){
    var data={},mt={},keys={};
    Object.keys(loc).concat(Object.keys(cloud)).forEach(function(k){keys[k]=1});
    Object.keys(keys).forEach(function(k){
      var v=mergeKey(k,loc[k]==null?null:loc[k],cloud[k]==null?null:cloud[k],lmt,cmt);
      if(v!=null)data[k]=v;
      if(NEWER.indexOf(k)>=0){var lw=(lmt[k]||0)>(cmt[k]||0);var t=lw?lmt[k]:cmt[k];if(t)mt[k]=t}
    });
    return{data:data,mt:mt};
  }
  function same(a,b){var ka=Object.keys(a),kb=Object.keys(b);if(ka.length!==kb.length)return false;return ka.every(function(k){return a[k]===b[k]})}
  function snapshotLocal(){
    var o={};
    for(var i=0;i<ls.length;i++){var k=ls.key(i);if(isSynced(k)){var v=_get.call(ls,k);if(v!=null)o[k]=v}}
    return o;
  }
  function applyLocal(r){
    var changed=false;merging=true;
    try{
      Object.keys(r.data).forEach(function(k){
        if(_get.call(ls,k)!==r.data[k]){_set.call(ls,k,r.data[k]);changed=true;if(k==="usericon_v1")_rm.call(ls,"usericon_s_v4")}
      });
      var m=readMt();Object.keys(r.mt).forEach(function(k){m[k]=r.mt[k]});_set.call(ls,MT_KEY,JSON.stringify(m));
    }finally{merging=false}
    return changed;
  }

  /* ---- Firebase ---- */
  function fbOk(){try{if(!window.FB||typeof firebase==="undefined"||!firebase.auth)return null;FB.init();return firebase}catch(e){return null}}
  function auth(){var f=fbOk();return f?f.auth():null}
  function user(){var a=auth();return a?a.currentUser:null}
  function isMember(){var u=user();return !!(u&&!u.isAnonymous)}
  var listeners=[],firstDone=false;
  function onChange(cb){listeners.push(cb);try{cb(user())}catch(e){}}
  function notify(){listeners.forEach(function(f){try{f(user())}catch(e){}})}

  var qq=Promise.resolve();
  function syncNow(apply){
    function run(){
      var u=user();
      if(!u||u.isAnonymous)return Promise.resolve({skipped:true,changed:false});
      var db=FB.init(),ref=db.collection(USERS).doc(u.uid);
      return db.runTransaction(function(tx){
        return tx.get(ref).then(function(snap){
          var cd=snap.exists?snap.data():{},cloud=cd.data||{},cmt=cd.mt||{};
          var r=mergeAll(snapshotLocal(),cloud,readMt(),cmt);
          if(!same(r.data,cloud)||!same(r.mt,cmt)){
            if(JSON.stringify(r.data).length>900000)delete r.data.usericon_v1;
            if(JSON.stringify(r.data).length>900000)throw new Error("データが大きすぎて保存できません");
            tx.set(ref,{v:1,data:r.data,mt:r.mt,updated:Date.now()});
          }
          return r;
        });
      }).then(function(r){
        var changed=apply?applyLocal(r):false;
        try{_set.call(ls,LAST_KEY,String(Date.now()))}catch(e){}
        return{changed:changed};
      });
    }
    qq=qq.then(run,run);return qq;
  }
  var timer=null;
  function pushSoon(){
    if(!isMember())return;
    clearTimeout(timer);timer=setTimeout(function(){syncNow(false).catch(function(){})},DEBOUNCE);
  }

  /* ---- 登録・ログイン ---- */
  var MSG={
    "auth/invalid-email":"メールアドレスの形が正しくありません。",
    "auth/email-already-in-use":"このメールアドレスはすでに登録されています。「ログイン」を使ってください。",
    "auth/credential-already-in-use":"このメールアドレスはすでに登録されています。「ログイン」を使ってください。",
    "auth/weak-password":"パスワードは6文字以上にしてください。",
    "auth/missing-password":"パスワードを入力してください。",
    "auth/wrong-password":"メールアドレスかパスワードが違います。",
    "auth/invalid-credential":"メールアドレスかパスワードが違います。",
    "auth/invalid-login-credentials":"メールアドレスかパスワードが違います。",
    "auth/user-not-found":"メールアドレスかパスワードが違います。",
    "auth/too-many-requests":"試した回数が多すぎます。しばらくしてからやり直してください。",
    "auth/network-request-failed":"ネットにつながっていません。接続を確認してください。",
    "auth/operation-not-allowed":"Firebase で「メール/パスワード」のログインがまだ有効になっていません(設定手順を確認してください)。",
    "auth/unauthorized-domain":"このアドレスでは使えません。Firebase の「承認済みドメイン」に追加してください。",
    "auth/operation-not-supported-in-this-environment":"この開き方では使えません。公開したアドレス(https)から開いてください。",
    "permission-denied":"クラウドに保存できませんでした(Firestore のルールを確認してください)。"
  };
  function errText(e){var c=e&&e.code;return MSG[c]||("うまくいきませんでした。"+(e&&e.message?"("+e.message+")":""))}
  function needAuth(){var a=auth();if(!a)return Promise.reject({code:"auth/network-request-failed"});return Promise.resolve(a)}
  function refreshToken(u){return u.getIdToken(true).catch(function(){})}

  function signUp(email,pw){
    return needAuth().then(function(a){
      var p=a.currentUser?Promise.resolve():FB.ensureAuth().catch(function(){});
      return p.then(function(){
        var cur=a.currentUser;
        if(cur&&cur.isAnonymous)return cur.linkWithCredential(firebase.auth.EmailAuthProvider.credential(email,pw));   // ゲストを昇格(IDはそのまま)
        return a.createUserWithEmailAndPassword(email,pw);
      });
    }).then(function(){return refreshToken(user())}).then(function(){return syncNow(true)}).then(function(r){notify();return r});
  }
  function signIn(email,pw){
    return needAuth().then(function(a){
      var cur=a.currentUser,anon=cur&&cur.isAnonymous;
      // ゲストの間のランキング記録は、アカウントの記録と二重にならないように消してから切り替える
      var pre=anon?FB.deleteMine().catch(function(){}).then(function(){return cur.delete().catch(function(){})}):Promise.resolve();
      return pre.then(function(){return a.signInWithEmailAndPassword(email,pw)});
    }).then(function(){return refreshToken(user())}).then(function(){return syncNow(true)}).then(function(r){notify();return r});
  }
  function signOut(){return needAuth().then(function(a){return a.signOut()}).then(function(){notify()})}
  function resetPassword(email){return needAuth().then(function(a){return a.sendPasswordResetEmail(email)})}

  /* ---- 起動 ---- */
  var APPLY=["","index.html","User.html","analysis.html"];
  function page(){return decodeURIComponent((location.pathname||"").split("/").pop())}
  function autoPull(){
    syncNow(true).then(function(r){
      if(r&&r.changed){
        var last=0;try{last=+sessionStorage.getItem(RELOAD_KEY)||0}catch(e){}
        if(Date.now()-last>60000){try{sessionStorage.setItem(RELOAD_KEY,String(Date.now()))}catch(e){}location.reload()}
      }
    }).catch(function(){});
  }
  function start(){
    var a=auth();if(!a)return;
    a.onAuthStateChanged(function(){
      notify();
      if(!firstDone){firstDone=true;if(isMember()&&APPLY.indexOf(page())>=0)autoPull()}
    });
  }
  window.ACC={user:user,isMember:isMember,email:function(){var u=user();return u&&!u.isAnonymous?u.email:""},
    signUp:signUp,signIn:signIn,signOut:signOut,resetPassword:resetPassword,syncNow:syncNow,pushSoon:pushSoon,
    onChange:onChange,errText:errText,lastSync:function(){return +_get.call(ls,LAST_KEY)||0},
    _t:{mergeKey:mergeKey,mergeAll:mergeAll,isSynced:isSynced}};
  // クイズが終わるたびに、ランキングと同じタイミングでクラウドにも送る
  try{if(window.FB&&FB.syncSoon){var o=FB.syncSoon;FB.syncSoon=function(){o();pushSoon()}}}catch(e){}
  start();
})();
