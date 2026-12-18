// 毎日日本語 — curriculum: 15 levels, each 8 units + a level test. Unlocks strictly in order.
// Unit kinds: {b:[sheets]} built-in sheets · {kana:...} generated from kana rows · {voc:[...]} vocabulary · {g:"spec"} written by Claude on first open, then saved.
(function(){
const toKata=s=>s.replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));
const R={あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'wo',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'di',づ:'du',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po'};
for(const [k,r] of [['き','ky'],['し','sh'],['ち','ch'],['に','ny'],['ひ','hy'],['み','my'],['り','ry'],['ぎ','gy'],['じ','j'],['び','by'],['ぴ','py']]){R[k+'ゃ']=r+'a';R[k+'ゅ']=r+'u';R[k+'ょ']=r+'o'}
const pick=(a,n,seed)=>{a=a.slice();let s=seed||1;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)};
// kana unit → 3 sheets: type the reading, choose the reading, mixed review
function kana(title,chars,kata,pool){const C=chars.split(' ').filter(Boolean),show=c=>kata?toKata(c):c,all=[...new Set(C.concat(pool||[]))];
 const typed=C.map(c=>[show(c),[c],'রোমাজিতে লেখো, যেমন ka']);
 const mc=C.map((c,i)=>[show(c)+' — পড়া কোনটা?',[R[c]],'',pick([R[c]].concat(pick(all.filter(x=>x!==c),3,i+7).map(x=>R[x])),4,i+3)]);
 const mix=pick((pool||C).concat(C),Math.min(12,(pool||C).length+C.length),C.length).map(c=>[show(c),[c],'']);
 const ex=`${title}\n\n`+C.map(c=>show(c)+' = '+R[c]).join(' · ')+'\n\nপ্রতিটা অক্ষর খাতায় ৫ বার লেখো, জোরে উচ্চারণ করো, তারপর শিট করো।';
 return [{title:title+' · পড়া লেখো',explain:ex,items:typed},{title:title+' · পড়া বাছো',explain:'অক্ষর দেখে সঠিক পড়া বাছো।',items:mc},{title:title+' · মিশ্র রিভিউ',explain:'আগের অক্ষরগুলোও মিশিয়ে দেওয়া আছে।',items:mix}]}
// word list unit → 3 sheets: meaning choice, reading, reverse choice
function voc(title,list){const bn=list.map(w=>w[2]),jp=list.map(w=>w[0]);
 const s1=list.map((w,i)=>[w[0]+(w[0]!==w[1]?'（'+w[1]+'）':'')+' — অর্থ?',[w[2]],'',pick([w[2]].concat(pick(bn.filter(x=>x!==w[2]),3,i+5)),4,i+11)]);
 const s2=list.map((w,i)=>w[0]!==w[1]?[w[0]+' — পড়া লেখো',[w[1]],'হিরাগানা বা রোমাজি']:[w[2]+' — জাপানিতে কোনটা?',[w[0]],'',pick([w[0]].concat(pick(jp.filter(x=>x!==w[0]),3,i+2)),4,i+9)]);
 const s3=list.map((w,i)=>[w[2]+' — জাপানিতে কোনটা?',[w[0]],'',pick([w[0]].concat(pick(jp.filter(x=>x!==w[0]),3,i+4)),4,i+6)]);
 const ex=title+'\n\n'+list.map(w=>`${w[0]}${w[0]!==w[1]?'（'+w[1]+'）':''} = ${w[2]}`).join('\n')+'\n\nশব্দগুলো ৩ বার জোরে পড়ো, তারপর শিট করো।';
 return [{title:title+' · অর্থ',explain:ex,items:s1},{title:title+' · পড়া',explain:'শব্দ দেখে পড়া লেখো, বা অর্থ দেখে জাপানি বাছো।',items:s2},{title:title+' · উল্টো',explain:'বাংলা দেখে জাপানি শব্দ বাছো।',items:s3}]}
const W=(s)=>s.split(';').map(x=>x.split(',').map(y=>y.trim()));
const H1='あ い う え お か き く け こ',H2='さ し す せ そ た ち つ て と',H3='な に ぬ ね の は ひ ふ へ ほ',H4='ま み む め も や ゆ よ ら り る れ ろ わ を ん',HD='が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ',HY='きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ にゃ ひゃ みゃ りゃ ぎゃ じゃ びゃ';
const ALL=(H1+' '+H2+' '+H3+' '+H4).split(' ');
const smallTsu=W('きって,きって,ডাকটিকিট;がっこう,がっこう,স্কুল;おかあさん,おかあさん,মা;おとうさん,おとうさん,বাবা;せんせい,せんせい,শিক্ষক;とうきょう,とうきょう,টোকিও;ちょっと,ちょっと,একটু;いっしょ,いっしょ,একসাথে;ざっし,ざっし,ম্যাগাজিন;おじいさん,おじいさん,দাদা/নানা');
const hWords=W('いぬ,いぬ,কুকুর;ねこ,ねこ,বিড়াল;さかな,さかな,মাছ;やま,やま,পাহাড়;かわ,かわ,নদী;でんしゃ,でんしゃ,ট্রেন;ひこうき,ひこうき,বিমান;りんご,りんご,আপেল;くるま,くるま,গাড়ি;みず,みず,পানি');
const kWords=W('コーヒー,コーヒー,কফি;テレビ,テレビ,টিভি;パン,パン,পাউরুটি;バス,バス,বাস;タクシー,タクシー,ট্যাক্সি;ホテル,ホテル,হোটেল;カメラ,カメラ,ক্যামেরা;レストラン,レストラン,রেস্টুরেন্ট;コンビニ,コンビニ,কনভিনিয়েন্স স্টোর;パソコン,パソコン,কম্পিউটার');
const romaSheet=(t,list,h)=>({title:t+' · পড়া লেখো',explain:t+'\n\n'+list.map(w=>w[0]+' = '+w[2]).join('\n')+(h?'\n\n'+h:''),items:list.map(w=>[w[0],[w[1]],'রোমাজি বা হিরাগানায় লেখো'])});
const wordsUnit=(t,list,h)=>{const v=voc(t,list);return [romaSheet(t,list,h),v[0],v[2]]};
const test=(lv,spec)=>({t:'লেভেল '+lv+' টেস্ট',test:true,g:spec});

const L=[
{n:'হিরাগানা',j:'N5 শুরু',u:[
 {t:'あ–こ (あ行・か行)',b:kana('あ–こ',H1)},{t:'さ–と (さ行・た行)',b:kana('さ–と',H2,0,H1.split(' '))},{t:'な–ほ (な行・は行)',b:kana('な–ほ',H3,0,(H1+' '+H2).split(' '))},{t:'ま–ん (ま・や・ら・わ行)',b:kana('ま–ん',H4,0,ALL)},
 {t:'゛゜ চিহ্ন (が・ざ・だ・ば・ぱ)',b:kana('゛゜ চিহ্ন',HD,0,ALL)},{t:'ছোট ゃゅょ',b:kana('ছোট ゃゅょ',HY,0,HD.split(' '))},{t:'ছোট っ ও লম্বা স্বর',b:wordsUnit('ছোট っ ও লম্বা স্বর',smallTsu,'ছোট っ মানে পরের ব্যঞ্জন দ্বিগুণ: きって = kitte। おかあさん-তে あ লম্বা করে পড়ো।')},{t:'হিরাগানা শব্দ পড়া',b:wordsUnit('হিরাগানা শব্দ',hWords)},
 {t:'লেভেল ১ টেস্ট',test:true,b:[{title:'লেভেল ১ টেস্ট',explain:'সব হিরাগানা থেকে ১৫টা প্রশ্ন। ১০০% হলে লেভেল ২ খুলবে।',items:pick(ALL.concat(HD.split(' '),HY.split(' ')),15,42).map(c=>[c,[c],''])}]}]},
{n:'কাতাকানা',j:'N5 শুরু',u:[
 {t:'ア–コ',b:kana('ア–コ',H1,1)},{t:'サ–ト',b:kana('サ–ト',H2,1,H1.split(' '))},{t:'ナ–ホ',b:kana('ナ–ホ',H3,1,(H1+' '+H2).split(' '))},{t:'マ–ン',b:kana('マ–ン',H4,1,ALL)},
 {t:'゛゜ চিহ্ন',b:kana('カタカナ ゛゜',HD,1,ALL)},{t:'ছোট ャュョ',b:kana('ছোট ャュョ',HY,1,HD.split(' '))},{t:'লম্বা স্বর ー',b:wordsUnit('লম্বা স্বর ー',W('コーヒー,こーひー,কফি;ケーキ,けーき,কেক;スーパー,すーぱー,সুপারমার্কেট;ビール,びーる,বিয়ার;ノート,のーと,খাতা;ボール,ぼーる,বল;メール,めーる,ইমেইল;ゲーム,げーむ,গেম'),'ー মানে আগের স্বর লম্বা। রোমাজিতে - দিয়ে লেখো: ko-hi-')},{t:'বিদেশি শব্দ পড়া',b:wordsUnit('বিদেশি শব্দ',kWords,'লম্বা স্বর - দিয়ে লেখো: ko-hi-')},
 {t:'লেভেল ২ টেস্ট',test:true,b:[{title:'লেভেল ২ টেস্ট',explain:'সব কাতাকানা থেকে ১৫টা প্রশ্ন।',items:pick(ALL.concat(HD.split(' '),HY.split(' ')),15,77).map(c=>[toKata(c),[c],''])}]}]},
{n:'প্রথম শব্দ',j:'N5',u:[
 {t:'শুভেচ্ছা',b:voc('শুভেচ্ছা',W('おはよう,おはよう,সুপ্রভাত;こんにちは,こんにちは,শুভ দিন;こんばんは,こんばんは,শুভ সন্ধ্যা;さようなら,さようなら,বিদায়;ありがとう,ありがとう,ধন্যবাদ;すみません,すみません,মাফ করবেন;おやすみなさい,おやすみなさい,শুভ রাত্রি;はじめまして,はじめまして,প্রথম পরিচয়ে বলা'))},
 {t:'সংখ্যা',b:voc('সংখ্যা',W('一,いち,এক;二,に,দুই;三,さん,তিন;四,よん,চার;五,ご,পাঁচ;六,ろく,ছয়;七,なな,সাত;八,はち,আট;九,きゅう,নয়;十,じゅう,দশ;百,ひゃく,একশো'))},
 {t:'সময়',b:voc('সময়',W('今,いま,এখন;一時,いちじ,১টা;四時,よじ,৪টা;七時,しちじ,৭টা;九時,くじ,৯টা;半,はん,সাড়ে;午前,ごぜん,সকাল (AM);午後,ごご,দুপুরের পর (PM);何時,なんじ,কয়টা'))},
 {t:'দিন ও তারিখ',b:voc('দিন ও তারিখ',W('今日,きょう,আজ;明日,あした,আগামীকাল;昨日,きのう,গতকাল;月曜日,げつようび,সোমবার;火曜日,かようび,মঙ্গলবার;水曜日,すいようび,বুধবার;木曜日,もくようび,বৃহস্পতিবার;金曜日,きんようび,শুক্রবার;土曜日,どようび,শনিবার;日曜日,にちようび,রবিবার'))},
 {t:'পরিবার',b:voc('পরিবার',W('父,ちち,(আমার) বাবা;母,はは,(আমার) মা;兄,あに,বড় ভাই;姉,あね,বড় বোন;弟,おとうと,ছোট ভাই;妹,いもうと,ছোট বোন;家族,かぞく,পরিবার;子ども,こども,শিশু;友達,ともだち,বন্ধু'))},
 {t:'খাবার',b:voc('খাবার',W('ご飯,ごはん,ভাত/খাবার;水,みず,পানি;お茶,おちゃ,চা;肉,にく,মাংস;魚,さかな,মাছ;野菜,やさい,সবজি;卵,たまご,ডিম;果物,くだもの,ফল;牛乳,ぎゅうにゅう,দুধ'))},
 {t:'জায়গা',b:voc('জায়গা',W('駅,えき,স্টেশন;学校,がっこう,স্কুল;会社,かいしゃ,কোম্পানি;病院,びょういん,হাসপাতাল;銀行,ぎんこう,ব্যাংক;店,みせ,দোকান;家,いえ,বাড়ি;公園,こうえん,পার্ক;図書館,としょかん,লাইব্রেরি'))},
 {t:'প্রতিদিনের ক্রিয়া',b:voc('প্রতিদিনের ক্রিয়া',W('食べる,たべる,খাওয়া;飲む,のむ,পান করা;行く,いく,যাওয়া;来る,くる,আসা;見る,みる,দেখা;聞く,きく,শোনা;書く,かく,লেখা;読む,よむ,পড়া;寝る,ねる,ঘুমানো;買う,かう,কেনা'))},
 test(3,'Mixed review of level 3 vocabulary: greetings, numbers, time, days, family, food, places, daily verbs.')]},
{n:'সহজ বাক্য',j:'N5',u:[
 {t:'〜は〜です / ではありません',g:'A は B です, negative ではありません, question か.'},{t:'これ・それ・あれ・どれ',g:'demonstratives これ それ あれ どれ and この その あの どの + noun.'},{t:'の (মালিকানা)',g:'possessive and linking の: わたしの ほん, にほんごの せんせい.'},{t:'を・に・で',g:'particles を (object), に (time/destination), で (place of action, means).'},
 {t:'へ・から・まで・と',g:'particles へ (direction), から/まで (from/until), と (with).'},{t:'なに・どこ・だれ・いつ',g:'question words なに/なん, どこ, だれ, いつ, いくら, どうして.'},{t:'あります・います',g:'existence: あります (things), います (people/animals), に place.'},{t:'い・な বিশেষণ',g:'i-adjectives and na-adjectives before nouns and with です, negatives くないです/じゃないです.'},
 test(4,'Mixed review of level 4: です sentences, demonstratives, particles は を に で へ から まで と の, question words, あります/います, adjectives.')]},
{n:'ます রূপ',j:'N5',u:[
 {t:'ます・ません',g:'verb masu form present affirmative/negative; making masu form from dictionary form for all three verb groups.'},{t:'ました・ませんでした',g:'masu form past affirmative and negative.'},{t:'ましょう・ませんか',g:'invitations and suggestions: 〜ましょう, 〜ませんか, 〜ましょうか.'},{t:'〜たいです (ইচ্ছা)',g:'wanting to do: verb stem + たいです, たくないです.'},
 {t:'い-বিশেষণ অতীত',g:'i-adjective past: かったです, くなかったです; いい→よかった.'},{t:'な-বিশেষণ ও নাম অতীত',g:'na-adjective and noun past: でした, じゃありませんでした.'},{t:'তুলনা: より・いちばん',g:'comparison A は B より〜, A と B と どちらが, 〜の中で いちばん.'},{t:'কানজি: 日月火水木金土',g:'kanji reading practice: 日 月 火 水 木 金 土 山 川 田 in N5 words (readings in hiragana).'},
 test(5,'Mixed review of level 5: masu forms present/past/negative, ましょう/ませんか, たい, adjective past tense, comparisons, kanji 日月火水木金土山川田.')]},
{n:'て রূপ',j:'N5',u:[
 {t:'て-রূপ বানানো ১',g:'te-form formation for group 1 verbs (う つ る→って, む ぶ ぬ→んで, く→いて, ぐ→いで, す→して), いく→いって.'},{t:'て-রূপ বানানো ২',g:'te-form for group 2 (る→て) and irregular する→して, くる→きて, plus mixed practice.'},{t:'〜てください',g:'requests 〜てください and 〜ないでください.'},{t:'〜ています',g:'ongoing action and resulting state 〜ています.'},
 {t:'〜てもいいです',g:'permission 〜てもいいですか / 〜てもいいです.'},{t:'〜てはいけません',g:'prohibition 〜てはいけません.'},{t:'〜てから・〜て、〜',g:'sequence: 〜てから, joining actions with て.'},{t:'কানজি: 人口目耳手足',g:'kanji reading practice: 人 口 目 耳 手 足 大 小 上 下 in N5 words.'},
 test(6,'Mixed review of level 6: te-form formation, てください, ています, てもいい, てはいけない, てから, kanji 人口目耳手足大小上下.')]},
{n:'সাধারণ রূপ',j:'N4',u:[
 {t:'কানজি রিভিউ ১',key:'b1'},{t:'た-রূপ: নিয়ম',key:'b2'},{t:'た-রূপ: অনুশীলন',key:'b3'},{t:'〜たことがあります',key:'b4'},{t:'ない-রূপ',key:'b7'},{t:'〜たり〜たりします',key:'b8'},{t:'কানজি রিভিউ ২',key:'b6'},
 {t:'〜と思います・〜と言いました',g:'plain form + と思います (I think) and と言いました (said), with plain present/past/negative.'},
 test(7,'Mixed review of level 7: ta-form, nai-form, たことがある, たり〜たり, と思う/と言う, kanji 起送物忙行来休読食飲見聞書話買.')]},
{n:'পারা, ইচ্ছা, শর্ত',j:'N4',u:[
 {t:'可能形 (পারা) ১',g:'potential form formation: group1 う→える, group2 る→られる, する→できる, くる→こられる.'},{t:'可能形 ২',g:'using potential form with が: にほんごが はなせます; negative potential.'},{t:'〜つもり・〜予定',g:'intention つもりです and plans よていです.'},{t:'意向形 (〜よう)',g:'volitional form 〜よう/〜おう and 〜ようと思っています.'},
 {t:'〜たら',g:'conditional たら (if/when) including past situations.'},{t:'〜ば',g:'conditional ば form formation for verbs and adjectives.'},{t:'〜なら・〜と',g:'conditional なら (if that is the case) and と (whenever/natural result).'},{t:'N4 কানজি ১',g:'N4 kanji reading practice: 会 社 員 医 者 病 院 薬 旅 館 in common words.'},
 test(8,'Mixed review of level 8: potential form, つもり/予定, volitional form, conditionals たら ば なら と, N4 kanji set 1.')]},
{n:'দেওয়া-নেওয়া ও ভদ্র ভাষা',j:'N4',u:[
 {t:'あげる・くれる・もらう',key:'b5'},{t:'〜てあげる・〜てくれる・〜てもらう',g:'giving and receiving actions: てあげる, てくれる, てもらう.'},{t:'尊敬語 শুরু',g:'basic honorific verbs: いらっしゃる, おっしゃる, めしあがる, ごらんになる, お〜になる.'},{t:'謙譲語 শুরু',g:'basic humble verbs: まいる, もうす, いただく, はいけんする, お〜する.'},
 {t:'〜そうだ (দেখে মনে হয়)',g:'appearance そうだ: おいしそう, ふりそう.'},{t:'〜そうだ (শুনেছি)',g:'hearsay そうだ with plain form: ふるそうです.'},{t:'〜ようだ・〜みたい',g:'seems like ようだ and みたい.'},{t:'〜ので・〜のに',g:'reason ので and contrary expectation のに.'},
 test(9,'Mixed review of level 9: giving/receiving verbs and te-form versions, basic honorific and humble verbs, そうだ (two kinds), ようだ/みたい, ので/のに.')]},
{n:'ছোট লেখা পড়া',j:'N3',u:[
 {t:'নোটিশ পড়া',g:'reading short public notices (garbage rules, building notices) written originally; comprehension questions with short answers or choices.'},{t:'ইমেইল পড়া',g:'reading short polite emails between coworkers; comprehension questions.'},{t:'সময়সূচি ও তালিকা',g:'reading a schedule or price list described in text; questions about times and amounts.'},{t:'ছোট গল্প ১',g:'an original short story of 5-6 sentences at N3 level; comprehension questions.'},
 {t:'ছোট গল্প ২',g:'another original short story with dialogue; questions on who said what and why.'},{t:'〜ばかり・〜ところ',g:'grammar たばかり, るところ/ているところ/たところ.'},{t:'〜はずだ・〜わけだ',g:'grammar はずだ, はずがない, わけだ.'},{t:'N3 কানজি ১',g:'N3 kanji reading practice: 届 預 借 返 払 込 申 受 付 窓.'},
 test(10,'Mixed review of level 10: short reading comprehension plus ばかり, ところ, はず, わけ and N3 kanji set 1.')]},
{n:'কর্মবাচ্য ও করানো',j:'N3',u:[
 {t:'受身 (কর্মবাচ্য) ১',g:'passive form formation and direct passive: しかられる, ほめられる.'},{t:'受身 ২ (অসুবিধা)',g:'suffering passive: あめにふられた, 子どもになかれた.'},{t:'使役 (করানো)',g:'causative form させる: let/make someone do.'},{t:'使役受身',g:'causative passive させられる / される.'},
 {t:'〜させてください',g:'asking permission with causative: させてください, させていただけませんか.'},{t:'〜ように',g:'ように (so that), ようになる, ようにする.'},{t:'〜ことにする・〜ことになる',g:'ことにする (decide) vs ことになる (it was decided).'},{t:'N3 কানজি ২',g:'N3 kanji reading practice in common words: 験 険 状 況 製 造 輸 送 増 減.'},
 test(11,'Mixed review of level 11: passive, suffering passive, causative, causative passive, させてください, ように, ことにする/なる, N3 kanji set 2.')]},
{n:'মত প্রকাশ ও প্রবন্ধ',j:'N3',u:[
 {t:'মত প্রকাশ',g:'expressing opinions: と思う, と考える, べきだ, ほうがいい.'},{t:'কারণ ও ফল',g:'ため(に), によって, せいで, おかげで.'},{t:'তুলনা ও বিপরীত',g:'に比べて, それに対して, 一方で.'},{t:'〜について・〜に対して',g:'について, に対して, に関して.'},
 {t:'প্রবন্ধ পড়া ১',g:'an original one-paragraph opinion essay (about smartphones and daily life); main idea questions.'},{t:'প্রবন্ধ পড়া ২',g:'an original one-paragraph essay (about working in Japan); questions on the writer\'s opinion.'},{t:'〜ば〜ほど',g:'ば〜ほど, ほど, くらい.'},{t:'N3 কানজি ৩',g:'N3 kanji reading practice: 論 議 割 合 比 較 調 査 結 果.'},
 test(12,'Mixed review of level 12: opinion expressions, cause/effect, comparison, について/に対して, ば〜ほど, short essay reading, N3 kanji set 3.')]},
{n:'敬語 ও সহজ সংবাদ',j:'N2',u:[
 {t:'尊敬語 (সম্মান)',g:'full honorific language in workplace situations.'},{t:'謙譲語 (বিনয়)',g:'full humble language; お/ご〜いたします.'},{t:'ব্যবসায়িক ইমেইল',g:'reading and completing an original business email: いつもお世話になっております etc.'},{t:'ফোনে কথা',g:'telephone phrases at work: 少々お待ちください, 折り返しお電話いたします.'},
 {t:'সহজ সংবাদ ১',g:'an original easy news-style article (local event or weather), N2 vocabulary; comprehension.'},{t:'সহজ সংবাদ ২',g:'an original easy news-style article (new train line or shop opening); comprehension.'},{t:'〜わけにはいかない ইত্যাদি',g:'わけにはいかない, ざるをえない, ないことはない.'},{t:'N2 কানজি ১',g:'N2 kanji reading practice: 環 境 経 済 政 治 際 域 資 源.'},
 test(13,'Mixed review of level 13: honorific and humble language, business email and phone phrases, news reading, わけにはいかない/ざるをえない, N2 kanji set 1.')]},
{n:'আসল সংবাদ ও প্রবন্ধ',j:'N2',u:[
 {t:'সংবাদ: সমাজ',g:'an original news-style article about society (aging population statistics stated generally); comprehension.'},{t:'সংবাদ: বিজ্ঞান',g:'an original science news-style article (space or technology); comprehension.'},{t:'সম্পাদকীয় পড়া',g:'an original editorial-style paragraph with the writer\'s argument; questions on argument.'},{t:'〜にもかかわらず ইত্যাদি',g:'にもかかわらず, ものの, くせに.'},
 {t:'〜に違いない ইত্যাদি',g:'に違いない, に決まっている, おそれがある.'},{t:'লেখার ভাষা (である体)',g:'written style である, plain formal writing conversions.'},{t:'N2 কানজি ২',g:'N2 kanji reading practice: 雇 用 賃 税 統 計 傾 向 状 態.'},{t:'N2 কানজি ৩',g:'N2 kanji reading practice: 災 害 被 救 援 防 避 難 災 復.'},
 test(14,'Mixed review of level 14: news and editorial reading, にもかかわらず/ものの/くせに, に違いない/おそれがある, である style, N2 kanji sets 2-3.')]},
{n:'বই ও সাহিত্য',j:'N2→N1',u:[
 {t:'ছোটগল্প পড়া ১',g:'an original literary short story passage (8 sentences) with descriptive language; comprehension and vocabulary questions.'},{t:'ছোটগল্প পড়া ২',g:'an original literary passage with inner thoughts of a character; questions on feelings.'},{t:'উপন্যাসের ধাঁচে লেখা',g:'an original novel-style passage with dialogue and narration; questions.'},{t:'প্রবাদ ও বাগধারা',g:'common Japanese proverbs and idioms (ことわざ・慣用句) with meanings.'},
 {t:'擬音語・擬態語',g:'onomatopoeia and mimetic words: どきどき, わくわく, ぺらぺら, ざあざあ etc.'},{t:'সাহিত্যিক ব্যাকরণ',g:'literary grammar: 〜ず, 〜ぬ, 〜べく, 〜まい, 〜つつ.'},{t:'জোরে পড়া ও সারাংশ',g:'an original passage; questions asking for the key word or short summary choices.'},{t:'N1 কানজি পরিচয়',g:'N1 kanji reading practice in common words: 潔 慎 斬 錯 擁 轄 斡 惰 謙 譲.'},
 test(15,'Final mixed review of level 15: literary reading, proverbs, onomatopoeia, literary grammar, N1 kanji intro.')]}
];
// unit ids and how many sheets each needs
L.forEach((lv,i)=>lv.u.forEach((u,k)=>{u.id=(i+1)+'-'+(k+1);u.need=u.b?u.b.length:u.key?1:u.test?1:3}));
window.CUR={levels:L,toKata};
})();
