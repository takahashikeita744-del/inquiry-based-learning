// 英文法 初級 の問題。1行に1問、「問題/選択肢1(正解)/選択肢2/選択肢3/選択肢4/解説」の順。
// 入力式のページでは、( ) に入る英語として選択肢1がそのまま正解になります。
// 【サンプル】の行は動作確認用です。自分の問題を入れたら消してください。
const RAW=`
【サンプル】She ( ) to school every day./goes/go/going/gone/主語が三人称単数(she)で、毎日の習慣を表しているので、動詞に s や es が付いた goes になります。
【サンプル】If it ( ) tomorrow, we will stay at home./rains/will rain/rained/is raining/時や条件を表す副詞節(if など)の中では、未来のことでも現在形を使います。ここでは will は使えません。
【サンプル】This book is ( ) than that one./more interesting/most interesting/interesting/the more interesting/than があるので比較級です。interesting のような長い形容詞は、前に more を付けて比較級にします。
【サンプル】I have lived in Tokyo ( ) 2015./since/for/from/during/起点となる時(2015年)を表すときは since を使います。期間の長さ(for ten years など)を表すときは for です。
【サンプル】The window ( ) by Tom yesterday./was broken/broke/is broken/has broken/「割られた」という受け身で、yesterday があるので過去です。「was + 過去分詞」の was broken になります。
`;
