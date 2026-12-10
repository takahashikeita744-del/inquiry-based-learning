// ===== 英文法の問題データ(選択式・入力式で共通) =====
// ここに問題を貼り付ければ、4択ページと入力ページの両方に反映されます。
// 1行に1問。「問題/選択肢1/選択肢2/選択肢3/選択肢4/解説」の順に書きます。
//   ・正解は【選択肢1】です。4択では並びが毎回ランダムに入れ替わります。
//   ・入力式では、問題の ( ) に入る英語(=選択肢1)を入力します。
//   ・区切りは「/」のほか、タブ(Excelなどから貼り付け)や「|」も使えます。
//   ・【サンプル】の行は動作確認用です。自分の問題を入れたら消してください。
// 初級=1 / 中級=2 / 上級=3
const GRAMMAR_RAW={
1:`
【サンプル】She ( ) to school every day./goes/go/going/gone/主語が三人称単数(she)で、毎日の習慣を表しているので、動詞に s や es が付いた goes になります。
【サンプル】If it ( ) tomorrow, we will stay at home./rains/will rain/rained/is raining/時や条件を表す副詞節(if など)の中では、未来のことでも現在形を使います。ここでは will は使えません。
【サンプル】This book is ( ) than that one./more interesting/most interesting/interesting/the more interesting/than があるので比較級です。interesting のような長い形容詞は、前に more を付けて比較級にします。
【サンプル】I have lived in Tokyo ( ) 2015./since/for/from/during/起点となる時(2015年)を表すときは since を使います。期間の長さ(for ten years など)を表すときは for です。
【サンプル】The window ( ) by Tom yesterday./was broken/broke/is broken/has broken/「割られた」という受け身で、yesterday があるので過去です。「was + 過去分詞」の was broken になります。
`,
2:`
【サンプル】The man ( ) lives next door is a doctor./who/whom/whose/which/先行詞が人(the man)で、後ろに動詞 lives が続くので、主格の関係代名詞 who を使います。
【サンプル】I wish I ( ) a bird./were/am/was being/will be/現在の事実と反対の願望は「I wish + 仮定法過去」で表し、be 動詞は主語に関わらず were を使います。
【サンプル】I am used to ( ) up early./getting/get/got/be getting/「be used to ~ing」は「~することに慣れている」。この to は前置詞なので、後ろは動名詞(~ing)です。
【サンプル】I remember ( ) her at the party last year./meeting/to meet/meet/met/「remember ~ing」は「~したことを覚えている」(過去のこと)。「remember to ~」は「忘れずに~する」(これからのこと)です。
【サンプル】Not only you but also he ( ) responsible./is/are/be/being/not only A but also B は B に動詞を合わせます。B が he(三人称単数)なので is になります。
`,
3:`
【サンプル】( ) I known the truth, I would have told you./Had/If/Have/Did/仮定法過去完了の if を省略すると倒置が起こり、「Had + 主語 + 過去分詞」の語順になります(If I had known = Had I known)。
【サンプル】( ) the weather been better, we would have gone out./Had/If/Were/Should/if を省いた倒置の形です。if the weather had been better の if を省き、had を文頭に出した「Had the weather been better」になります。
【サンプル】He suggested that she ( ) a doctor./see/sees/saw/should seeing/suggest など提案・要求を表す動詞の後の that 節では、動詞は原形(または should + 原形)を使います。主語が she でも s は付きません。
【サンプル】It is high time you ( ) to bed./went/go/will go/have gone/「It is high time + 主語 + 過去形」は「もう~してもいい(する)時間だ」という意味で、仮定法過去の形を使います。
【サンプル】( ) poor as he was, he never asked for help./Though/Because/Unless/Since/「形容詞 + as + 主語 + be 動詞」は譲歩(~だけれども)を表す倒置の形で、as は though と同じ意味になります。
`
};
