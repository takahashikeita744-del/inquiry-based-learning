// 英文法 中級 の問題。1行に1問、「問題/選択肢1(正解)/選択肢2/選択肢3/選択肢4/解説」の順。
// 入力式のページでは、( ) に入る英語として選択肢1がそのまま正解になります。
// 【サンプル】の行は動作確認用です。自分の問題を入れたら消してください。
const RAW=`
【サンプル】The man ( ) lives next door is a doctor./who/whom/whose/which/先行詞が人(the man)で、後ろに動詞 lives が続くので、主格の関係代名詞 who を使います。
【サンプル】I wish I ( ) a bird./were/am/was being/will be/現在の事実と反対の願望は「I wish + 仮定法過去」で表し、be 動詞は主語に関わらず were を使います。
【サンプル】I am used to ( ) up early./getting/get/got/be getting/「be used to ~ing」は「~することに慣れている」。この to は前置詞なので、後ろは動名詞(~ing)です。
【サンプル】I remember ( ) her at the party last year./meeting/to meet/meet/met/「remember ~ing」は「~したことを覚えている」(過去のこと)。「remember to ~」は「忘れずに~する」(これからのこと)です。
【サンプル】Not only you but also he ( ) responsible./is/are/be/being/not only A but also B は B に動詞を合わせます。B が he(三人称単数)なので is になります。
`;
