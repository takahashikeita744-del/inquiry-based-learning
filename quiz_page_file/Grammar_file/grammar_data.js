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
I (　　　) him for three years before I moved to Tokyo./had known/know/have known/knew/過去のある時点より前から続いていた状態を表すため過去完了形を使う。
If I (　　　) more time, I could help you with your homework./had/have/had had/will have/現在の事実に反する仮定を表す仮定法過去。If節では過去形を使う。
He is too young (　　　) such a difficult problem./to solve/solve/solving/solved/too ... to doで「あまりに〜なので…できない」という意味になる。
I remember (　　　) the door before I left home./locking/lock/to lock/locked/remember doingは「〜したことを覚えている」という意味。
The girl (　　　) under the tree is my sister./sitting/sat/is sitting/sits/現在分詞の後置修飾。sitting under the treeがgirlを修飾する。
This is the house (　　　) I was born./where/which/what/who/whereは場所を表す関係副詞で、後ろには完全な文が続く。
This book is much (　　　) than I expected./more interesting/interesting/most interesting/the most interesting/interestingの比較級はmore interesting。muchは比較級を強調する。
The meeting (　　　) because of the heavy snow./was canceled/canceled/has canceled/has been canceling/会議は中止される側なので受動態を使う。過去の出来事なのでwas canceled。
(　　　) he was tired, he continued working./Although/Despite/Because of/In spite/Althoughは接続詞なので後ろに主語と動詞を伴う文が続く。
I couldn't help (　　　) when I heard the funny story./laughing/laugh/to laugh/laughed/cannot help doingで「〜せずにはいられない」という意味。
By the time we arrived at the station, the train (　　　)./had left/leaves/has left/was leaving/駅に到着した時点より前に電車が出発しているため過去完了形を使う。
You (　　　) have told me the truth. I wouldn't have been angry./should/must/can/may/should have＋過去分詞で「〜すべきだったのに」という意味。
He seems (　　　) the answer to the question./to know/know/knowing/known/seem to doで「〜するように思われる」という意味。
She is looking forward to (　　　) you again./seeing/see/have seen/be seen/look forward toのtoは前置詞なので後ろには動名詞が続く。
(　　　) tired, he went to bed early./Feeling/Feel/Felt/To feel/Feeling tiredは分詞構文で理由を表す。
I have a friend (　　　) father is a famous doctor./whose/who/whom/which/whoseは所有格の関係代名詞で、後ろに名詞が続く。
No other student in my class is (　　　) than Ken./taller/tall/as tall/the tallest/No other ... 比較級 thanで「〜より…なものはほかにない」という意味。
This novel is said (　　　) by a famous writer./to have been written/to write/to have written/to be written/過去に書かれたという受動・完了の意味を表すためto have been writtenを使う。
I will not go out (　　　) it stops raining./unless/if/because/although/unlessは「〜しない限り」という意味。
It was yesterday (　　　) I met her at the library./that/which/when/where/It is ... thatの強調構文でyesterdayを強調している。
I (　　　) English for five years by the time I graduate from high school./will have studied/will study/have studied/had studied/by the time以下が未来の時点なので未来完了形を使う。
If I had taken your advice, I (　　　) such a mistake./would not have made/would not make/will not make/did not make/仮定法過去完了。過去の事実に反する仮定を表す。
He was the first person (　　　) the news./to hear/hear/hearing/heard/the first person to doで「最初に〜する人」という意味。
I regret (　　　) you that your application was rejected./to tell/tell/telling/told/regret to doは「残念ながら〜する」という意味。
The book (　　　) on the desk belongs to my brother./lying/lain/laying/lied/lieは「横たわる」という意味の自動詞。現在分詞lyingがbookを修飾する。
This is the reason (　　　) I decided to study abroad./why/which/where/what/reasonを先行詞とする関係副詞whyを使う。
The more you practice, (　　　) you will become./the better/the good/better/the best/The＋比較級 ..., the＋比較級 ...で「〜すればするほど…」という意味。
My father made me (　　　) my room before going out./clean/to clean/cleaning/cleaned/make＋目的語＋動詞の原形で「人に〜させる」という意味。
(　　　) the heavy rain, the game was not canceled./Despite/Although/Because/Even/Despiteは前置詞なので後ろには名詞が続く。
Never (　　　) such a beautiful sunset./have I seen/I have seen/I saw/did I have seen/Neverが文頭に来る否定語の倒置。助動詞haveを主語の前に置く。
I wish I (　　　) how to speak French./knew/know/have known/will know/I wish＋仮定法過去で現在の事実と異なる願望を表す。
You (　　　) be tired after such a long journey./must/should have/cannot/would/mustは強い推量で「〜に違いない」という意味。
She studied hard so as (　　　) the examination./to pass/pass/passing/passed/so as to doで「〜するために」という目的を表す。
He narrowly escaped (　　　) by the falling tree./being killed/kill/to kill/to be killed/escape doingで「〜を免れる」。動名詞の受動態being killedを使う。
(　　　) from the top of the mountain, the city looks beautiful./Seen/Seeing/Having seen/To see/過去分詞による分詞構文で受動の意味を表す。
I don't know the reason (　　　) he refused the offer./why/which/where/what/reasonを先行詞とする関係副詞whyを使う。
This problem is twice as difficult (　　　) that one./as/than/from/to/twice as＋原級＋asで「〜の2倍…」という意味。
My mother had me (　　　) the dishes after dinner./wash/to wash/washing/washed/have＋目的語＋動詞の原形で「人に〜してもらう」という意味。
It is no use (　　　) about something you cannot change./worrying/worry/to worry/worried/It is no use doingで「〜しても無駄だ」という意味。
It was not until midnight (　　　) he finished his homework./that/which/when/where/It was not until ... that ...で「〜して初めて…した」という意味。
I (　　　) this book twice, so I know what happens at the end./have read/read/had read/am reading/過去から現在までの経験を表すため現在完了形を使う。
When I got home, my mother (　　　) dinner./was cooking/cooks/has cooked/will cook/過去のある時点で進行中だった動作を表すため過去進行形を使う。
She (　　　) in this city since she was born./has lived/lives/lived/had lived/sinceは起点を表し、現在までの継続なので現在完了形を使う。
I will call you as soon as I (　　　) at the airport./arrive/will arrive/arrived/am arriving/時や条件を表す副詞節では未来のことでも現在形を使う。
He said that he (　　　) the movie before./had seen/sees/has seen/will see/過去の発言より前に映画を見ていたため過去完了形を使う。
You (　　　) smoke here. It is prohibited./must not/don't have to/should/may/must notは「〜してはいけない」という禁止を表す。
You (　　　) bring your own lunch. The school provides meals./don't have to/mustn't/shouldn't have/cannot/don't have toは「〜する必要はない」という不必要を表す。
He (　　　) be at home now. The lights are on./must/should have/cannot/would/状況からの強い推量を表すmustで「〜に違いない」という意味。
You should (　　　) earlier if you want to catch the first train./leave/to leave/leaving/left/助動詞shouldの後ろには動詞の原形が続く。
She (　　　) have forgotten about our meeting. She hasn't arrived yet./must/should/can/ought/must have＋過去分詞で過去の出来事に対する強い推量を表す。
If I were you, I (　　　) accept the offer./would/will/had/can/If I were youは仮定法過去の定型表現で、主節にはwould＋動詞の原形を使う。
If it (　　　) for your help, I could not have finished the work./had not been/were not/is not/has not been/過去の事実に反する仮定。if it had not been forで「〜がなかったら」。
I wish I (　　　) more confident when speaking English./were/am/have been/will be/現在の事実と異なる願望を表すI wish＋仮定法過去を使う。
Without your advice, I (　　　) the wrong decision./would have made/make/made/will make/Withoutはif節の代わりに使われることがあり、過去の仮定なのでwould have＋過去分詞を使う。
It is time you (　　　) to bed./went/go/have gone/will go/It is time＋主語＋過去形で「もう〜してもよい時間だ」という意味。
He decided (　　　) abroad after graduating from university./to study/study/studying/studied/decideは目的語にto不定詞を取る動詞。
I stopped (　　　) some water on my way home./to buy/buy/buying/bought/stop to doは「〜するために立ち止まる」という意味。
I stopped (　　　) coffee because it made me nervous./drinking/drink/to drink/drank/stop doingは「〜することをやめる」という意味。
This question is difficult for me (　　　)./to answer/answer/answering/answered/形容詞＋for＋人＋to不定詞で「人にとって〜するのが…だ」という意味。
He was kind enough (　　　) me with my homework./to help/help/helping/helped/形容詞＋enough＋to不定詞で「〜するほど十分に…だ」という意味。
She avoided (　　　) about her past./talking/talk/to talk/talked/avoidは目的語に動名詞を取る動詞。
I am used to (　　　) up early every morning./getting/get/got/have got/be used to doingは「〜することに慣れている」という意味。
He used to (　　　) soccer when he was a child./play/plays/playing/played/used to doは「以前はよく〜した」という過去の習慣を表す。
There is no point in (　　　) with him about this issue./arguing/argue/to argue/argued/There is no point in doingで「〜しても意味がない」という意味。
I remember (　　　) this song when I was young./hearing/hear/to hear/heard/remember doingは「〜したことを覚えている」という意味。
The man (　　　) near the entrance is my uncle./standing/stood/stands/is standing/現在分詞standingがmanを修飾し「入口の近くに立っている男性」となる。
The window (　　　) by the children has not been repaired yet./broken/breaking/broke/was broken/過去分詞brokenがwindowを修飾し、受動の意味を表す。
(　　　) the instructions carefully, he started the experiment./Having read/Reading/Read/To reading/主節より前に完了した動作を表す完了形の分詞構文。
The movie was so (　　　) that I watched it twice./interesting/interested/interest/interestingly/物事が人に興味を与える場合はinterestingを使う。
I was deeply (　　　) by his speech./amazed/amazing/amaze/amazes/人が感情を抱く場合は過去分詞の形容詞amazedを使う。
This is the student (　　　) won the speech contest./who/whom/whose/which/先行詞が人で関係詞が主格の働きをするためwhoを使う。
The woman (　　　) I spoke yesterday was very kind./to whom/which/whose/where/speak to 人の関係を表すため前置詞to＋whomを使う。
I visited the museum (　　　) my grandfather used to work./where/which/who/what/場所を表す先行詞museumに対して関係副詞whereを使う。
Anyone (　　　) wants to join the club is welcome./who/which/whose/whom/先行詞がAnyoneなので関係代名詞whoを使う。
This is (　　　) I wanted to tell you./what/that/which/where/whatは先行詞を含む関係代名詞で「私が伝えたかったこと」という意味。
I will never forget the day (　　　) we first met./when/which/why/what/dayが時を表すため関係副詞whenを使う。
He is one of the most talented musicians (　　　) I have ever met./whom/who/which/whose/先行詞が人で関係詞がmetの目的語になるためwhomを使う。
The population of this city is larger than (　　　) of that city./that/one/it/those/前に出た単数名詞populationの繰り返しを避けるためthatを使う。
She is not as tall (　　　) her older sister./as/than/so/from/not as＋原級＋asで「〜ほど…ではない」という意味。
The weather today is far (　　　) than yesterday./better/good/best/well/goodの比較級はbetter。farは比較級を強調する。
He is the (　　　) of the two brothers./taller/tall/tallest/most tall/2人を比較するときはthe＋比較級を使う。
Nothing is (　　　) important than health./more/much/most/as/Nothing is more ... thanで「〜ほど…なものはない」という意味。
The sooner we start, (　　　) we will finish./the earlier/early/earlier/the earliest/The＋比較級 ..., the＋比較級 ...の構文を使う。
This bridge (　　　) in 1990./was built/built/has built/is building/橋は建設される側なので受動態を使い、過去の出来事なのでwas built。
English (　　　) in many countries around the world./is spoken/speaks/spoke/has speaking/英語は話される側なので受動態を使う。
The problem must (　　　) immediately./be solved/solve/solving/have solved/助動詞＋受動態は助動詞＋be＋過去分詞の形になる。
This building is believed (　　　) more than 100 years ago./to have been built/to build/to be building/to have building/過去に建てられたという意味なので完了不定詞の受動態を使う。
He was made (　　　) the room again./to clean/clean/cleaning/cleaned/makeの受動態ではto不定詞を使いbe made to doとなる。
My parents let me (　　　) the car./drive/to drive/driving/driven/使役動詞let＋目的語＋動詞の原形を使う。
She had her hair (　　　) yesterday./cut/cutting/to cut/cuts/have＋目的語＋過去分詞で「〜をしてもらう」という意味。
I found it difficult (　　　) the question./to answer/answer/answering/answered/find it＋形容詞＋to不定詞で形式目的語の構文を作る。
The teacher suggested that we (　　　) harder./study/studied/studies/studying/suggest that＋主語＋動詞の原形で提案を表す。
I would rather you (　　　) here tomorrow./came/come/will come/coming/would rather＋主語＋過去形で「むしろ〜してほしい」という願望を表す。
Not only (　　　) the exam, but he also got the highest score./did he pass/he passed/he did pass/passed he/Not onlyが文頭に来ると倒置が起こり、助動詞didを主語の前に置く。
Little (　　　) that he would become a famous scientist./did he know/he knew/he did know/knew he/Littleが文頭に来る否定語の倒置でdid＋主語＋動詞の原形となる。
So tired (　　　) that he fell asleep immediately./was he/he was/did he/he did/So＋形容詞が文頭に来る倒置表現でbe動詞を主語の前に置く。
I have never seen such a beautiful painting (　　　)./before/ago/yet/still/現在完了形とともにbeforeを使い「これまでに」という経験を表す。
He is responsible (　　　) managing the project./for/to/of/with/be responsible forで「〜に責任がある」という意味。
She insisted (　　　) paying for dinner./on/at/to/with/insist on doingで「〜することを主張する」という意味。
I am looking forward to (　　　) from you soon./hearing/hear/heard/have heard/look forward toのtoは前置詞なので後ろには動名詞が続く。
By the time we arrived at the station, the train ( ) already left./had/had not/has/was/過去のある時点より前に起きたことなので過去完了形。
I have never heard such an interesting story ( )./before/ago/once/yet/beforeは「これまでに」という意味で現在完了とよく使われる。
She looks as if she ( ) a famous actress./were/is/has been/will be/as ifの後で事実と異なる状況を表す場合は仮定法過去を使う。
It is important that every student ( ) the instructions carefully./read/reads/reading/has read/重要・必要などを表す形容詞の後のthat節では仮定法現在を使う。
I would rather you ( ) me before making such a decision./consulted/consult/will consult/have consulted/would rather＋主語＋過去形で「〜してほしい」という現在・未来の願望を表す。
The book ( ) on the desk belongs to my sister./lying/lain/lay/lies/「机の上に置かれている本」という意味で、現在分詞lyingがbookを修飾する。
The man ( ) car was stolen called the police./whose/who/whom/which/所有格の関係代名詞whoseを使う。
This is the village ( ) I spent my childhood./where/which/what/who/場所を表す先行詞villageを受け、後ろに完全な文が続くためwhere。
There is no one ( ) does not make mistakes./who/whom/which/whose/人を先行詞とする主格の関係代名詞who。
I don't know ( ) he will accept the offer or not./whether/that/what/which/whether A or notで「Aかどうか」という意味。
Not until I got home ( ) that I had lost my wallet./did I realize/I realized/I had realized/had I realize/Not untilが文頭に来ると主節は倒置し、did＋主語＋動詞の原形となる。
Rarely ( ) such a beautiful sunset./have I seen/I have seen/I saw/did I saw/Rarelyが文頭に来ると倒置が起こり、助動詞が主語の前に置かれる。
The more carefully you listen, ( ) you will understand./the better/better/best/the best/The＋比較級, the＋比較級で「〜すればするほど…」。
This problem is much ( ) than I expected./more difficult/difficult/most difficult/the more difficult/比較級を強めるmuchを使い、more difficultとする。
He is by far ( ) player on the team./the best/good/better/best/by farは最上級を強調する表現で、最上級には通常theを付ける。
I found it difficult ( ) what he was saying./to understand/understand/understanding/understood/find it＋形容詞＋to doで「〜することが…だとわかる」。
My parents made me ( ) my room before going out./clean/to clean/cleaning/cleaned/make＋目的語＋動詞の原形で「人に〜させる」。
I was made ( ) my room before going out./to clean/clean/cleaning/cleaned/makeの受動態では、後ろの動詞はto不定詞になる。
She had her hair ( ) yesterday./cut/to cut/cutting/cuts/have＋目的語＋過去分詞で「〜をしてもらう」。
I regret ( ) you that the meeting has been canceled./to inform/inform/informing/informed/regret to doは「残念ながら〜する」。regret doingは「〜したことを後悔する」。
He stopped ( ) a phone call on his way home./to make/make/making/made/stop to doは「〜するために立ち止まる」。stop doingは「〜するのをやめる」。
I remember ( ) him at the party last year./meeting/meet/to meet/met/過去の経験を覚えている場合はremember doingを使う。
She tried ( ) the heavy box, but it was too difficult./to lift/lift/lifting/lifted/try to doは「〜しようと努力する」。try doingは「試しに〜してみる」。
He seems ( ) the answer already./to know/know/knowing/knew/seem to doで「〜するように見える」。to不定詞を使う。
The house is believed ( ) more than 100 years ago./to have been built/build/to build/being built/「100年以上前に建てられたと信じられている」。完了形の受動態to have been builtを使う。
I wish I ( ) more time to prepare for the examination./had/have/will have/would have/現在の事実と異なる願望を表すwishの後は仮定法過去。
If I ( ) your advice, I would not have made such a mistake./had followed/followed/follow/would follow/過去の事実と異なる仮定なのでif節は過去完了形。
If it had not been for your help, I ( ) the project./could not have finished/cannot finish/could not finish/will not finish/If it had not been for〜は「もし〜がなかったら」。主節はcould have＋過去分詞。
Without his support, I ( ) able to complete the task./would not be/will not be/would not have been/am not/Withoutは仮定法の条件を表し、現在の状況を仮定する場合はwould＋動詞の原形。
He talks as if he ( ) everything about the subject./knew/knows/has known/will know/as ifの後で現在の事実と異なることを表すため仮定法過去。
I wish you ( ) making so much noise./would stop/stop/stopped/have stopped/wish＋主語＋wouldで、相手の行動に対する不満や変化への願望を表す。
It is high time we ( ) home./went/go/will go/have gone/It is high time＋主語＋過去形で「もう〜してよい頃だ」。
He speaks English as fluently as if he ( ) in America for years./had lived/lived/has lived/would live/過去からの経験を仮定しているため、as ifの後に過去完了形を使う。
If you ( ) need any help, please let me know./should/would/had/will/shouldを使った条件節は「万一〜なら」という意味で、後ろには動詞の原形が続く。
( ) I known about the problem, I would have helped you./Had/If/Were/Should/Ifを省略した仮定法過去完了の倒置。Had I knownはIf I had knownと同じ意味。
The teacher insisted that he ( ) the truth./tell/tells/told/has told/insistの後のthat節で要求・主張を表す場合、動詞は原形になる。
She suggested ( ) a short break before continuing./taking/take/to take/took/suggestは動名詞を目的語に取ることができる。
He denied ( ) the window./breaking/break/to break/broken/denyの後には動名詞を使い、「〜したことを否定する」となる。
I am looking forward to ( ) you again./seeing/see/be seen/have seen/look forward toのtoは前置詞なので、後ろには動名詞が続く。
She is used to ( ) up early in the morning./getting/get/got/have got/be used to doingで「〜することに慣れている」。
He used to ( ) soccer every weekend when he was young./play/playing/played/be played/used to doは「以前はよく〜した」という過去の習慣。
I cannot help ( ) when I watch this comedy./laughing/laugh/to laugh/laughed/cannot help doingで「〜せずにはいられない」。
There is no point in ( ) about something that has already happened./worrying/worry/to worry/worried/There is no point in doingで「〜しても無意味だ」。
He had difficulty ( ) the instructions./understanding/understand/to understand/understood/have difficulty doingで「〜するのに苦労する」。
I am tired of ( ) the same thing every day./doing/do/to do/done/be tired of doingで「〜することに飽きている」。
The girl ( ) next to my brother is my cousin./sitting/sits/sat/is sitting/現在分詞sittingがgirlを修飾し、「兄の隣に座っている少女」となる。
The language ( ) in this country is English./spoken/speaking/speaks/is spoken/「この国で話されている言語」なので過去分詞spokenがlanguageを修飾する。
( ) by the news, she could not say anything./Surprised/Surprising/Surprise/To surprise/驚かされた側なので過去分詞Surprisedを使う。
( ) the weather was fine, we decided to go hiking./Because/Despite/Although/In spite of/後ろに完全な文が続き、理由を表すためBecause。
( ) his illness, he continued working./Despite/Although/Because/Since/Despiteは前置詞なので、後ろに名詞句his illnessが続く。
The book was so interesting that I could not put it ( )./down/on/off/out/put downは「本などを置く」という意味。ここでは読み続けたくなるほど面白かったという文脈。
The meeting was ( ) because of the heavy snow./called off/called on/called up/called for/call offは「予定などを中止する」という意味。
I ran ( ) an old friend while shopping yesterday./into/out of/away from/over/run intoは「偶然出会う」という意味。
You should take ( ) the information before making a decision./into account/account for/care of/advantage of/take〜into accountで「〜を考慮に入れる」。
His explanation is quite different ( ) mine./from/than/to be/with/be different fromで「〜と異なる」。
She is responsible ( ) organizing the event./for/to/of/with/be responsible forで「〜に責任がある」。
This medicine is effective ( ) treating the disease./in/on/at/for/be effective in doingで「〜するのに効果的である」。
He is capable ( ) solving the problem by himself./of/to/for/with/be capable of doingで「〜する能力がある」。
I am not familiar ( ) this particular expression./with/to/for/about/be familiar withで「〜をよく知っている」。
The success of the project depends ( ) how well we cooperate./on/at/in/for/depend onで「〜に依存する」。ここではhow節を目的語に取る。
The number of students in this school ( ) increasing every year./is/are/have/were/The number of〜は「〜の数」で単数扱い。
A number of students ( ) absent today./are/is/was/has/A number of〜は「多くの〜」で複数扱い。
Neither my brother nor my parents ( ) at home now./are/is/was/has/neither A nor Bでは、動詞は通常Bに近い主語に一致する。
Each of the students ( ) given a different assignment./was/were/have been/are/Each of〜は単数扱いなのでwasを使う。
Not only the students but also the teacher ( ) surprised./was/were/are/have/not only A but also Bでは、動詞はBに一致する。teacherは単数。
Either of these answers ( ) acceptable./is/are/were/have/Either of〜は「どちらか一方」で単数扱い。
Ten years ( ) a long time to wait for an answer./is/are/have/were/期間や金額などをひとまとまりとして考える場合、単数扱いになる。
The police ( ) investigating the accident./are/is/was/has/policeは複数扱いの名詞なのでareを使う。
Mathematics ( ) my favorite subject./is/are/have/were/学問名のMathematicsは単数扱い。
The news ( ) quite surprising to everyone./was/were/are/have/newsは形が複数に見えても単数扱い。
The teacher, along with the students, ( ) going to the museum./is/are/were/have/主語はthe teacher。along with以下は主語の数に影響しない。
More than one student ( ) made the same mistake./has/have/are/were/More than one＋単数名詞は単数扱いになる。
Every boy and every girl ( ) required to attend the meeting./is/are/were/have/every A and every Bは単数扱い。
The quality of these products ( ) improved considerably./has/have/are/were/主語の中心はqualityで単数なのでhasを使う。
Neither of the two plans ( ) suitable for our purpose./is/are/were/have/Neither of〜は基本的に単数扱い。
I have two brothers, both of ( ) live abroad./whom/who/which/whose/both of whomで「その2人とも」という意味。人を表す目的格whomを使う。
He has three daughters, one of ( ) is a doctor./whom/who/which/whose/one of whomで「そのうちの1人」。前置詞ofの後なのでwhom。
This is the reason ( ) I decided to leave the company./why/which/where/what/先行詞reasonを受け、理由を表す関係副詞whyを使う。
I will never forget the day ( ) we first met./when/which/what/who/先行詞dayを受け、時を表す関係副詞whenを使う。
This is the way ( ) he solved the difficult problem./in which/how/what/where/the wayの後ではhowを使わない。この文ではin whichが使える。
What surprised me most was ( ) he knew my name./that/what/which/whether/What surprised me mostが主語で、後ろのthat節が補語になる。
I don't understand ( ) you mean by that expression./what/that/which/whether/what you meanで「あなたが言いたいこと」という意味の名詞節を作る。
The fact ( ) he passed the examination surprised everyone./that/what/which/whether/同格のthatで、factの具体的な内容を説明する。
It was not until yesterday ( ) I heard the news./that/when/which/what/It is not until〜that...の強調構文で「〜になって初めて…」。
It was John ( ) broke the window./who/whom/which/whose/強調構文It was John that/who...で、強調されるJohnは人なのでwhoが使える。
All ( ) you have to do is follow the instructions./that/what/which/whom/先行詞allを修飾する関係代名詞that。all that〜で「〜するすべてのこと」。
The problem is too complicated for me ( ) alone./to solve/solve/solving/solved/too＋形容詞＋for＋人＋to doで「人が〜するには…すぎる」。
This book is easy ( ) for beginners./to understand/understand/understanding/understood/形容詞easyはto不定詞とともに使い、「理解するのが簡単だ」と表す。
He was the first person ( ) the accident./to report/report/reporting/reported/the first＋名詞＋to doで「最初に〜する人」。
She has a lot of work ( ) before tomorrow./to do/do/doing/done/名詞workをto不定詞が修飾し、「明日までにするべき仕事」となる。
The question is whether we can finish the work ( ) the deadline./within/between/among/during/withinは「期限・期間内に」という意味。
You must finish the report ( ) Friday at the latest./by/until/during/while/byは「遅くとも〜までに」。期限を表す。
I have been studying English ( ) I entered high school./since/for/during/while/sinceは過去のある時点を表し、現在完了とよく使われる。
We waited for him ( ) two hours, but he never came./for/since/during/while/forは「〜の間」という期間を表す。
He is old enough ( ) a car./to drive/drive/driving/drove/形容詞＋enough＋to doで「〜するのに十分…だ」。
She was kind enough ( ) me with my homework./to help/help/helping/that help/形容詞＋enough＋to不定詞で「〜するほど十分に…だ」。
The problem was so difficult that nobody could solve it./so/such/too/enough/so＋形容詞＋that節で「とても…なので〜」。
He is not so much a teacher ( ) a researcher./as/than/but/and/not so much A as Bで「AというよりむしろB」。
I would appreciate it if you ( ) me with this task./helped/help/will help/have helped/would appreciate it if〜の形では、丁寧な依頼を表すためif節に過去形を使う。
No sooner had I entered the room ( ) the phone rang./than/when/then/while/No sooner had＋主語＋過去分詞＋than...で「〜するとすぐに…」。倒置が起こる。
I (　　　) my homework when my friend called me./was doing/did/have done/had done/友人から電話があった過去の時点で宿題をしている途中だったため、過去進行形を使う。
She (　　　) to the same school for six years./has been going/went/is going/goes/過去から現在まで続いている動作を表すため現在完了進行形を使う。
I (　　　) him since we graduated from high school./haven't seen/didn't see/wasn't seeing/don't see/sinceがあるため、過去から現在まで会っていないことを表す現在完了形を使う。
When I arrived, the movie (　　　)./had already started/already starts/has already started/was already start/到着した時点より前に映画が始まっていたため過去完了形を使う。
This time tomorrow, I (　　　) on a train to Osaka./will be traveling/travel/traveled/have traveled/未来の特定の時点で進行中の動作を表すため未来進行形を使う。
By next March, she (　　　) from university./will have graduated/will graduate/has graduated/had graduated/by next Marchという未来の時点までに完了することを表す未来完了形を使う。
I (　　　) this movie before, so I know the ending./have seen/saw/had seen/was seeing/現在までの経験を表すため現在完了形を使う。
He (　　　) in London when he was a child./lived/has lived/had lived/lives/when he was a childという過去の時期を表すため過去形を使う。
I will wait here until he (　　　)./comes/will come/came/has come/untilが作る時を表す副詞節では未来のことでも現在形を使う。
She said that she (　　　) busy the following day./would be/will be/is/has been/過去の発言から見た未来なのでwillの過去形wouldを使う。
You (　　　) finish this today. It is not necessary./don't have to/mustn't/shouldn't/can't/don't have toは「〜する必要はない」という意味。
You (　　　) have taken an umbrella. It rained heavily./should/shouldn't/mustn't/can't/should have＋過去分詞で「〜すべきだったのに」という過去への後悔を表す。
He (　　　) be the new teacher. I am not sure./may/must/should/cannot/mayは「〜かもしれない」という可能性を表す。
You (　　　) be serious! That story cannot be true./can't/must/should/would/can'tはここでは「〜のはずがない」という強い否定の推量。
She (　　　) speak three languages when she was ten./could/can/may/will/couldは過去の能力を表す。
You had better (　　　) a doctor./see/to see/seeing/saw/had betterの後ろには動詞の原形が続く。
He must (　　　) home by now./have arrived/arrive/arriving/has arrived/must have＋過去分詞で過去の出来事について強く推量する。
You need not (　　　) all the questions./answer/to answer/answering/answered/need notの後ろには動詞の原形が続く。
I would rather (　　　) at home tonight./stay/to stay/staying/stayed/would ratherの後ろには動詞の原形が続く。
She (　　　) be able to join us tomorrow./will/is/has/was/未来の能力や可能性はwill be able toで表す。
If I (　　　) rich, I would travel around the world./were/am/had been/will be/現在の事実に反する仮定なので仮定法過去を使う。
If she had studied harder, she (　　　) the exam./would have passed/will pass/would pass/passed/過去の事実に反する仮定なので主節はwould have＋過去分詞。
I wish I (　　　) taller./were/am/have been/will be/現在の事実と異なる願望を表すためwishの後ろに仮定法過去を使う。
If I had enough money, I (　　　) a new computer./would buy/will buy/would have bought/bought/現在の状況を仮定する仮定法過去なのでwould＋動詞の原形を使う。
Without water, no living thing (　　　)./could survive/could have survived/will survive/survived/現在の一般的な仮定を表すためcould＋動詞の原形を使う。
If I (　　　) you, I would apologize to her./were/am/had been/will be/If I were youは「もし私があなたなら」という仮定法の定型表現。
I wish it (　　　) raining now./would stop/stops/stopped/has stopped/今降っている雨がやむことを願う表現なのでwish＋wouldを使う。
If he were here, he (　　　) what to do./would know/will know/would have known/knew/現在の仮定なので主節はwould＋動詞の原形。
It is time you (　　　) your room./cleaned/clean/will clean/have cleaned/It is time＋主語＋過去形で「もう〜してもよい時間だ」と表す。
I wish I (　　　) the truth yesterday./had known/knew/know/would know/yesterdayの過去の事実と異なる願望なので過去完了形を使う。
I want (　　　) a doctor in the future./to become/become/becoming/became/wantは目的語にto不定詞を取る。
My parents allowed me (　　　) out late./to stay/stay/staying/stayed/allow＋目的語＋to不定詞で「人が〜するのを許す」。
She promised (　　　) me after school./to help/help/helping/helped/promiseは目的語にto不定詞を取る。
He finished (　　　) the report before lunch./writing/to write/write/wrote/finishは目的語に動名詞を取る。
I decided (　　　) a new language./to learn/learning/learn/learned/decideは目的語にto不定詞を取る。
Would you mind (　　　) the window?/opening/open/to open/opened/mindの後ろには動名詞が続く。
He avoided (　　　) eye contact with me./making/to make/make/made/avoidは目的語に動名詞を取る。
I forgot (　　　) the door, so I went back home./to lock/locking/lock/locked/これからすることを忘れた場合はforget to doを使う。
I will never forget (　　　) my favorite singer./meeting/to meet/meet/met/過去の経験を忘れないという意味なのでforget doingを使う。
She seems (　　　) very happy today./to be/be/being/been/seemの後ろにはto不定詞が続く。
I have a lot of things (　　　) today./to do/do/doing/done/to不定詞がthingsを修飾し「今日するべきこと」という意味になる。
He was the only person (　　　) the answer./to know/knowing/known/know/the only person to doで「唯一〜する人」という意味。
I am glad (　　　) you again./to see/see/seeing/saw/感情を表す形容詞の後ろにto不定詞を置き、感情の原因を表す。
This box is too heavy for me (　　　)./to carry/carry/carrying/carried/too＋形容詞＋for＋人＋to doで「人が〜するには…すぎる」。
He studied hard in order (　　　) the exam./to pass/pass/passing/passed/in order to doで目的「〜するために」を表す。
She went to the library (　　　) some books./to borrow/borrow/borrowing/borrowed/目的を表すto不定詞を使う。
I am happy (　　　) that you passed the test./to hear/hear/hearing/heard/感情を表す形容詞happyの理由をto不定詞で表す。
He is too busy (　　　) us today./to meet/meet/meeting/met/too busy to meetで「忙しすぎて会えない」という意味。
The teacher made the students (　　　) the classroom./clean/to clean/cleaning/cleaned/make＋目的語＋動詞の原形で「人に〜させる」。
My mother let me (　　　) her computer./use/to use/using/used/let＋目的語＋動詞の原形で「人に〜させる」。
I had my brother (　　　) my bike./repair/to repair/repairing/repaired/have＋人＋動詞の原形で「人に〜してもらう」。
I got my hair (　　　) yesterday./cut/to cut/cutting/cuts/get＋物＋過去分詞で「〜をしてもらう」。
The teacher told us (　　　) quiet./to be/be/being/been/tell＋人＋to不定詞で「人に〜するように言う」。
My father asked me (　　　) the door./to close/close/closing/closed/ask＋人＋to不定詞で「人に〜するよう頼む」。
I saw him (　　　) the street./cross/crossed/to cross/crossing/動作の最初から最後までを見たことを表す知覚動詞の構文では動詞の原形を使う。
I heard someone (　　　) my name./calling/call/called/to call/進行中の動作を聞いたことを表すため現在分詞callingを使う。
The story made me (　　　)./cry/to cry/crying/cried/make＋目的語＋動詞の原形で「人を〜させる」。
I had my wallet (　　　) on the train./stolen/steal/stealing/to steal/have＋目的語＋過去分詞で被害や経験を表すことができる。
The boy (　　　) over there is my cousin./standing/stands/stood/is standing/現在分詞standingがboyを後ろから修飾する。
The letter (　　　) in English was difficult to read./written/writing/wrote/write/過去分詞writtenがletterを修飾し「英語で書かれた手紙」となる。
The woman (　　　) the piano is my aunt./playing/played/plays/is played/現在分詞playingがwomanを修飾する。
The broken window needs (　　　)./repairing/repair/to repair/repaired/need doingは「〜される必要がある」という意味で、動名詞が受動の意味を表す。
(　　　) by the noise, I woke up./Surprised/Surprising/Surprise/To surprise/驚かされた側なので過去分詞Surprisedを使う。
(　　　) the station, I called my mother./Arriving at/Arrived at/To arriving at/Arrive at/Arriving atで「駅に到着して」という分詞構文を作る。
(　　　) the work, she went home./Having finished/Finishing having/Finished having/To finishing/主節より前に完了した動作を表すためHaving＋過去分詞を使う。
The man (　　　) by the police was innocent./arrested/arresting/arrests/to arrest/過去分詞arrestedがmanを修飾し、受動の意味を表す。
I found the book (　　　) on the floor./lying/lain/lay/lies/lieの現在分詞lyingがbookの状態を説明する。
The students (　　　) in the classroom were very quiet./studying/studied/study/to study/現在分詞studyingがstudentsを修飾する。
The girl looked (　　　) when she heard the news./surprised/surprising/surprise/surprisingly/人が驚いた感情を表すためsurprisedを使う。
The news was very (　　　)./surprising/surprised/surprise/surprisingly/人を驚かせるものを説明するためsurprisingを使う。
This is the boy (　　　) helped me yesterday./who/whom/whose/which/先行詞が人で、関係詞が主語の働きをするためwhoを使う。
The man (　　　) I met yesterday is a teacher./whom/who's/whose/which/関係詞がmetの目的語になるため目的格whomを使う。
I know a girl (　　　) mother is a singer./whose/who/whom/which/所有関係を表すため所有格の関係代名詞whoseを使う。
This is the book (　　　) I bought yesterday./which/where/when/who/先行詞が物で、関係詞がboughtの目的語になるためwhichを使う。
The house (　　　) roof is red belongs to my uncle./whose/which/who/where/物の所有関係を表すwhoseを使う。
Do you remember the day (　　　) we first met?/when/which/where/what/dayは時を表すため関係副詞whenを使う。
This is the town (　　　) my father was born./where/which/what/who/townは場所を表し、後ろに完全な文が続くためwhereを使う。
I don't know the reason (　　　) she left early./why/which/where/what/reasonを先行詞とする関係副詞whyを使う。
This is the way (　　　) she solved the problem./in which/which way/what/where/the wayの後ろではhowを使わず、in whichで方法を表せる。
(　　　) he said surprised everyone./What/That/Which/Who/What he saidで「彼が言ったこと」という名詞節を作る。
I don't know (　　　) she will come or not./whether/that/what/which/whether A or notで「Aかどうか」を表す。
The fact (　　　) he was late made me angry./that/what/which/who/factの内容を説明する同格のthatを使う。
She has two sons, both of (　　　) are doctors./whom/who/which/whose/人を表す前置詞ofの目的語なのでwhomを使う。
He bought three books, one of (　　　) was very expensive./which/whom/who/whose/物を表す前置詞ofの目的語なのでwhichを使う。
Anyone (　　　) wants to participate can join us./who/which/whom/whose/先行詞Anyoneを受ける主格の関係代名詞whoを使う。
There is nothing (　　　) I can do for you./that/who/where/whose/先行詞nothingを修飾する関係代名詞thatを使う。
This is the best movie (　　　) I have ever seen./that/what/where/who/最上級を含む先行詞を修飾する関係代名詞にはthatがよく使われる。
The more you read, (　　　) your vocabulary becomes./the richer/richer/richest/the richest/The＋比較級, the＋比較級で「〜すればするほど…」を表す。
My bag is twice as heavy (　　　) yours./as/than/like/from/twice as＋原級＋asで「〜の2倍…」を表す。
This question is much easier (　　　) the last one./than/as/to/from/easierの後ろに比較対象を表すthanを使う。
She is the tallest (　　　) the three sisters./of/in/than/among/of the threeで「3人の中で」という範囲を表す。
No other city in Japan is as large (　　　) Tokyo./as/than/like/from/as＋原級＋asで同等比較を表す。
He is getting (　　　) and more confident./more/much/most/very/比較級をandで繰り返すmore and moreで「ますます〜」を表す。
The older he gets, (　　　) he becomes./the wiser/wiser/wisest/the wisest/The＋比較級, the＋比較級で「年を取れば取るほど賢くなる」を表す。
This is by far the (　　　) restaurant in town./best/better/good/well/by farは最上級を強調するため、最上級bestを使う。
The weather today is not as warm (　　　) yesterday./as/than/so/from/not as＋原級＋asで「昨日ほど暖かくない」を表す。
He is no (　　　) a child./longer/long/longest/length/no longerで「もはや〜ない」を表す。
The harder you work, (　　　) results you will get./the better/better/the best/good/The＋比較級, the＋比較級の構文を使う。
This room is three times as large (　　　) mine./as/than/like/from/倍数表現は「倍数＋as＋原級＋as」の形を使う。
She is less experienced (　　　) her colleague./than/as/like/from/lessの比較対象を示すためthanを使う。
The population of Osaka is larger than (　　　) of this town./that/it/one/those/前に出たpopulationの繰り返しを避けるためthatを使う。
I prefer tea (　　　) coffee./to/than/for/with/prefer A to Bで「BよりAを好む」という意味。
I would rather walk (　　　) take a taxi./than/to/that/as/would rather A than Bで「BするよりAしたい」を表す。
He (　　　) in this company since 2020./has worked/worked/is working/had worked/sinceで過去の起点を示し、現在までの継続を表すため現在完了形を使う。
I (　　　) my keys. Have you seen them?/have lost/lost/had lost/am losing/鍵をなくした結果、現在も見つかっていないため現在完了形を使う。
When she was young, she (　　　) in the sea every summer./swam/has swum/swims/had swum/過去の習慣を表すため過去形を使う。
I was watching TV when the phone (　　　)./rang/was ringing/has rung/had rung/過去進行形の動作中に起きた出来事なので、電話が鳴った動作は過去形にする。
He (　　　) for two hours before the bus finally came./had been waiting/has waited/is waiting/waits/バスが来る前から2時間待ち続けていたため過去完了進行形を使う。
By the time you arrive, I (　　　) dinner./will have finished/finish/have finished/had finished/相手が到着する未来の時点までに夕食を終えているため未来完了形を使う。
This is the first time I (　　　) abroad./have traveled/traveled/had traveled/am traveling/This is the first timeの後ろでは現在完了形を使う。
She told me that she (　　　) the book the day before./had bought/buys/has bought/will buy/過去の発言より前に本を買っていたため過去完了形を使う。
I (　　　) him at the station yesterday./saw/have seen/had seen/see/yesterdayという過去の時点があるため過去形を使う。
It (　　　) for three days, and the roads are flooded./has been raining/rained/had rained/rains/過去から現在まで雨が降り続いているため現在完了進行形を使う。
You (　　　) park here. This is a no-parking area./must not/don't have to/may/ought to/must notは「〜してはいけない」という禁止を表す。
He (　　　) have forgotten the appointment. He is usually very careful./may/mustn't/shouldn't/can't/may have＋過去分詞で「〜したのかもしれない」という過去の可能性を表す。
You (　　　) have seen him yesterday. He was in another country./cannot/must/should/would/cannot have＋過去分詞で過去の出来事に対する強い否定の推量を表す。
You (　　　) to finish the work today if you are too busy./don't need/need not/must not/should not/don't need to doで「〜する必要はない」を表す。
He (　　　) swim when he was only five./could/can/must/should/couldは過去の能力を表す。
You had better (　　　) careful when crossing the road./be/to be/being/been/had betterの後ろには動詞の原形が続く。
I would rather you (　　　) me the truth./told/tell/will tell/have told/would rather＋主語＋過去形で「〜してほしい」という願望を表す。
She cannot (　　　) the answer without help./find/to find/finding/found/cannotの後ろには動詞の原形が続く。
He must (　　　) very tired after working all day./be/being/been/is/must＋動詞の原形で現在の強い推量を表す。
You should (　　　) your teacher for advice./ask/to ask/asking/asked/shouldの後ろには動詞の原形が続く。
If I (　　　) more carefully, I would not make so many mistakes./studied/study/had studied/will study/現在の習慣や状況に関する仮定なので仮定法過去を使う。
If she had left earlier, she (　　　) the train./would have caught/would catch/will catch/caught/過去の事実に反する仮定なのでwould have＋過去分詞を使う。
I wish I (　　　) so much work to do today./didn't have/don't have/hadn't had/won't have/現在の状況に対する願望なのでwishの後ろに仮定法過去を使う。
If I were rich, I (　　　) a house by the sea./would buy/will buy/would have bought/bought/現在の仮定なのでwould＋動詞の原形を使う。
Without your help, I (　　　) the task yesterday./could not have completed/cannot complete/could not complete/will not complete/yesterdayの過去の仮定なのでcould not have＋過去分詞を使う。
If it (　　　) tomorrow, we will cancel the picnic./rains/will rain/rained/would rain/条件を表すif節では未来のことでも現在形を使う。
I wish I (　　　) how to play the guitar./knew/know/have known/will know/現在の事実と異なる願望を表すため仮定法過去を使う。
If he had taken a taxi, he (　　　) here by now./would be/will be/would have been/is/過去の条件と現在の結果を組み合わせた混合仮定法。主節ではwould＋動詞の原形を使う。
It is time we (　　　) the meeting./started/start/will start/have started/It is time＋主語＋過去形で「もう〜する時間だ」を表す。
I would have called you if I (　　　) your number./had known/knew/know/would know/過去の事実に反する仮定のif節では過去完了形を使う。
He promised (　　　) me with my project./to help/help/helping/helped/promiseは目的語にto不定詞を取る。
I enjoy (　　　) books in my free time./reading/to read/read/readed/enjoyは目的語に動名詞を取る。
She refused (　　　) the invitation./to accept/accept/accepting/accepted/refuseは目的語にto不定詞を取る。
He admitted (　　　) the mistake./making/to make/make/made/admitは目的語に動名詞を取る。
I am interested in (　　　) foreign languages./learning/learn/to learn/learned/inは前置詞なので後ろに動名詞を置く。
She is looking forward to (　　　) her grandparents./visiting/visit/to visit/visited/look forward toのtoは前置詞なので動名詞が続く。
He stopped (　　　) because he was tired./working/to work/work/worked/stop doingは「〜することをやめる」という意味。
Remember (　　　) the lights before you leave./to turn off/turning off/turn off/turned off/これからすることを忘れないようにする場合はremember to doを使う。
I regret (　　　) so rudely to her./speaking/to speak/speak/spoken/regret doingは「〜したことを後悔する」という意味。
She tried (　　　) the door, but it was locked./to open/opening/open/opened/try to doは「〜しようと試みる」という意味。
He is used to (　　　) in a large city./living/live/lived/to live/be used to doingで「〜することに慣れている」という意味。
I used to (　　　) tennis every Sunday./play/playing/played/to play/used to doで過去の習慣を表す。
There is no use (　　　) about the past./crying/cry/to cry/cried/There is no use doingで「〜しても無駄だ」という意味。
She suggested (　　　) the museum on Sunday./visiting/to visit/visit/visited/suggestは目的語に動名詞を取る。
He denied (　　　) the money./taking/to take/take/taken/denyは目的語に動名詞を取る。
I don't mind (　　　) for a few minutes./waiting/to wait/wait/waited/mindは目的語に動名詞を取る。
My teacher encouraged me (　　　) harder./to study/study/studying/studied/encourage＋人＋to不定詞で「人に〜するよう励ます」。
She invited me (　　　) dinner with her family./to have/have/having/had/invite＋人＋to不定詞で「人を〜するよう招待する」。
He warned us (　　　) near the river./not to swim/not swim/to not swimming/not swimming/warn＋人＋not to doで「人に〜しないよう警告する」。
I saw a man (　　　) the street./cross/crossed/to cross/is crossed/知覚動詞see＋目的語＋動詞の原形で動作全体を見たことを表す。
The students were made (　　　) the classroom./to clean/clean/cleaning/cleaned/makeの受動態では後ろの動詞にtoを付ける。
She had her bicycle (　　　) at the shop./repaired/repair/repairing/to repair/have＋物＋過去分詞で「〜を修理してもらう」という意味。
I got my brother (　　　) the computer./to fix/fix/fixing/fixed/get＋人＋to不定詞で「人に〜してもらう」。
The teacher let us (　　　) early./leave/to leave/leaving/left/let＋目的語＋動詞の原形を使う。
I heard my name (　　　) from behind./called/calling/call/to call/自分の名前が呼ばれるのを聞いたため過去分詞calledを使う。
The woman (　　　) near the window is my English teacher./standing/stands/stood/is standing/現在分詞standingがwomanを修飾する。
The picture (　　　) by my sister is beautiful./painted/painting/paints/to paint/過去分詞paintedがpictureを修飾し「姉によって描かれた」という意味。
(　　　) the door, he entered the room./Opening/Opened/To opening/Open/Opening the doorで「ドアを開けて」という意味の分詞構文を作る。
(　　　) in a small town, he knows everyone there./Born/Bearing/To bear/Bore/過去分詞Bornを使った分詞構文で「小さな町で生まれたので」という意味。
The man (　　　) a blue jacket is my father./wearing/worn/wears/is worn/現在分詞wearingがmanを修飾する。
The dishes (　　　) on the table are ready to eat./placed/placing/place/places/過去分詞placedがdishesを修飾し「置かれた皿」という意味。
I found the children (　　　) in the park./playing/played/play/to play/find＋目的語＋現在分詞で「〜が…しているのを見つける」。
The story was so (　　　) that I could not stop reading./exciting/excited/excite/excitement/物事が人をわくわくさせる場合はexcitingを使う。
I was very (　　　) to hear the good news./excited/exciting/excite/excitement/人がわくわくした感情を表すためexcitedを使う。
The students (　　　) by the teacher were very happy./praised/praising/praise/to praise/過去分詞praisedがstudentsを修飾し「先生に褒められた生徒」という意味。
This is the restaurant (　　　) we had dinner last night./where/which/when/who/場所を表す先行詞restaurantに対して関係副詞whereを使う。
The woman (　　　) lives next door is a nurse./who/whom/whose/which/人を先行詞とする主格の関係代名詞whoを使う。
The man (　　　) car was damaged called the police./whose/who/whom/which/所有格の関係代名詞whoseを使う。
The movie (　　　) we watched yesterday was exciting./which/where/when/who/物を先行詞とし、watchedの目的語になる関係代名詞whichを使う。
I remember the place (　　　) we first met./where/which/what/who/場所を表す先行詞placeに対して関係副詞whereを使う。
Do you know the reason (　　　) he was absent?/why/which/where/what/reasonを先行詞とする関係副詞whyを使う。
I have a friend (　　　) speaks four languages./who/whom/whose/which/人を先行詞とする主格の関係代名詞whoを使う。
The house (　　　) we visited was very old./which/where/when/who/visitedの目的語になる物を表す関係代名詞whichを使う。
This is the school (　　　) my mother teaches./where/which/what/who/場所を表す先行詞schoolに対して関係副詞whereを使う。
(　　　) you need is a little patience./What/That/Which/Who/What you needで「あなたに必要なもの」という名詞節を作る。
I don't know (　　　) he is angry or not./whether/that/what/which/whether A or notで「Aかどうか」を表す。
The book, (　　　) I bought yesterday, is very interesting./which/that/what/who/非制限用法の関係代名詞ではthatを使わず、whichを使う。
My uncle, (　　　) lives in Canada, is coming to Japan./who/whom/whose/which/人を先行詞とする非制限用法の主格関係代名詞whoを使う。
She has two sisters, both of (　　　) are teachers./whom/who/which/whose/人を表す前置詞ofの目的語なのでwhomを使う。
The house in (　　　) he lives is very old./which/where/that/what/前置詞の後ろでは関係代名詞whichを使う。
I have no idea (　　　) she got the information./how/what/which/who/howで「どのようにして」という方法を表す名詞節を作る。
The reason (　　　) he gave was not convincing./which/why/where/when/関係詞がgaveの目的語になるため関係代名詞whichを使う。
This is the most interesting book (　　　) I have ever read./that/what/where/who/最上級を含む先行詞を修飾する関係代名詞にはthatがよく使われる。
He is taller (　　　) his brother./than/as/like/from/比較級tallerの後ろに比較対象を表すthanを使う。
This bag is not as expensive (　　　) that one./as/than/so/from/not as＋原級＋asで「〜ほど高価ではない」を表す。
She is the (　　　) of the two./younger/youngest/young/more young/2つのものを比較する場合はthe＋比較級を使う。
The more you practice, (　　　) you become./the better/better/the best/good/The＋比較級, the＋比較級で「練習すればするほど上達する」を表す。
He runs faster than (　　　) in his class./any other student/any student/anyone other students/all student/同じ集団の中で比較するときはany other＋単数名詞を使う。
No other animal is as large (　　　) the blue whale./as/than/so/like/as＋原級＋asで「〜と同じくらい…」を表す。
This is one of the (　　　) books I have ever read./best/better/good/well/one of theの後ろには最上級＋複数名詞を置く。
My new computer is twice as fast (　　　) my old one./as/than/like/from/倍数表現はtwice as＋原級＋asの形を使う。
The weather is becoming (　　　) and colder./colder/colder and cold/coldest/more cold/比較級＋and＋比較級で「ますます〜」を表す。
He is not so much a singer (　　　) an actor./as/than/but/and/not so much A as Bで「AというよりむしろB」を表す。
This problem is too difficult for me (　　　)./to solve/solve/solving/solved/too＋形容詞＋for＋人＋to doで「人が〜するには難しすぎる」を表す。
The box is light enough for a child (　　　)./to carry/carry/carrying/carried/enough＋to不定詞で「〜するのに十分…だ」を表す。
He is the tallest boy (　　　) our class./in/of/than/among/in our classで「クラスの中で」という範囲を表す。
Nothing is more important (　　　) your health./than/as/like/from/Nothing is more ... thanで「〜ほど…なものはない」を表す。
I prefer walking (　　　) taking the bus./to/than/over/with/prefer A to Bで「BよりAを好む」を表す。
The train was delayed (　　　) the heavy snow./because of/although/despite/because/because ofの後ろには名詞句が続き、理由を表す。
(　　　) he was ill, he went to school./Although/Despite/Because of/In spite/Althoughは接続詞なので後ろに主語と動詞が続く。
(　　　) the rain, the game continued./Despite/Although/Because/Even though/Despiteは前置詞なので後ろに名詞が続く。
You can borrow my dictionary (　　　) you return it tomorrow./as long as/unless/although/because/as long asで「〜する限り」という条件を表す。
I will not go out (　　　) it stops raining./unless/if/because/although/unlessで「雨がやまない限り外出しない」を表す。
Please call me (　　　) you arrive at the station./when/while/until/during/whenは「〜するとき」という時を表す接続詞。
I stayed at home (　　　) my mother was cooking./while/during/for/since/whileは後ろに主語と動詞を伴う文が続き「〜している間」を表す。
He was absent (　　　) he was sick./because/despite/although/in spite of/becauseは理由を表す接続詞で、後ろに文が続く。
She is good (　　　) playing the piano./at/in/on/for/be good at doingで「〜するのが得意だ」を表す。
I am interested (　　　) learning about history./in/at/for/with/be interested in doingで「〜に興味がある」を表す。
He is afraid (　　　) making mistakes./of/at/with/to/be afraid of doingで「〜することを恐れている」を表す。
This book belongs (　　　) my brother./to/for/with/at/belong toで「〜の所有物である」という意味。
She apologized (　　　) being late./for/to/with/at/apologize for doingで「〜したことを謝る」という意味。
He is different (　　　) his older brother./from/than/to/with/be different fromで「〜と異なる」を表す。
I agree (　　　) your opinion./with/to/for/at/agree with＋人や意見で「〜に賛成する」を表す。
She succeeded (　　　) passing the entrance examination./in/at/on/for/succeed in doingで「〜することに成功する」を表す。
He is famous (　　　) his novels./for/as/to/with/be famous forで「〜で有名だ」を表す。
I am looking (　　　) my keys. Have you seen them?/for/after/at/into/look forで「〜を探す」という意味。
Please take care (　　　) my dog while I am away./of/for/with/at/take care ofで「〜の世話をする」という意味。
`,
2:`
Not until the train had left ( ) that I had left my bag on it./did I realize/I realized/I had realized/realized I/Not untilは文頭に置くと主節が倒置し、did＋主語＋動詞の原形となる。
Rarely ( ) such a beautiful sunset./have I seen/I have seen/I saw/had I saw/Rarelyなどの否定的な副詞が文頭に来ると、主節は倒置する。
Little ( ) how serious the problem was./did he know/he knew/does he knew/he has known/Littleが文頭に置かれると倒置が起こり、did he knowとなる。
Only after the meeting ( ) the truth./did she understand/she understood/she did understood/understood she/Only＋副詞句が文頭に来ると主節が倒置する。
Under no circumstances ( ) this door be left unlocked./should/must to/could to/ought/Under no circumstancesは「いかなる状況でも〜ない」という否定表現で、倒置を伴う。
Not only ( ) the proposal, but he also offered a better alternative./did he reject/he rejected/he did rejected/rejected he/Not onlyが文頭に来ると倒置し、did he rejectとなる。
So difficult ( ) that few students could solve it./was the question/the question was/did the question be/the question did/So＋形容詞が文頭に来ると、主語と動詞が倒置する。
Such ( ) that everyone wanted to hear her again./was her speech/her speech was/her speech did/her speech had/補語のsuchが文頭に来ると、be動詞と主語が倒置する。
Had I known about the traffic, I ( ) earlier./would have left/will leave/would leave/had left/仮定法過去完了のif節ではifを省略してHad＋主語＋過去分詞の倒置形にできる。
Were it not for your advice, I ( ) the wrong decision./would make/will make/would have made/made/Were it not forはIf it were not forと同じで、現在の事実に反する仮定を表す。
Should you need any assistance, please ( ) me./contact/contacts/contacting/to contact/Should youはIf you shouldの倒置形で、条件を表す。
No sooner had he arrived ( ) it began to rain./than/when/that/while/No sooner A than Bで「AするとすぐにB」。No soonerの後は倒置する。
Hardly had I sat down ( ) the phone rang./when/than/that/while/Hardly A when Bで「AするとすぐにB」。No soonerとは組み合わせが異なる。
Scarcely had the game started ( ) it began to snow./when/than/that/while/Scarcely A when Bで「AするとすぐにB」を表す。
Not until he apologized ( ) willing to forgive him./was I/I was/did I be/I did/Not untilが文頭にあるため、主節はwas Iの語順になる。
It was not until midnight ( ) the work was completed./that/when/which/what/It is not until A that Bで「Aになって初めてBする」。
It was his determination ( ) enabled him to succeed./that/which/what/who/強調構文It is A that Bでは、強調する語句をthatの前に置く。
What I need most ( ) a little more time./is/are/be/were/What節全体が主語になる場合、単数扱いする。
It is essential that every applicant ( ) the form carefully./read/reads/reading/to read/要求・必要を表す形容詞に続くthat節では、動詞の原形を用いることがある。
The teacher insisted that the report ( ) by Friday./be submitted/is submitted/was submitted/submitted/insistが要求の意味の場合、that節では動詞の原形を用いる。
He speaks as if he ( ) everything about the subject./knew/knows/has known/will know/as ifの後で現在の事実に反する内容を表す場合、仮定法過去を用いる。
She looked as though she ( ) the news before./had heard/hears/has heard/would hear/as thoughの後で過去の事実に反する内容を表す場合、仮定法過去完了を用いる。
I wish I ( ) more attention to the lecture yesterday./had paid/paid/would pay/have paid/yesterdayのような過去の事実に対する後悔はwish＋過去完了で表す。
If only he ( ) here now to help us./were/is/has been/had been/If only＋仮定法過去は、現在の事実に反する強い願望を表す。
It is high time we ( ) home./went/go/have gone/will go/It is high time＋主語＋過去形で「もう〜してよいころだ」を表す。
I would rather you ( ) the matter with anyone./did not discuss/do not discuss/not discuss/had not discussed/would rather＋主語＋過去形で、現在や未来についての希望を表す。
He would rather have stayed home than ( ) to the party./gone/go/going/to go/would rather A than Bでは、AとBの形をそろえる。ここではhave stayedに対応してhave goneのhaveが省略されている。
Without your help, I ( ) the project on time./could not have completed/could not complete/cannot complete/will not complete/Withoutは仮定法の条件を表し、過去の事実に反する場合はcould not have＋過去分詞となる。
But for his quick action, the accident ( ) much worse./might have been/might be/will be/was/But forは「〜がなければ」。過去の仮定にはmight have＋過去分詞を用いる。
If it ( ) for the rain, we could have played tennis./had not been/were not/has not been/would not be/過去の事実に反する仮定ではIf it had not been forを用いる。
If he had taken my advice, he ( ) in trouble now./would not be/would not have been/will not be/is not/過去の条件が現在の結果に影響する混合仮定法である。
If I were you, I ( ) the offer./would accept/will accept/would have accepted/accepted/現在の事実に反する仮定ではIf＋過去形、主節would＋原形を用いる。
If she ( ) harder, she would have passed the exam./had studied/studied/would study/has studied/過去の事実に反する条件はIf＋過去完了で表す。
He talks as if he ( ) the owner of the company./were/is/has been/had been/as ifの後で現在の事実に反する内容を表すため、仮定法過去を用いる。
I suggest that he ( ) a specialist./consult/consults/consulted/consulting/suggestが提案の意味の場合、that節では動詞の原形を用いる。
The doctor recommended that she ( ) a few days off./take/takes/took/taking/recommendが提案の意味の場合、that節では動詞の原形を用いる。
It is strange that he ( ) so early./should leave/leaves/left/leaving/感情・判断を表す形容詞に続くthat節ではshould＋動詞の原形が使われることがある。
I am surprised that he ( ) the offer./should have refused/should refuse/refuses/refusing/過去の行為への驚きを表すため、should have＋過去分詞を用いる。
The proposal requires that all members ( ) present./be/are/were/being/requireの後のthat節では、要求を表す動詞の原形を用いる。
He denied ( ) the confidential information./having leaked/to have leaked/to leak/having been leaked/denyの後には動名詞が続く。過去の行為を明確にする場合はhaving＋過去分詞を使う。
I regret ( ) you that your application has been rejected./to inform/informing/having informed/to have informed/regret to doは「残念ながら〜する」。regret doingは「〜したことを後悔する」。
She stopped ( ) to the stranger because she was in a hurry./talking/to talk/to talking/talked/stop doingは「〜するのをやめる」、stop to doは「〜するために立ち止まる」。
Remember ( ) the lights before you leave./to turn off/turning off/to turning off/turned off/remember to doは「忘れずに〜する」。remember doingは「〜したことを覚えている」。
I clearly remember ( ) him at the conference last year./meeting/to meet/to have met/meet/過去に実際に会った記憶を表すため、remember＋動名詞を用いる。
He tried ( ) the heavy box, but it was too heavy./to lift/lifting/to lifting/lift/try to doは「〜しようと努力する」。try doingは「試しに〜してみる」。
Why don't you try ( ) a different approach?/using/to use/use/used/try doingは「試しに〜してみる」という意味である。
The book is worth ( ) several times./reading/to read/read/to be read/be worth doingで「〜する価値がある」。能動形でも受動の意味を表す。
This problem is too complicated ( ) without assistance./to solve/solving/to be solved/solve/too〜to doは「〜すぎて…できない」。主語とsolveの目的語が同じなので能動形を用いる。
The room was spacious enough ( ) all the guests./to accommodate/accommodating/accommodated/accommodate enoughは形容詞の後に置き、enough to doの形で「〜するのに十分な」を表す。
He is the last person ( ) such a thing./to do/doing/done/to be done/the last person to doで「決して〜しそうにない人」を表す。
She was the first woman ( ) the award./to receive/receiving/received/to be received/the first＋名詞＋to doで「最初に〜する…」を表す。
I have no intention of ( ) the invitation./accepting/to accept/accept/accepted前置詞ofの後には動名詞を用いる。
There is no point in ( ) about what has already happened./worrying/to worry/worried/worry前置詞inの後には動名詞を用い、There is no point in doingで「〜しても無駄だ」。
He is accustomed to ( ) up early./getting/get/to get/got/be accustomed toのtoは前置詞なので、後ろには動名詞が続く。
I look forward to ( ) from you soon./hearing/hear/heard/have heard/look forward toのtoは前置詞なので、後ろには動名詞を用いる。
The man was seen ( ) the building at midnight./to enter/enter/entered/entering only知覚動詞の受動態では、原形不定詞がto不定詞に変わる。
I had my assistant ( ) the documents./check/to check/checked/checking/have＋人＋動詞の原形で「人に〜してもらう」。
She had her car ( ) yesterday./repaired/repair/to repair/repairing/have＋物＋過去分詞で「物を〜してもらう」。
He got his brother ( ) him with the move./to help/help/helped/helping/get＋人＋to不定詞で「人に〜してもらう」。
The teacher made the students ( ) the passage aloud./read/to read/reading/reads/make＋人＋動詞の原形で「人に〜させる」。
The students were made ( ) the passage aloud./to read/read/reading/reads/makeの受動態ではto不定詞を用いる。
I saw him ( ) the room and sit down./enter/entered/to enter/enters知覚動詞＋人＋原形不定詞で、動作全体を見たことを表す。
I saw him ( ) across the street when I looked out./running/run/ran/to run知覚動詞＋人＋現在分詞で、動作の進行中の一場面を見たことを表す。
She was heard ( ) a song in her room./singing/sing/sung/to singhearの受動態では、進行中の動作を表す場合もto不定詞を用いる。
The issue remains ( )./unresolved/unresolving/unresolve/to resolveremainは補語に形容詞や過去分詞をとり、「未解決のままである」を表す。
The new policy is expected ( ) the problem./to solve/solving/solve/solvedbe expected to doで「〜すると予想される」を表す。
He seems ( ) the truth./to know/knowing/know/knownseem to doで「〜するように思われる」を表す。
She seems ( ) the report already./to have finished/to finish/finishing/having finishedseemの時点より前に完了した行為はto have＋過去分詞で表す。
The building is said ( ) over a century ago./to have been built/to build/to be built/to have built「〜と言われている」はbe said to do。過去の受動行為はto have been＋過去分詞。
He is believed ( ) abroad at the moment./to be living/to have lived/to live/to have been lived現在進行中の内容はbe believed to be doingで表す。
The missing documents are believed ( ) by an employee./to have been stolen/to steal/to be stealing/to have stolen過去の受動行為はto have been＋過去分詞で表す。
The more you practice, ( ) you become./the more confident/more confident/the most confident/the confidence比較級＋比較級で「〜すればするほど、ますます…」を表す。
The harder he worked, ( ) he became./the more exhausted/more exhausted/the most exhausted/the exhaustionThe＋比較級, the＋比較級の構文である。
No other student in the class is ( ) than she is./more diligent/as diligent/most diligent/so diligent比較級＋thanを用いて「彼女より勤勉な生徒はいない」と表す。
This is by far ( ) book I have ever read./the most interesting/more interesting/most interesting/the more interesting最上級を強調するby farは、the most＋形容詞とともに用いられる。
He is no less capable ( ) his older brother./than/as/from/to/no less A than Bで「Bに劣らずAだ」を表す。
She is not so much a teacher ( ) a researcher./as/than/but/like/not so much A as Bで「AというよりむしろB」を表す。
The issue is more complicated than ( ) at first./it appears/it appearing/appears it/appearing itthanの後には比較対象となる節を置ける。ここではit appearsが適切。
He has twice ( ) books as I do./as many/as much/more/the most数えられる名詞の複数形にはas many asを用いる。
This room is three times ( ) that one./as large as/larger than as/as larger as/large than as倍数表現はthree times as＋形容詞＋asの形をとる。
The sooner we leave, ( ) we will arrive./the earlier/earlier/the earliest/early比較級を用いたThe sooner ..., the earlier ...の構文である。
There is nothing ( ) than honesty./more valuable/as valuable/most valuable/valuable asnothingなどを修飾する比較級ではmore valuable thanとなる。
She is one of ( ) researchers in the field./the most respected/more respected/the much respected/most respectingone of the＋最上級＋複数名詞の形を用いる。
This is the second largest city ( ) the country./in/of/among/at範囲を表す国や地域にはinを用いる。
He is senior ( ) me by three years./to/than/from/overseniorは比較の意味を持つが、thanではなくtoを用いる。
This model is superior ( ) the previous one./to/than/from/overbe superior toで「〜より優れている」を表す。
I prefer studying at home ( ) studying in a café./to/than/rather/asprefer A to Bで「BよりAを好む」。toは前置詞なので動名詞が続く。
Rather than ( ) the issue, he decided to face it directly./avoid/avoiding/to avoid/avoidedrather thanの後には、ここでは動詞の原形を置く。
He would prefer ( ) at home tonight./to stay/staying/stay/stayedwould prefer to doで「〜する方を好む」を表す。
She has no choice but ( ) the truth./to tell/telling/tell/toldhave no choice but to doで「〜する以外に選択肢がない」を表す。
All you have to do is ( ) the button./press/to press/pressing/pressedAll＋主語＋have to do isの後には動詞の原形を用いる。
The only thing we can do is ( ) for the result./wait/to wait/waiting/waitedbe動詞の補語となる不定詞では、isの後に原形を用いることができる。
The fact ( ) he refused the offer surprised everyone./that/which/what/whether同格のthatは直前の名詞factの内容を説明し、後ろに完全な文が続く。
The question ( ) we should accept the proposal remains unanswered./whether/that/which/whatwhetherは「〜かどうか」という名詞節を導く。
I have no idea ( ) he got the information./how/which/what/thathowは「どのように」という方法を表す名詞節を導く。
The reason ( ) he resigned is still unclear./why/which/that/whatreasonの内容を説明する関係副詞whyを用いる。
This is the place ( ) the two rivers meet./where/which/that/whatwhereの後ろには主語と動詞がそろった完全な文が続く。
The day ( ) we first met is still vivid in my memory./when/which/where/whatwhenは時を表す関係副詞で、後ろには完全な文が続く。
The way ( ) he solved the problem was impressive./in which/which/what/howthe wayとhowは原則として同時に用いない。the way in whichが適切。
This is the best solution ( ) we can think of./that/what/where/how先行詞に最上級が含まれる場合、関係代名詞thatがよく用いられる。
He is the only person ( ) can solve this problem./who/whom/whose/which先行詞が人で、関係詞節内の主語になるためwhoを用いる。
The woman ( ) I spoke yesterday is a famous scientist./to whom/whose/which/whatspeak toの目的語にあたるため、前置詞＋whomの形を用いる。
The company for ( ) she works is based in London./which/that/what/where前置詞の直後には関係代名詞thatを置けない。先行詞が物なのでwhichを用いる。
The man whose car was stolen reported the incident to the police./whose/which/whom/thatwhoseは所有を表す関係代名詞で、後ろに名詞が続く。
My brother, ( ) lives in Canada, is visiting us next week./who/that/which/whom非制限用法では関係代名詞thatを用いない。人を説明するためwhoを用いる。
The museum, ( ) was built in the nineteenth century, attracts many visitors./which/that/where/what非制限用法で物を説明するためwhichを用いる。
He has three sons, all of ( ) are doctors./whom/which/whose/thatall of whomは人を先行詞とする非制限用法の表現である。
She bought several books, some of ( ) were written in French./which/whom/whose/thatsome of whichで「そのうちのいくつかは」を表す。
The proposal, ( ) details have not yet been released, has attracted attention./whose/which/that/whatwhoseは物を先行詞として所有関係を表すこともできる。
I met a woman ( ) husband is a professional musician./whose/which/whom/thatwhose husbandで「その夫が〜である女性」を表す。
The house ( ) roof was damaged by the storm has been repaired./whose/which/that/whatwhoseは物の所有・部分関係にも用いられる。
What matters most is ( ) you do with the opportunities you are given./what/which/that/howwhat you doで「あなたがすること」を表す名詞節になる。
I don't understand ( ) he means by that remark./what/that/which/whosewhat he meansで「彼が意味していること」を表す。
You may choose ( ) option seems most appropriate./whichever/whatever/however/whoeverwhicheverは「どちらの〜でも」という選択を表す複合関係形容詞である。
( ) happens, we must remain calm./Whatever/However/Whichever/WheneverWhatever happensで「何が起ころうとも」を表す。
( ) carefully you plan, unexpected problems may arise./However/Whatever/Whichever/WheneverHowever＋副詞で「どれほど〜しても」を表す。
Whoever ( ) the position must be prepared to work hard./gets/get/getting/gotwhoeverが主語になる節では、単数の人を指す場合は三人称単数形を用いる。
You can invite whoever ( ) you want to the event./you invite/invites/you inviting/you invitedwhoever you wantは「あなたが招待したい人なら誰でも」という名詞節である。
The more information we gather, ( ) it becomes to make a decision./the easier/easier/the easiest/easiestthe＋比較級, the＋比較級の構文で、後半にもtheを付ける。
The less you know about the subject, ( ) you should be./the more cautious/more cautious/the most cautious/most cautiousthe less ..., the more ...で「知識が少ないほど、より慎重であるべきだ」となる。
He is not nearly ( ) his predecessor./as experienced as/more experienced as/so experienced than/experienced as much asnot nearly as ... asで「〜ほど…ではない」を表す。
This problem is far ( ) than I expected./more difficult/much difficult/most difficult/difficulty farは比較級を強調し、muchやevenと同様に用いられる。
She is every bit as talented ( ) her sister./as/than/to/fromevery bit as ... asで「まったく同じくらい〜」を表す。
The situation is getting ( ) worse./progressively/progressive/progression/progressively thanprogressivelyは比較級を修飾し、「ますます」を表す。
He is the last person I would expect ( ) such a mistake./to make/making/make/to makingexpect＋目的語＋to不定詞の形で「〜が…すると思う」を表す。
There is no denying ( ) climate change is a serious issue./that/what/which/whetherdenyの後にはthat節を置くことができる。
It goes without saying ( ) practice is essential for improvement./that/what/which/whetherIt goes without saying that ...で「〜は言うまでもない」。
It is likely ( ) the meeting will be postponed./that/what/which/whetherIt is likely that ...で「〜という可能性が高い」。
It occurred to me ( ) I had met him before./that/what/which/whetherIt occurred to me that ...で「〜ということに気づいた」。
The problem is ( ) there is not enough evidence./that/what/which/whether補語としてthat節を置き、問題の内容を説明している。
The question is ( ) we can finish the work by tomorrow./whether/that/what/whichbe動詞の補語としてwhether節を用い、「〜かどうか」を表す。
I am not sure ( ) he will agree with the plan./whether/that/what/whichbe sure whetherで「〜かどうか確信がない」を表す。
It makes no difference ( ) you agree or not./whether/that/what/whichwhether A or notで「Aかどうか」を表す。
I wonder ( ) she will be able to attend the conference./if/that/what/whichwonderの後で「〜かどうか」を表すifを用いる。
The teacher asked me ( ) I had completed the assignment./whether/that/what/whichaskの間接疑問ではwhetherを用いて「〜かどうか」を表せる。
I cannot remember ( ) I put my keys./where/which/that/whatwhereは場所を尋ねる間接疑問を導く。
Do you know ( ) the next train leaves?/when/that/which/whatwhenは時を尋ねる間接疑問を導く。
Could you tell me ( ) this word is pronounced?/how/what/which/thathowは方法や様子を尋ねる間接疑問を導く。
I have no idea ( ) to solve this problem./how/what/which/thathow to doで「どのように〜すべきか」を表す。
She could not decide ( ) to choose./which/what/how/thatwhich to chooseで「どれを選ぶべきか」を表す。
The manager explained ( ) the new system worked./how/what/which/thatexplainの目的語としてhow節を置き、仕組みを説明する。
He asked me ( ) I had seen the document./whether/that/what/whichaskの間接疑問ではwhetherを用いることができる。
I would appreciate it if you ( ) me the details./could send/can send/will send/sent丁寧な依頼を表すwould appreciate it if ...ではcouldを用いることが多い。
I would be grateful if you ( ) this matter as soon as possible./would consider/consider/considered/have considered丁寧な依頼を表す仮定法の表現でwould considerを用いる。
It is about time the government ( ) action./took/takes/will take/has takenIt is about time＋主語＋過去形で「政府が行動を起こすべき時だ」と表す。
If only I ( ) what to say at the interview yesterday./had known/knew/know/would know過去の出来事に対する後悔を表すため、If only＋過去完了を用いる。
He talks as though he ( ) the final decision./had made/makes/has made/will make現在の状況について、実際とは異なる過去の行為を仮定しているため仮定法過去完了を用いる。
Suppose you ( ) a million dollars, what would you do?/won/win/had won/will winSuppose＋過去形で現在や未来についての仮定を表す。
Supposing he ( ) tomorrow, what should we do?/does not come/will not come/did not come/had not comeSupposingの後に現在形を用いて、未来の条件を表すことができる。
Even if he ( ) harder, he would not have won./had trained/trained/would train/has trained過去の事実に反する仮定なので、Even if＋過去完了を用いる。
Whether you agree ( ) not, the decision has been made./or/and/but/norwhether A or notで「Aであろうとなかろうと」を表す。
He will not succeed ( ) he changes his attitude./unless/if/although/becauseunlessは「〜しない限り」という条件を表す。
You can borrow my car ( ) you drive carefully./as long as/as soon as/even though/in caseas long asは「〜する限り」という条件を表す。
Take an umbrella ( ) it rains later./in case/as if/even if/so thatin caseは「〜するといけないので」という備えを表す。
He spoke slowly ( ) everyone could understand him./so that/because/even though/as ifso that＋主語＋can/couldで目的を表す。
The road was closed ( ) the heavy snow./because of/although/despite/whereasbecause ofの後には名詞句が続く。
( ) being exhausted, she continued working./Despite/Although/Because/Evendespiteは前置詞なので、後ろに名詞や動名詞を置く。
( ) he was exhausted, he continued working./Although/Despite/Because of/Howeveralthoughは接続詞なので、後ろに主語と動詞を置く。
( ) the fact that he was inexperienced, he performed well./Despite/Although/However/Evendespite the fact thatで「〜という事実にもかかわらず」を表す。
He failed the exam, ( ) he had studied very hard./although/even though/despite/because/接続詞althoughの後には主語と動詞が続くが、ここでは主節の後に置かれている。
Much ( ) I respect him, I cannot agree with his opinion./as/though/although/despiteMuch as ...で「大いに〜ではあるが」という譲歩を表す。
Try ( ) he might, he could not solve the problem./as/though/although/despiteTry as he mightで「いくら努力しても」を表す倒置表現である。
( ) the weather may be, the event will take place./Whatever/However/Whichever/WheneverWhatever the weather may beで「どのような天候であっても」を表す。
No matter ( ) difficult it may seem, do not give up./how/what/which/thatNo matter how＋形容詞で「どれほど〜でも」を表す。
He acted as if nothing ( ) happened./had/have/has/wouldas ifの後で過去の出来事を事実と異なるものとして表すため、過去完了を用いる。
The result was different from ( ) we had expected./what/that/which/howwhat we had expectedで「私たちが予想していたこと」を表す。
The company is looking for someone ( ) can manage the project./who/whom/whose/which関係詞節内の主語になる人を先行詞とするためwhoを用いる。
The candidate ( ) we selected has extensive experience./whom/whose/who's/which関係詞節内でselectedの目的語になるためwhomを用いる。
The professor to ( ) I owe my success has retired./whom/who/which/that前置詞toの目的語となる人を表すためwhomを用いる。
The theory on ( ) the research is based has been challenged./which/that/what/where前置詞onの後にはwhichを用い、thatは使わない。
The village in ( ) he grew up is now a popular tourist destination./which/where/that/what前置詞inの後に関係代名詞whichを置く。whereを使うなら前置詞inは不要。
The reason for ( ) he was dismissed has not been disclosed./which/why/that/whatforの目的語となる関係代名詞whichを用いる。
The day on ( ) the contract was signed is important./which/when/that/what前置詞onの後には関係代名詞whichを用いる。
The house in which she lives ( ) recently renovated./was/has/being/have主語はthe houseで単数。受動態の過去形was renovatedとなる。
The person ( ) you are looking for is waiting outside./whom/whose/which/whatlook forの目的語になる人を表すためwhomを用いる。目的格は省略も可能。
The book ( ) I told you about is now available./which/what/where/who先行詞が物で、関係詞節内の前置詞aboutの目的語になるためwhichを用いる。
The report, ( ) was submitted yesterday, contains several errors./which/that/what/where非制限用法ではthatを使わず、物を説明するwhichを用いる。
My uncle, ( ) I have not seen for years, is coming to visit./whom/who/whose/which非制限用法で人を目的語として説明するためwhomを用いる。
She has two daughters, both of ( ) study medicine./whom/which/whose/thatboth of whomで「その二人とも」を表す。
The committee considered several plans, none of ( ) was acceptable./which/whom/whose/thatnone of whichで「そのうちどれも〜ない」を表す。
He has a number of books, many of ( ) are quite rare./which/whom/whose/thatmany of whichで「その多くは」を表す。
The author, ( ) latest novel became a bestseller, will give a lecture./whose/which/whom/thatwhose latest novelで所有関係を表す。
The city, the history of ( ) dates back thousands of years, attracts many tourists./which/whom/whose/thatthe history of whichで「その歴史が〜である都市」を表す。
The issue about ( ) we argued yesterday has finally been resolved./which/that/what/where前置詞aboutの目的語となる関係代名詞whichを用いる。
This is the very document ( ) I was looking for./that/what/which/wherethe veryが先行詞を強調する場合、関係代名詞thatがよく用いられる。
There is no one ( ) I can rely on./whom/whose/which/what人を先行詞とし、前置詞onの目的語となるためwhomを用いる。目的格は省略可能。
The reason ( ) she gave for her absence was not convincing./which/why/where/what関係詞節内でgaveの目的語が欠けているため、関係代名詞whichを用いる。
This is the place ( ) I told you about./which/where/when/whataboutの目的語が欠けているため関係代名詞whichを用いる。whereではaboutの目的語にならない。
The place ( ) I grew up has changed dramatically./where/which/what/thatwhereの後ろには完全な文が続き、場所を表す。
The way ( ) she dealt with the crisis impressed us./in which/which/what/howthe way in whichで「〜する方法」を表す。
I dislike the way ( ) he treats his employees./that/what/how/wherethe way thatで「〜するやり方」を表すことができる。
The reason why he left early ( ) not clear./is/are/be/were主語の中心はthe reasonで単数なのでisを用いる。
The number of applicants ( ) increased significantly./has/have/are/wereThe number of＋複数名詞は「〜の数」で単数扱いする。
A number of applicants ( ) already been interviewed./have/has/is/wasA number of＋複数名詞は「多くの〜」で複数扱いする。
Neither the teacher nor the students ( ) aware of the change./were/was/is/hasNeither A nor Bでは動詞は近い方の主語に一致する。studentsが複数なのでwere。
Either the students or the teacher ( ) responsible for the mistake./is/are/were/haveEither A or Bでは動詞は近い方の主語に一致する。teacherが単数なのでis。
Not only the students but also their teacher ( ) surprised./was/were/have/areNot only A but also Bでは動詞はBに一致する。teacherが単数なのでwas。
The quality of these products, rather than their prices, ( ) important./is/are/have/were主語の中心はqualityで単数。rather than以下は主語の数に影響しない。
Each of the participants ( ) given a certificate./was/were/have/areeach of＋複数名詞は単数扱いする。
Every boy and girl ( ) required to attend the meeting./is/are/were/haveevery A and Bは原則として単数扱いする。
More than one student ( ) complained about the schedule./has/have/are/weremore than one＋単数名詞は意味上複数でも文法上は単数扱いする。
Many a student ( ) made the same mistake./has/have/is/aremany a＋単数名詞は単数扱いする。
The audience ( ) divided in their opinions./were/was/has/is集団を構成する個々の人々を強調する場合、audienceを複数扱いすることがある。
The police ( ) investigating the incident./are/is/has/waspoliceは常に複数扱いする。
The news ( ) shocking to everyone./was/were/have/arenewsは形が複数に見えても単数扱いする。
Physics ( ) one of my favorite subjects./is/are/have/were学問名のphysicsは単数扱いする。
Ten kilometers ( ) a long distance to walk./is/are/have/were距離・時間・金額などが一つのまとまりを表す場合は単数扱いする。
Five years ( ) passed since we last met./has/have/is/was期間を一つのまとまりとして捉える場合は単数扱いする。
The committee ( ) reached its final decision./has/have/are/werecommitteeを一つの組織として捉える場合は単数扱いする。
A pair of scissors ( ) on the desk./is/are/have/werea pair of＋複数形名詞は単数扱いする。
These scissors ( ) very sharp./are/is/has/wasscissorsは常に複数形で扱う。
Neither of the explanations ( ) convincing./is/are/have/wereNeither of＋複数名詞は原則として単数扱いする。
All of the information ( ) available online./is/are/have/wereinformationは不可算名詞なので単数扱いする。
Some of the students ( ) absent yesterday./were/was/is/hassome of＋複数名詞では動詞を複数にする。
Some of the money ( ) missing./is/are/were/havemoneyは不可算名詞なので単数扱いする。
One of my friends ( ) working abroad now./is/are/have/were主語の中心はoneなので単数扱いする。
The only one of the students who ( ) passed the exam is my cousin./has/have/are/werewhoの先行詞はthe only oneで単数扱いする。
He is one of the students who ( ) selected for the program./were/was/is/haswhoの先行詞はstudentsなので複数形wereを用いる。
She is the only one of the students who ( ) selected for the program./was/were/are/havethe only oneが先行詞の中心となるため単数形wasを用いる。
The number of people who ( ) applied for the job is increasing./have/has/is/waswhoの先行詞はpeopleなので複数形haveを用いる。
Not until recently ( ) the importance of sleep./have scientists recognized/scientists have recognized/did scientists recognized/scientists recognizedNot untilが文頭に置かれると主節が倒置し、have scientists recognizedとなる。
Only when the evidence was presented ( ) the truth./did they realize/they realized/they did realized/realized theyOnly whenが文頭に来ると主節が倒置する。
Never before ( ) such a difficult challenge./have we faced/we have faced/did we faced/we facedNever beforeが文頭に置かれると現在完了の倒置が起こる。
On no account ( ) personal information to strangers./should you give/you should give/you give/you should givingOn no accountは否定的な表現で、文頭に置くと倒置する。
Not only did she apologize, ( ) she also offered to pay for the damage./but/and/or/soNot only A but also Bの構文で、後半はbut alsoとなる。
So rapidly ( ) that the old system became obsolete./did technology advance/technology advanced/technology did advanced/advanced technologySo＋副詞が文頭に来ると助動詞と主語が倒置する。
Such was his influence ( ) even his opponents respected him./that/which/what/whoSuch ... that ...で「非常に〜なので…」という結果を表す。
Little did I realize ( ) my decision would affect so many people./how/what/which/thathow my decision would affect ...で影響の程度を表す間接疑問になる。
Not a single word ( ) during the entire meeting./was spoken/spoke/has speaking/were spokenNot a single wordが主語で単数。受動態の過去形was spokenを用いる。
Under no circumstances ( ) the original documents be removed./should/might to/ought to/can toUnder no circumstancesの後は倒置し、should＋主語＋動詞の原形となる。
Were I in your position, I ( ) the opportunity./would accept/will accept/would have accepted/acceptedWere IはIf I wereの倒置形である。
Had he followed the instructions, he ( ) the error./would have avoided/would avoid/will avoid/avoidedHad he followedはIf he had followedの倒置形で、過去の仮定を表す。
Should any problems arise, please ( ) us immediately./contact/contacts/contacting/to contactShould＋主語＋動詞の原形でif節を表す倒置形である。
No sooner had the announcement been made ( ) the crowd began to cheer./than/when/that/whileNo sooner A than Bで「AするとすぐにB」。
Hardly had she finished speaking ( ) someone interrupted her./when/than/that/whileHardly A when Bで「AするとすぐにB」。
So impressive ( ) that the audience gave him a standing ovation./was his performance/his performance was/did his performance be/his performance didSo＋形容詞が文頭に来るとbe動詞と主語が倒置する。
Not until the final chapter ( ) the significance of the title./did I understand/I understood/I did understood/understood INot until＋副詞句が文頭にあるため、主節はdid I understandとなる。
It was not until he moved abroad ( ) he became fluent in English./that/when/which/whatIt was not until A that Bで「Aして初めてBした」。
It is the lack of communication ( ) causes most misunderstandings./that/which/what/who強調構文It is A that Bで、原因を強調している。
What makes this theory convincing ( ) the amount of evidence supporting it./is/are/be/wereWhat節全体が主語なので単数扱いする。
All ( ) is required is patience and persistence./that/what/which/whoAllを先行詞とする関係代名詞thatを用いる。
There is no denying the fact ( ) technology has changed our lives./that/what/which/whetherthe fact thatのthatは同格を表し、後ろに完全な文が続く。
The possibility ( ) the plan may fail should not be ignored./that/which/what/whetherpossibilityの内容を説明する同格のthatを用いる。
I am doubtful ( ) he will keep his promise./whether/that/what/whichdoubtfulの後で「〜かどうか」を表すwhether節を用いる。
It remains to be seen ( ) the new policy will be effective./whether/that/what/whichwhether節が「〜かどうか」という内容を表す。
I wonder ( ) on earth he got such an idea./how/what/which/thathow on earthで「いったいどうやって」を表す。
There is no telling ( ) the future will bring./what/that/which/whereThere is no telling what ...で「何が起こるか分からない」を表す。
The question of ( ) to invest the money is still being discussed./where/what/which/thatwhere to investで「どこに投資するか」を表す。
She was uncertain about ( ) to respond to the criticism./how/what/which/thathow to respondで「どのように対応するか」を表す。
I cannot decide ( ) of these two proposals is better./which/what/how/thatwhich of ...で「どちらの〜」を表す。
The manager asked us ( ) we could finish the project by Friday./whether/that/what/whichaskの間接疑問ではwhetherを用いて「〜できるかどうか」を表す。
The witness refused to say ( ) he had seen the suspect./whether/that/what/whichsayの目的語としてwhether節を置き、「目撃したかどうか」を表す。
It is doubtful ( ) the information is accurate./whether/that/what/whichdoubtfulの後ではwhether節を用いて不確実性を表せる。
I was so tired that I could hardly keep my eyes ( )./open/opening/to open/openedkeep＋目的語＋形容詞で「目的語を〜の状態に保つ」を表す。
The news left everyone ( )./speechless/speechlessly/speech/speakleave＋目的語＋形容詞で「目的語を〜の状態にする」を表す。
The unexpected result made him ( ) his original theory./reconsider/to reconsider/reconsidering/reconsideredmake＋人＋動詞の原形で「人に〜させる」。
I found the lecture ( ) and informative./fascinating/fascinated/fascinate/to fascinatefind＋目的語＋形容詞で「目的語が〜だと分かる」を表す。
The audience remained ( ) throughout the performance./silent/silently/silence/silencingremainは補語に形容詞をとり、「静かなままでいる」を表す。
He was so absorbed in reading that he was unaware of what was going ( ) around him./on/off/up/downwhat was going onで「何が起きているか」を表す。
The issue needs to be dealt ( ) immediately./with/for/at/ondeal withで「〜に対処する」を表し、受動態でも前置詞withを残す。
The committee is responsible ( ) selecting the candidates./for/to/of/withbe responsible forで「〜に責任がある」を表す。
His success can be attributed ( ) his determination and hard work./to/for/with/byattribute A to Bで「AをBのせいと考える・AをBに帰する」を表す。
The company is committed ( ) reducing its environmental impact./to/for/with/atbe committed toのtoは前置詞なので、後ろに動名詞を置く。
She objected ( ) the proposal on ethical grounds./to/for/against/withobject toで「〜に反対する」。toは前置詞である。
The new system is designed to prevent errors ( ) occurring./from/of/to/withprevent A from doingで「Aが〜するのを防ぐ」を表す。
He was accused ( ) leaking confidential information./of/for/with/toaccuse A of Bで「AをBのことで非難する・告発する」を表す。
She apologized ( ) being late for the meeting./for/to/of/withapologize forで「〜について謝る」を表す。
The success of the project depends ( ) the cooperation of all members./on/at/in/fordepend onで「〜に依存する」を表す。
The professor insisted ( ) the importance of independent thinking./on/at/for/toinsist onで「〜を強く主張する」を表す。
The success of the experiment resulted ( ) careful preparation./from/in/at/withresult fromで「〜が原因で起こる」を表す。
His careless remark resulted ( ) a serious misunderstanding./in/from/at/withresult inで「〜という結果になる」を表す。
The new regulations will come ( ) effect next month./into/in/to/atcome into effectで「効力を発する」を表す。
The negotiations broke ( ) without reaching an agreement./down/up/out/offbreak downは「交渉などが決裂する」という意味である。
The plane took ( ) despite the heavy rain./off/out/up/overtake offで「飛行機が離陸する」を表す。
The company has decided to carry ( ) a major restructuring./out/on/over/awaycarry outで「計画などを実行する」を表す。
The meeting was put ( ) until further notice./off/out/away/overput offで「延期する」を表す。
The researchers are trying to find ( ) the cause of the problem./out/over/off/awayfind outで「調査して突き止める」を表す。
The new evidence brought ( ) a significant change in the investigation./about/up/out/overbring aboutで「変化などを引き起こす」を表す。
The manager pointed ( ) several problems in the proposal./out/at/to/forpoint outで「問題などを指摘する」を表す。
She came ( ) an old photograph while cleaning the attic./across/along/over/upcome acrossで「偶然見つける・出会う」を表す。
We must take ( ) account the long-term consequences./into/in/on/for take into accountで「〜を考慮に入れる」を表す。
His explanation does not account ( ) the difference in results./for/to/of/withaccount forで「〜を説明する」を表す。
The government should take measures to cope ( ) the crisis./with/for/to/atcope withで「〜に対処する」を表す。
The company has made a significant contribution ( ) the local community./to/for/with/atcontribution toで「〜への貢献」を表す。
The decision was made in response ( ) public criticism./to/for/with/atin response toで「〜に応じて」を表す。
The policy is intended to be beneficial ( ) both employees and employers./to/for/with/atbe beneficial toで「〜に有益である」を表す。
His attitude is inconsistent ( ) what he said earlier./with/to/for/atbe inconsistent withで「〜と矛盾している」を表す。
The results are consistent ( ) our initial expectations./with/to/for/atbe consistent withで「〜と一致している」を表す。
The two theories differ considerably ( ) one another./from/with/to/fordiffer fromで「〜と異なる」を表す。
Her approach is quite different ( ) that of her colleagues./from/than/to/withdifferent fromで「〜と異なる」を表す。thatはapproachを指す。
The company is facing a shortage ( ) qualified workers./of/for/with/toa shortage ofで「〜の不足」を表す。
There is a growing demand ( ) renewable energy./for/of/to/witha demand forで「〜への需要」を表す。
The increase ( ) prices has affected many households./in/of/for/toan increase inで「〜の増加」を表す。
The decline ( ) the population has become a serious concern./in/of/for/toa decline inで「〜の減少」を表す。
He has a strong preference ( ) working independently./for/to/of/witha preference forで「〜を好むこと」を表す。
The research provides insight ( ) how children acquire language./into/for/to/withinsight intoで「〜への理解・洞察」を表す。
The government has made an effort ( ) improve public transportation./to/for/at/withmake an effort to doで「〜しようと努力する」を表す。
She has difficulty ( ) complex instructions./following/to follow/follow/followedhave difficulty doingで「〜するのに苦労する」を表す。
There is little chance ( ) the two sides reaching an agreement./of/for/to/withchance of doingで「〜する可能性」を表す。
He is capable ( ) handling difficult situations./of/for/to/withbe capable of doingで「〜する能力がある」を表す。
The company is on the verge ( ) bankruptcy./of/for/to/withbe on the verge ofで「今にも〜しそうである」を表す。
The government is in charge ( ) managing the project./of/for/to/withbe in charge of doingで「〜を担当している」を表す。
She is well aware ( ) the risks involved./of/for/to/withbe aware ofで「〜を認識している」を表す。
He is reluctant ( ) admit that he was wrong./to/for/of/withbe reluctant to doで「〜することをためらう」を表す。
The company is likely ( ) expand its operations overseas./to/for/that/withbe likely to doで「〜しそうである」を表す。
It is unlikely ( ) the negotiations will end today./that/what/which/whetherIt is unlikely that ...で「〜する可能性は低い」を表す。
There is no guarantee ( ) the plan will succeed./that/what/which/whetherguaranteeの内容を説明する同格のthatを用いる。
The evidence suggests ( ) the suspect was elsewhere at the time./that/what/which/whethersuggestの目的語としてthat節を用いる。
The fact remains ( ) much more research is needed./that/what/which/whetherremainの内容を説明する補語としてthat節を用いる。
It is important that the issue ( ) addressed immediately./be/is/was/beingimportant thatのthat節では、要求・必要を表す動詞の原形を用いることがある。
The judge ordered that the documents ( ) made public./be/are/were/beingorderが命令の意味の場合、that節では動詞の原形を用いる。
The committee proposed that the deadline ( ) extended./be/is/was/beingproposeが提案の意味の場合、that節では動詞の原形を用いる。
It is essential that he ( ) informed of the changes./be/is/was/beingessential thatのthat節では動詞の原形を用いる。
The doctor insisted that the patient ( ) in bed for another day./stay/stays/stayed/stayinginsistが要求の意味の場合、that節では動詞の原形を用いる。
I would rather you ( ) this information with anyone./did not share/do not share/not share/had not sharedwould rather＋主語＋過去形で現在・未来についての希望を表す。
I'd rather you ( ) me before making such a decision./had consulted/consult/consulted/would consult過去の行為への不満や後悔はwould rather＋主語＋過去完了で表す。
If he ( ) more careful, he would not have made that mistake./had been/were/has been/would be/過去の事実に反する仮定ではIf＋過去完了を用いる。
If she were more experienced, she ( ) the task more efficiently./would handle/will handle/would have handled/handled/現在の事実に反する仮定なのでwould＋動詞の原形を用いる。
If I had accepted the offer, I ( ) in New York now./would be/would have been/will be/am過去の条件が現在の結果に影響する混合仮定法である。
Without the internet, it ( ) much harder to access information today./would be/would have been/will be/isWithoutが現在の仮定条件を表すため、主節はwould＋原形となる。
But for his support, I ( ) able to complete the project last year./would not have been/would not be/will not be/am not過去の事実に反する仮定なのでwould not have beenを用いる。
If it were not for your encouragement, I ( ) up long ago./would have given/would give/will give/gave現在の条件が過去の結果に影響する混合仮定法である。
If he had not missed the train, he ( ) here by now./would be/would have been/will be/is過去の条件が現在の状態に影響する混合仮定法である。
I wish I ( ) more confident when I was younger./had been/were/am/would be過去の状態に対する後悔なのでwish＋過去完了を用いる。
I wish I ( ) speak several languages fluently./could/can/will be able to/had been able to現在の能力についての願望なのでwish＋過去形のcouldを用いる。
If only she ( ) the truth before making the decision./had known/knew/knows/would know過去の事実に反する願望なのでIf only＋過去完了を用いる。
He behaves as if he ( ) the only person who matters./were/is/has been/had been現在の事実に反する仮定なのでas if＋過去形を用いる。
It is time the authorities ( ) action to solve the problem./took/take/will take/have takenIt is time＋主語＋過去形で「〜するべき時だ」を表す。
I would just as soon you ( ) the matter for the time being./left/leave/will leave/had leftwould just as soon＋主語＋過去形で「むしろ〜してほしい」を表す。
The proposal is far from ( ) perfect./being/to be/be/beenfar from doingで「決して〜ではない」を表す。
He was on the point of ( ) the office when the phone rang./leaving/to leave/leave/leftbe on the point of doingで「まさに〜しようとしている」を表す。
She had no alternative but ( ) the offer./to accept/accept/accepting/acceptedhave no alternative but to doで「〜する以外に選択肢がない」を表す。
The problem is too serious ( ) ignored./to be/to being/being/to havebe too ... to doの受動形はtoo ... to be＋過去分詞となる。
The instructions were so complicated that they were difficult ( )./to follow/to be followed/following/followso ... that構文の後で、主語と動詞の関係に注意する。instructionsはfollowの目的語なのでto followとなる。
He is not the kind of person ( ) easily./to be influenced/influencing/influence/to influencethe kind of person to doで「〜するような人」。ここでは受動の意味なのでto be influenced。
The book is believed ( ) into more than twenty languages./to have been translated/to translate/to be translating/to have translated過去の受動行為を表すためto have been＋過去分詞を用いる。
The missing files are thought ( ) accidentally./to have been deleted/to delete/to be deleting/to have deleted過去に削除されたと考えられるためto have been deletedを用いる。
He appears ( ) the matter very carefully before deciding./to have considered/to consider/considering/having considered決定前に検討したという過去の行為なのでto have consideredを用いる。
The company is reported ( ) a new branch in Singapore./to be opening/to open/to have opened/opening現在進行中の計画を報道内容として表すためto be openingを用いる。
The old bridge is said ( ) in the early eighteenth century./to have been constructed/to construct/to be constructing/to have constructed過去の受動行為を表すためto have been constructedを用いる。
The suspect was seen ( ) the building shortly before the alarm went off./entering/enter/to enter/enteredseeの受動態では原形不定詞がto不定詞になるが、進行中の動作を表す場合はenteringを用いる。
She was made ( ) her statement in front of the committee./to repeat/repeat/repeating/repeatedmakeの受動態ではto不定詞を用いる。
The manager had the report ( ) before the meeting./revised/revise/to revise/revisinghave＋物＋過去分詞で「物を〜してもらう」を表す。
I cannot help ( ) that something is wrong./feeling/to feel/feel/feltcannot help doingで「〜せずにはいられない」を表す。
It is no use ( ) about things you cannot change./complaining/to complain/complain/complainedIt is no use doingで「〜しても無駄だ」を表す。
He denied ( ) the documents before the investigation began./having destroyed/to have destroyed/destroying/having been destroyed過去の行為を明確に表すため、deny having＋過去分詞を用いる。
She narrowly escaped ( ) in the accident./being injured/to be injured/injuring/to injureescapeの後には動名詞を用いる。受動の意味なのでbeing injuredとなる。
I distinctly remember ( ) the door before leaving./locking/to lock/to have locked/lockremember doingは「〜したことを覚えている」を表す。
He regrets ( ) the opportunity when he had the chance./not having taken/not to take/not taking/to not take過去に機会を逃したことへの後悔を明確にするため、not having＋過去分詞を用いる。
The teacher objected to the students ( ) their phones during class./using/use/to use/usedobject toのtoは前置詞なので、後ろに動名詞を用いる。
She is used to ( ) under pressure./working/work/to work/workedbe used to doingで「〜することに慣れている」を表す。
The new employee is accustomed to ( ) responsibility for important tasks./taking/take/to take/takenbe accustomed to doingで「〜することに慣れている」を表す。
He had trouble ( ) the instructions because of the technical terms./understanding/to understand/understand/understoodhave trouble doingで「〜するのに苦労する」を表す。
The witness claimed ( ) the suspect near the station./to have seen/to see/seeing/to be seen過去に目撃したと主張したため、claim to have＋過去分詞を用いる。
`,
3:`
【サンプル】( ) I known the truth, I would have told you./Had/If/Have/Did/仮定法過去完了の if を省略すると倒置が起こり、「Had + 主語 + 過去分詞」の語順になります(If I had known = Had I known)。
【サンプル】( ) the weather been better, we would have gone out./Had/If/Were/Should/if を省いた倒置の形です。if the weather had been better の if を省き、had を文頭に出した「Had the weather been better」になります。
【サンプル】He suggested that she ( ) a doctor./see/sees/saw/should seeing/suggest など提案・要求を表す動詞の後の that 節では、動詞は原形(または should + 原形)を使います。主語が she でも s は付きません。
【サンプル】It is high time you ( ) to bed./went/go/will go/have gone/「It is high time + 主語 + 過去形」は「もう~してもいい(する)時間だ」という意味で、仮定法過去の形を使います。
【サンプル】( ) poor as he was, he never asked for help./Though/Because/Unless/Since/「形容詞 + as + 主語 + be 動詞」は譲歩(~だけれども)を表す倒置の形で、as は though と同じ意味になります。
`
};
