// Ders izahları. "||" işarəsi izahı iki ekrana bölür: qayda || diqqət.
export const ING_DERS: Record<string, string> = {
  prescont: `Present Continuous hazırda baş verən işi bildirir. Düstur: am/is/are + fel + ing.

I am reading. (Mən oxuyuram.)
She is cooking. (O, yemək bişirir.)
They are playing. (Onlar oynayırlar.)

I → am, he/she/it → is, we/you/they → are.||Diqqət!
• -e ilə bitəndə e düşür: make → making.
• Qısa saitdən sonra samit ikiləşir: run → running, sit → sitting.
• İnkar: She is not (isn't) cooking. Sual: Is she cooking?
• now, at the moment sözləri bu zamanın işarəsidir.`,
  thereis: `There is / There are "var" mənasını verir: bir şeyin harada olduğunu deyirik.

Tək isim: There is a book on the table.
Cəm isim: There are two books on the table.
Hesablanmayan isim: There is some water in the glass.

İnkar: There isn't / There aren't. Sual: Is there...? Are there...?||Diqqət!
• Sonrakı isim tək və ya hesablanmayandırsa is, cəmdirsə are işlənir.
• Siyahı olanda ilk ada baxılır: There is a pen and two books.
• "There" ilə "they are" qarışdırılmasın.`,
  someany: `some və any "bir qədər, bir neçə" deməkdir.

some — təsdiq cümlələrdə: I have some apples.
any — inkar və sual cümlələrdə: I don't have any apples. Do you have any apples?

Hesablanan cəm və hesablanmayan isimlərlə işlənir: some water, any sugar.||Diqqət!
• Təklif və xahişdə some işlənir: Would you like some tea? Can I have some water?
• a/an hesablanmayan və cəm isimlərlə işlənmir: "a water" yox, "an apples" yox.
• Hesablanan tək isimlə some/any yox, a/an işlənir: an apple.`,
  muchmany: `many — hesablanan cəm isimlərlə: many books, many friends.
much — hesablanmayan isimlərlə: much water, much time.

Sual: How many apples? How much milk?
İnkar: There aren't many cars. There isn't much sugar.||Diqqət!
• Təsdiqdə adətən a lot of işlədilir: I have a lot of friends.
• much/many əsasən sual və inkarda işlənir.
• Hesablanan: apple, book, car. Hesablanmayan: water, money, time, rice.`,
  prep: `at, on, in — vaxt və yer üçün ən çox işlənən önlüklərdir.

at — dəqiq vaxt: at 7 o'clock, at night, at noon.
on — gün və tarix: on Monday, on 5 May, on my birthday.
in — ay, il, fəsil, gün hissəsi: in July, in 2020, in summer, in the morning.

Yer: at school (məktəbdə), on the table (üstündə), in Baku (içində).||Diqqət!
• Kiçik vaxt → at; gün → on; uzun müddət → in.
• on Saturday morning (gün + hissə → on).
• at home, at work, at school — sabit ifadələrdir.
• "in the morning" amma "at night".`,
  poss: `Mənsubiyyəti 's ilə bildiririk: kimin şeyi?

Tək isim + 's: Ali's book (Əlinin kitabı), my father's car.
-s ilə bitən cəm isim + ': the boys' bags (oğlanların çantaları).
-s ilə bitməyən cəm isim + 's: the children's toys.||Diqqət!
• 's və is fərqlidir: Ali's book (mənsubiyyət), Ali's tired (Ali is tired).
• Cansız əşyalarda adətən of işlədilir: the door of the room.
• girl's room — bir qız; girls' room — bir neçə qız.`,
  adj: `Adjective (sifət) əşyanın necə olduğunu bildirir: big, happy, red.

İsimdən əvvəl gəlir: a red car, a happy girl.
Be felindən sonra gəlir: The car is red.

İngilis dilində sifət cəm olmur: two red cars (reds yox).||Diqqət!
• Sıra: fikir → ölçü → rəng: a beautiful big red ball.
• Noun (isim): table, dog. Verb (fel): run, eat. Adjective: tall, cold.
• a/an səsə baxır: an old man, a new book.`,
  pastsimple: `Past Simple keçmişdə bitmiş işi bildirir. yesterday, last week, in 2020 kimi sözlərlə işlənir.

Düzgün fellər: fel + ed: play → played, watch → watched.
Qeyri-düzgün fellər: 2-ci forma: go → went, see → saw, eat → ate.

I played football yesterday. She went to school.||Diqqət!
• İnkar və sualda did + əsas fel: I didn't go. Did you go?
• did-dən sonra 2-ci forma gəlmir: didn't went ✗, didn't go ✓.
• -e ilə bitən: live → lived; samit+y: study → studied; qısa: stop → stopped.`,
  pastcont: `Past Continuous keçmişdə müəyyən anda davam edən işi bildirir. Düstur: was/were + fel + ing.

I was watching TV at 5 o'clock.
They were playing when you called.

I/he/she/it → was; we/you/they → were.||Diqqət!
• İş davam edərkən başqa iş baş verəndə: I was sleeping when the phone rang. (sleeping — uzun, rang — qısa)
• İnkar: wasn't / weren't. Sual: Was she sleeping?
• Past Simple bitmiş işi, Past Continuous davam edən işi göstərir.`,
  countable: `Hesablanan isimləri saymaq olar: one apple, two apples, a book.
Hesablanmayan isimləri saymaq olmaz: water, milk, rice, money, information, advice.

Hesablanan: a/an, many, a few işlənir.
Hesablanmayan: some, much, a little işlənir.||Diqqət!
• Hesablanmayan isimlər cəm olmur: informations ✗, advices ✗.
• Say lazımdırsa ölçü vahidi deyilir: a glass of water, a piece of advice.
• bread, furniture, money də hesablanmayandır.`,
  comp: `Müqayisə dərəcəsi iki şeyi müqayisə edir (taller than), üstünlük dərəcəsi ən çoxunu göstərir (the tallest).

Qısa sifət: tall → taller → the tallest; big → bigger → the biggest.
Uzun sifət: beautiful → more beautiful → the most beautiful.
Qeyri-düzgün: good → better → the best; bad → worse → the worst.||Diqqət!
• Müqayisədə than işlənir: Ali is taller than Vusal.
• -y ilə bitən: happy → happier → happiest.
• more taller ✗ — qısa sifətə more artırılmır.
• İki hecalı və daha uzun sifətlərdə adətən more/most.`,
  goingto: `going to yaxın planları və niyyətləri bildirir. Düstur: am/is/are + going to + fel.

I am going to visit my aunt tomorrow.
She is going to buy a bag.
They are going to play football.||Diqqət!
• going to-dan sonra felin əsas forması gəlir: going to visits ✗.
• İnkar: I'm not going to go. Sual: Are you going to come?
• Gözlə görünən nəticədə də işlənir: Look at the clouds! It is going to rain.`,
  modal: `Modal fellər məcburiyyət, qadağa və məsləhət bildirir.

must — vacibdir/məcburidir: You must wear a seatbelt.
mustn't — qadağandır: You mustn't run here.
should — məsləhətdir: You should drink more water.

Onlardan sonra felin əsas forması gəlir.||Diqqət!
• Modal fellərə -s, -ing, to artırılmır: must to go ✗, he musts ✗.
• must güclü (qanun, qayda), should yumşaq (məsləhət).
• shouldn't — məsləhət görülmür; mustn't — qadağandır.`,
  adv: `Adverb (zərf) hərəkətin necə edildiyini bildirir.

Sifət + ly: quick → quickly, slow → slowly, careful → carefully.
He runs quickly. She speaks slowly.

Qeyri-düzgün: good → well. She sings well.||Diqqət!
• Sifət isimi, zərf feili izah edir: a quick runner / He runs quickly.
• -y ilə bitən: happy → happily, easy → easily.
• fast, hard, late sifət də, zərf də eynidir: He runs fast.`,
  presperf: `Present Perfect keçmişdə baş vermiş, nəticəsi indiyə təsir edən işi bildirir. Düstur: have/has + 3-cü forma.

I have seen this film. (Görmüşəm.)
She has finished her homework.

3-cü forma: düzgün fellərdə -ed (played), qeyri-düzgündə cədvəldən: go – went – gone, see – saw – seen.||Diqqət!
• he/she/it → has; digərləri → have.
• ever, never, already, just, yet, since, for ilə işlənir.
• Dəqiq keçmiş vaxtla işlənmir: I have seen it yesterday ✗.
• Sual: Have you ever been to London?`,
  perfvspast: `Past Simple dəqiq keçmiş vaxtı bildirir, Present Perfect isə vaxt göstərilmədən təcrübəni və ya indiyə təsiri bildirir.

Past Simple: I lost my keys yesterday.
Present Perfect: I have lost my keys. (indi də yoxdur)

İşarələr: yesterday, last year, in 2019 → Past Simple; ever, just, already, yet, since, for → Present Perfect.||Diqqət!
• Have you ever eaten sushi? (təcrübə) — Did you eat sushi yesterday? (dəqiq vaxt)
• since + başlanğıc nöqtə (since Monday), for + müddət (for 3 days).
• Dəqiq vaxt varsa həmişə Past Simple.`,
  will: `will gələcək barədə proqnoz, qərar və söz vermək üçün işlənir. Düstur: will + fel.

I think it will rain tomorrow. (proqnoz)
Don't worry, I will help you. (anlıq qərar, söz)

İnkar: will not = won't. Sual: Will you come?||Diqqət!
• will-dən sonra felin əsas forması gəlir: will goes ✗.
• Hamı üçün eynidir: I will, he will, they will.
• Plan olanda going to, o anda verilən qərarda will: I'll answer the phone!`,
  cond1: `Birinci şərt cümləsi real, mümkün olan gələcək hadisəni bildirir.

Düstur: If + indiki zaman, will + fel.
If it rains, we will stay at home.
If you study hard, you will pass the exam.||Diqqət!
• If hissəsində will işlənmir: If it will rain ✗, If it rains ✓.
• Hissələrin yeri dəyişə bilər: We will stay at home if it rains. (vergülsüz)
• Nəticə hissədə will əvəzinə can/may də işlənə bilər.`,
  relative: `Relative clause (nisbi budaq) isim barədə əlavə məlumat verir.

who — insan üçün: The man who lives next door is a doctor.
which — əşya və heyvan üçün: This is the book which I bought.
where — yer üçün: That is the school where I studied.

Bu sözlər iki cümləni birləşdirir.||Diqqət!
• who/which isimdən dərhal sonra gəlir.
• Əşya və insan üçün that da işlənə bilər: the book that I bought.
• whose — mənsubiyyət: the girl whose bag is red.`,
  passive: `Passive (məchul növ) hərəkəti edənin yox, hərəkətə məruz qalanın önəmli olduğu halda işlənir. Düstur: be + 3-cü forma.

Aktiv: Someone built the tower in 1889.
Passive: The tower was built in 1889.

İndiki: is/are + V3 (English is spoken). Keçmiş: was/were + V3 (The letter was written).||Diqqət!
• Edəni göstərmək üçün by: The cake was baked by my mother.
• be fel isimin tək/cəmliyinə uyğun olmalıdır: These cars are made.
• 3-cü forma düzgündür: was written ✓, was wrote ✗.`,
  tooenough: `too — "həddindən artıq" (mənfi nəticə), enough — "kifayət qədər".

too + sifət + to + fel: He is too tired to walk. (yeriyə bilmir)
sifət + enough + to + fel: She is old enough to drive. (sürə bilər)||Diqqət!
• enough sifətdən SONRA gəlir: old enough ✓, enough old ✗.
• too ilə mənfi, enough ilə müsbət məna verilir.
• too much / too many isimlərlə: too much sugar, too many cars.`,
  pastperf: `Past Perfect keçmişdə başqa bir hərəkətdən əvvəl bitmiş işi bildirir. Düstur: had + 3-cü forma.

When I arrived, the train had left. (əvvəl qatar getdi, sonra mən gəldim)
She had finished her homework before dinner.||Diqqət!
• had bütün şəxslərdə eynidir.
• Adətən Past Simple ilə birgə işlənir: by the time, before, after, when.
• Əvvəl olan iş — Past Perfect, sonrakı iş — Past Simple.`,
  cond2: `İkinci şərt cümləsi indiki və ya gələcəkdə real olmayan, xəyali vəziyyəti bildirir.

Düstur: If + keçmiş zaman, would + fel.
If I were rich, I would buy a big house. (Zəngin deyiləm)
If she studied more, she would pass.||Diqqət!
• If hissəsində keçmiş zaman işlənir, amma məna indiki zamandır.
• be fel üçün bütün şəxslərdə were işlədilir: If I were you...
• If hissəsində would işlənmir: If I would be ✗.`,
  reported: `Reported speech (dolayı nitq) başqasının sözünü nəql edir. Zaman bir pillə geri gedir.

"I am tired," he said. → He said that he was tired.
"I like pizza." → She said that she liked pizza.
"We will come." → They said that they would come.
"I can swim." → He said that he could swim.||Diqqət!
• am/is → was; will → would; can → could; have → had.
• Əvəzliklər və zaman sözləri də dəyişir: I → he/she, tomorrow → the next day.
• said that... — that çox vaxt buraxılır.`,
  deduction: `Modal fellərlə fərziyyə yürüdürük — vəziyyətə baxıb nəticə çıxarırıq.

must be — demək olar ki əminik: The lights are on. They must be at home.
can't be — mümkün deyil: She is on holiday. She can't be at school.
might be — bəlkə: He might be in the library.||Diqqət!
• Əminlik dərəcəsi: must (≈90%) > might (≈50%) > can't (mümkün deyil).
• Fərziyyənin inkarı can't be-dir (must not be yox).
• Sonra felin əsas forması və ya be gəlir.`,
  gerund: `Bəzi fellərdən sonra fel -ing, bəzilərindən sonra to + fel gəlir.

-ing ilə: enjoy, avoid, finish, stop, be interested in — I enjoy swimming. She finished writing.
to + fel ilə: want, decide, hope, promise, plan — She wants to go. He decided to study.||Diqqət!
• Önlükdən sonra həmişə -ing: interested in learning.
• Bu siyahıları əzbərləmək lazımdır.
• stop doing — bir işi dayandırmaq; stop to do — bir iş görmək üçün dayanmaq.`,
  usedto: `used to + fel — keçmişdə vərdiş olan, indi isə olmayan işi bildirir.
When I was a child, I used to play football every day. (indi oynamıram)

be used to + -ing — öyrəşmək: He is used to getting up early. (artıq ona çətin deyil)||Diqqət!
• İnkar və sualda use to: Did you use to smoke? I didn't use to like fish.
• used to yalnız keçmiş üçündür, indiki üçün yoxdur.
• İki fərqli quruluş: used to + V1 / be used to + V-ing.`,
  cond3: `Üçüncü şərt cümləsi keçmişdə baş verməmiş, artıq dəyişdirilə bilməyən vəziyyəti bildirir.

Düstur: If + had + 3-cü forma, would have + 3-cü forma.
If I had studied harder, I would have passed. (Çalışmadım, keçmədim)
If it hadn't rained, we would have gone to the beach.||Diqqət!
• Hər iki hissə keçmişdədir və peşmançılıq bildirir.
• If hissəsində would have işlənmir.
• could have / might have də nəticə hissədə işlənə bilər.`,
  mixedcond: `Qarışıq şərt cümləsində şərt keçmişdə, nəticə isə indidədir.

Düstur: If + had + 3-cü forma, would + fel.
If I had studied medicine, I would be a doctor now.
If you had listened, you would know the answer now.||Diqqət!
• "now" indiki nəticəni göstərir.
• would have been yox, would be işlənir (nəticə indiyədir).
• Keçmiş səbəb + indiki nəticə = qarışıq şərt.`,
  advpassive: `Mürəkkəb məchul quruluşlar rəsmi dildə və xəbərlərdə çox işlənir.

It is said that she is a genius. → She is said to be a genius.
They believe he stole it. → He is believed to have stolen it.
Modalla: The room must be cleaned. Davam edən: A bridge is being built.
have something done — başqasına etdirmək: I had my hair cut.||Diqqət!
• Passive-də fel həmişə 3-cü formadadır.
• is being built — davam edən məchul.
• I had my hair cut — özün kəsmirsən, kimsə kəsir.`,
  inversion: `Inversion — köməkçi felin mübtədadan əvvəl gəlməsidir. Mənfi və məhdudlaşdırıcı sözlər cümlə başına çıxanda baş verir.

Never have I seen such a place.
Hardly had he arrived when it started to rain.
Not only does she sing well, but she also dances.
No sooner had I sat down than the phone rang.||Diqqət!
• Never, rarely, hardly, little, not only, no sooner — bu sözlərdən sonra inversion.
• Köməkçi fel yoxdursa do/does/did əlavə olunur: Rarely does he eat meat.
• Vurğu üçün: It was Ali who broke the window. What I need is a rest.`,
  phrasal: `Phrasal verb — fel + ədat birləşməsidir, mənası ayrı-ayrı sözlərdən fərqlənir.

give up — əl çəkmək; look after — baxmaq; run out of — qurtarmaq; put off — təxirə salmaq; find out — öyrənmək; call off — ləğv etmək; take off — havaya qalxmaq; bring up — böyütmək; turn down — rədd etmək.||Diqqət!
• Hər birini cümlə ilə öyrən: The match was called off because of rain.
• Bəzilərində əvəzlik ortada gəlir: turn it down, put it off.
• Mənası ədata görə dəyişir: look after ≠ look for ≠ look up.`,
  subj: `Arzu və xəyali vəziyyətlər üçün keçmiş zaman formasından indiki mənada istifadə edirik.

I wish I were taller. (Hündür deyiləm)
If only I knew the answer!
It's high time we went home.||Diqqət!
• wish + keçmiş zaman — indiki arzu; wish + had + V3 — keçmişə peşmançılıq.
• wish / if only-dən sonra were bütün şəxslərdə işlənir.
• It's high time + keçmiş zaman: artıq vaxtıdır.`,
  advmodal: `Modal + have + 3-cü forma keçmiş barədə fərziyyə və peşmançılıq bildirir.

should have — gərək ki edəydin: You should have told me.
must have — mütləq olub: She must have been tired.
can't have — olması mümkün deyil: He can't have left; his coat is here.
might have — bəlkə olub.||Diqqət!
• have həmişə eyni qalır (has deyil).
• shouldn't have + V3 — etməməli idin.
• needn't have + V3 — lazım deyildi, amma etdin.`,
  linking: `Bağlayıcı sözlər fikirləri və cümlələri birləşdirir.

Qarşılaşdırma: however (lakin), but, whereas (halbuki), although (baxmayaraq ki).
Səbəb: because (çünki). Nəticə: so, therefore (buna görə).
Məqsəd: so that (ki). Əlavə: moreover (üstəlik), in addition.||Diqqət!
• Although + cümlə: Although it was cold, he went out. Despite + isim: Despite the rain...
• However ayrı cümlənin əvvəlində gəlir, vergüllə ayrılır.
• because + cümlə; because of + isim.`,
  wordform: `Söz yaradıcılığı — köklərə şəkilçi artıraraq yeni söz düzəltməkdir.

İsim: create → creation, perform → performance.
Sifət: create → creative, help → helpful, amaze → amazing.
Zərf: care → carefully, rude → rudely.
Əks mənalı: -un, -in, -dis, -less: unhappy, careless.||Diqqət!
• Cümlədə boşluğa baxın: isim, sifət, yoxsa zərf lazımdır?
• Sifət isimdən əvvəl, zərf feildən sonra gəlir.
• -ly zərf, -ful/-ous/-ive çox vaxt sifətdir.`,
  mixedtenses: `Bu mövzuda bütün zamanları qarışdırırıq. Zamanı müəyyənləşdirmək üçün işarə sözlərə bax.

now, at the moment → Present Continuous
yesterday, last year → Past Simple
ever, just, already, since, for → Present Perfect
when + davam edən iş → Past Continuous
before / by the time + əvvəl bitmiş → Past Perfect
tomorrow, I think → will / going to||Diqqət!
• Əvvəl cümlədəki vaxt sözünü tap.
• Sonra düsturu yaz: be + ing, have + V3, had + V3, was/were + ing.
• Şübhə olsa mənaya bax: iş davam edir, bitib, yoxsa əvvəl bitib?`,
  abit: `Abituriyent təkrarı — bütün mövzulardan qarışıq suallar: zamanlar, şərt cümlələri, məchul, dolayı nitq, modal fellər.

Strategiya: 1) cümləni tam oxu; 2) vaxt işarələrini tap; 3) düsturu yadına sal; 4) variantları yoxla.||Diqqət!
• Eyni cümlədə iki ipucu ola bilər (if + had → üçüncü şərt).
• Yoxlama: seçdiyin cavabı boşluğa qoyub cümləni oxu.
• Əmin olmasan, rədd etmə metodundan istifadə et.`,
};

export const AZ_DERS: Record<string, string> = {
  ses: `Azərbaycan əlifbası 32 hərfdən ibarətdir. Hərflər yazıda, səslər isə danışıqda olur.

9 sait: a, ı, o, u, e, ə, i, ö, ü.
23 samit: b, c, ç, d, f, g, ğ, h, x, j, k, q, l, m, n, p, r, s, ş, t, v, y, z.

Saitlər maneəsiz, samitlər maneə ilə tələffüz olunur.||Diqqət!
• Qalın saitlər: a, ı, o, u. İncə saitlər: e, ə, i, ö, ü.
• Hecanın əsasını sait təşkil edir.
• Hərf — yazılan işarə, səs — eşitdiyimiz ünsür.`,
  heca: `Heca — bir nəfəsə deyilən səs qrupudur. Azərbaycan dilində hər hecada yalnız bir sait olur. Deməli, sözdə neçə sait varsa, o qədər heca var.

kitab → ki-tab (2 heca)
məktəb → mək-təb (2)
Azərbaycan → A-zər-bay-can (4)
dərs → dərs (1)||Diqqət!
• Saitləri say: heca sayı budur.
• Saitsiz heca olmur: a-na, və-tən.
• Vurğu adətən son hecaya düşür: kitáb, məktéb.`,
  fon: `Fonetik təhlil sözü səslərə və hecalara ayırmaqdır. Əvvəlcə sözü hecalara bölürük, sonra saitləri və samitləri sayırıq.

Nümunə: kitab
hərf: 5, səs: 5
sait: 2 (i, a), samit: 3 (k, t, b)
heca: 2 (ki-tab)||Diqqət!
• Samit sayı = hərf sayı − sait sayı.
• ğ, ç, ş, ə, ö, ü, ı kimi hərflər də ayrı hərfdir.
• Heca sayı sait sayına bərabərdir.`,
  isim: `İsim əşyanın adını bildirir. Suallar: kim? nə? harada?

Kim? — insan: müəllim, Ali.
Nə? — əşya: kitab, qələm, ağac.
Harada? — yer: məktəb, şəhər.

İsim tək və cəm olur: kitab → kitablar.||Diqqət!
• Xüsusi isimlər (Bakı, Aysel) böyük hərflə yazılır.
• Ümumi isimlər (şəhər, qız) kiçik hərflə.
• Cəm şəkilçisi: -lar/-lər.`,
  sifət: `Sifət əşyanın əlamətini bildirir. Suallar: necə? hansı? nə cür?

böyük ev, qırmızı alma, şirin çay.

Sifət isimdən əvvəl gəlir və cəm şəkilçisi qəbul etmir: gözəl gül, gözəl güllər.||Diqqət!
• Sifət əlamət, isim əşya, feil hərəkət bildirir.
• Müqayisə: daha böyük, ən böyük.
• yaxşı, pis, uzun də sifətdir.`,
  feil: `Feil hərəkət və ya hal bildirir. Suallar: nə etmək? nə edir?

oxumaq, yazmaq, getmək, gəlmək, yatmaq.

Feilin məsdər forması -maq/-mək ilə bitir: oxumaq, gəlmək.||Diqqət!
• Feil şəxsə görə dəyişir: oxuyuram, oxuyursan, oxuyur.
• Qalın saitli sözdə -maq, incədə -mək: almaq, gəlmək.
• Hərəkət bildirmirsə (gözəl, kitab) feil deyil.`,
  əvəz: `Əvəzlik isim, sifət və ya sayı əvəz edir, təkrarın qarşısını alır.

Şəxs əvəzlikləri: mən, sən, o, biz, siz, onlar.
Sual əvəzlikləri: kim? nə? hara?

Ali məktəbə getdi. O, dərs oxudu.||Diqqət!
• "O" tək, "onlar" cəmdir.
• Böyüyə müraciətdə "siz" deyilir.
• Əvəzliyin özünün mənası yoxdur, isim əvəzinə işlənir.`,
  say: `Say miqdar və ya sıra bildirir. Suallar: neçə? neçənci?

1 bir, 2 iki, 3 üç, 4 dörd, 5 beş, 6 altı, 7 yeddi, 8 səkkiz, 9 doqquz, 10 on.
Onluqlar: iyirmi, otuz, qırx, əlli, altmış, yetmiş, səksən, doxsan.
Mürəkkəb say: 25 = iyirmi beş.||Diqqət!
• Əvvəl onluq, sonra təklik deyilir: otuz yeddi (37).
• Sıra sayı: beşinci, onuncu.
• Say ilə isim cəmdə olmur: beş kitab (beş kitablar ✗).`,
  zərf: `Zərf hərəkətin zamanını, yerini, tərzini bildirir. Suallar: necə? nə vaxt? harada?

Zaman: dünən, sabah, indi, həmişə.
Yer: burada, orada.

O, indi evdədir. Biz sabah gedəcəyik.||Diqqət!
• Zərf adətən feili izah edir.
• Zərf dəyişmir: dünən, sabah həmişə eyni qalır.
• Sifət isimi, zərf feili izah edir.`,
  zaman: `Feilin 3 zamanı var: indiki, keçmiş, gələcək.

indiki: yazıram (hazırda)
keçmiş: yazdım (artıq olub)
gələcək: yazacağam (olacaq)

Dünən yazdım. İndi yazıram. Sabah yazacağam.||Diqqət!
• Zaman sözləri: dünən → keçmiş, indi → indiki, sabah → gələcək.
• Şəxs şəkilçisi: -am/-əm (mən), -san/-sən (sən).
• Gələcək zaman şəkilçisi: -acaq/-əcək.`,
  uzv: `Cümlənin əsas üzvləri mübtəda və xəbərdir.

Mübtəda — kim? nə? sualına cavab verir: Ali kitab oxuyur. → Ali.
Xəbər — nə edir? necədir? sualına: oxuyur.

Mübtəda və xəbər olmasa cümlə tamam olmaz.||Diqqət!
• Əvvəl xəbəri tap, sonra "kim oxuyur?" soruş.
• Xəbər çox vaxt cümlənin sonunda olur.
• Digər sözlər ikinci dərəcəli üzvlərdir.`,
  durğu: `Durğu işarələri yazını aydın edir.

Nöqtə (.) — nəqli cümlənin sonunda: Mən oxuyuram.
Sual işarəsi (?) — sual cümləsində: Sən hara gedirsən?
Nida işarəsi (!) — hiss-həyəcanda: Nə gözəl gündür!
Vergül (,) — eyni cümlə üzvlərini ayırır.||Diqqət!
• Əmr cümləsinin sonunda adətən nöqtə qoyulur.
• Cümlə böyük hərflə başlayır.
• Sual sözü (nə, hara, kim) olan cümlənin sonunda sual işarəsi qoyulur.`,
  orf: `Orfoqrafiya sözləri düzgün yazmaq qaydalarıdır.

• Cümlənin ilk sözü böyük hərflə başlayır.
• Adlar, ölkə və şəhər adları böyük hərflə yazılır: Aysel, Azərbaycan, Bakı.
• ə, ğ, ş, ç, ı hərflərini düşürmə: məktəb, dağ, şagird.

Düzgün: müəllim, dərs, kitab.||Diqqət!
• Eşitdiyin kimi yox, qaydaya görə yaz.
• Tələffüzdə "kitap" kimi eşidilsə də yazılışda "kitab" yazılır.
• Şübhə olsa lüğətə bax.`,
  orfdur: `Düzgün yazı və durğu işarələri birlikdə təkrarlanır.

Qayda: cümlə böyük hərflə başlayır və uyğun durğu işarəsi ilə bitir.
Xüsusi adlar — böyük hərf; sual — ?, nida — !, nəqli — .||Diqqət!
• Əvvəlcə cümlənin növünü müəyyən et.
• Sonra durğu işarəsini seç.
• Sözlərin yazılışını yoxla.`,
  qosma: `Qoşma isim və əvəzlikdən sonra gəlib sözləri bir-birinə bağlayır: üçün, ilə, kimi, qədər, görə, haqqında.
Bağlayıcı cümlə üzvlərini və cümlələri bağlayır: və, amma, lakin, çünki, yaxud.

O, mənim üçün gəldi. Ali və Vüsal getdi. Çalışdı, lakin bacarmadı.||Diqqət!
• Qoşma sözdən sonra, bağlayıcı sözlər arasında işlənir.
• və — əlavə, amma/lakin — qarşılaşdırma, çünki — səbəb.
• Qoşma ayrı yazılır: kitab üçün.`,
  ədat: `Ədat sözə və ya cümləyə əlavə məna verir: yalnız, hətta, təkcə, məgər, axı.
Nida hiss-həyəcan bildirir: vay, ah, aman, afərin.

Yalnız sən bilirsən. Hətta uşaq da başa düşdü. Afərin, əla işdir!||Diqqət!
• Ədat tək işlənmir, sözə qoşulur.
• Nidadan sonra vergül və ya nida işarəsi qoyulur.
• Nida cümlə üzvü deyil.`,
  leks: `Söz ehtiyatı (leksika) sözlərin mənasını öyrənir.

Antonim — əks mənalı sözlər: böyük–kiçik, uzun–qısa, isti–soyuq.
Sinonim — yaxın mənalı sözlər: gözəl–göyçək, dost–yoldaş, vətən–yurd.||Diqqət!
• Antonim eyni nitq hissəsindən olur: şirin–acı.
• Sinonimlər tam eyni olmur, nüans fərqi var.
• Sözün mənasını cümlədən başa düşmək olar.`,
  synt: `Sintaksis cümləni öyrənir.

Məqsədinə görə: nəqli (xəbər verir), sual (soruşur), əmr (xahiş/əmr), nida (hiss).
Əsas üzvlər: mübtəda (kim?) və xəbər (nə edir?).

Ali kitab oxuyur. — nəqli. Sən hara gedirsən? — sual.||Diqqət!
• Cümlənin növünü sonundakı durğu işarəsi və intonasiya göstərir.
• Hər cümlədə xəbər olmalıdır.
• Mübtəda xəbərlə uzlaşır.`,
  morf: `Morfologiya sözün hissələrini (nitq hissələrini) öyrənir: isim, sifət, say, əvəzlik, feil, zərf, qoşma, bağlayıcı, ədat, nida.

Cəm: kitab → kitablar, dəftər → dəftərlər.
Feil zamanı: yazdım (keçmiş).||Diqqət!
• Sözün sualına baxıb nitq hissəsini tap.
• Cəm şəkilçisi saitə görə: -lar (qalın), -lər (incə).
• Çoxmənalı sözdə cümləyə bax.`,
  abit: `Abituriyent təkrarı: fonetika, morfologiya, sintaksis, orfoqrafiya və leksika qarışıq verilir.

Strategiya: sualı oxu, mövzunu müəyyən et, qaydanı yada sal, variantları yoxla.||Diqqət!
• Tələsmə, bütün variantları oxu.
• Əmin olmasan, yanlış variantları ele.
• Qaydaları nümunə ilə yadda saxla.`,
  mur: `Mürəkkəb cümlə iki və daha çox sadə cümlədən ibarətdir.

Tabesiz mürəkkəb cümlə — hissələr bərabərhüquqludur: Yağış yağdı, biz evdə qaldıq. Günəş çıxdı və hava isindi. Hava soyuq idi, amma biz gəzdik.
Tabeli mürəkkəb cümlə — bir hissə digərindən asılıdır: Çünki hava soyuq idi, biz evdə qaldıq. Əgər çalışsan, uğur qazanarsan.||Diqqət!
• Tabesiz: və, amma, lakin, yaxud.
• Tabeli: çünki, əgər, ki.
• Sadə cümlədə yalnız bir xəbər olur.`,
  mursint: `Tabeli mürəkkəb cümlədə baş cümlə və budaq cümlə olur. Budaq cümlə baş cümləyə bağlıdır.

Səbəb: Mən evdə qaldım, çünki xəstə idim.
Şərt: Əgər çalışsan, uğur qazanarsan.
Məqsəd: Mən oxuyuram ki, həkim olum.
İzah: Mən bilirəm ki, sən haqlısan.||Diqqət!
• Budaq cümlənin sualını tap: nə üçün? hansı şərtlə? nə üçün (məqsəd)?
• Tabesiz mürəkkəb cümlə ilə qarışdırma.
• Bağlayıcı sözlər: çünki, əgər, ki.`,
  sozb: `Söz birləşməsi iki və daha çox sözün məna və qrammatik cəhətdən birləşməsidir. Bir əsas söz (izah olunan) və asılı söz (izah edən) olur.

gözəl şəhər — şəhər (əsas), gözəl (asılı).
kitab oxumaq — oxumaq (əsas), kitab (asılı).

İsmi birləşmə: əsas söz isimdir. Feili birləşmə: əsas söz feildir.||Diqqət!
• Birləşmə cümlə deyil — xəbər yoxdur.
• Əsas sözə sual verib asılı sözü tap.
• Qırmızı alma, məktəb çantası — ismi; tez getmək, kitab oxumaq — feili.`,
  insa: `İnşa mövzu üzrə yazılan bağlı yazıdır. Üç hissədən ibarətdir:
1. Giriş — mövzunu təqdim edir.
2. Əsas hissə — fikirlər, faktlar və nümunələr verilir.
3. Nəticə — yekun fikir deyilir.

Yazmazdan əvvəl plan hazırlanır. Esse müəllifin öz fikrini sərbəst ifadə etdiyi yazıdır: tezis, arqumentlər, nəticə.||Diqqət!
• Mövzudan kənara çıxma.
• Hər fikir ayrıca abzasda yazılır.
• Sonda yazını bir daha oxuyub səhvləri düzəlt.`,
  feiltark: `Mürəkkəb feil ad və köməkçi feildən ibarət olur. Köməkçi feillər: etmək, olmaq, vermək, tutmaq.

kömək etmək — kömək (ad), etmək (köməkçi feil).
qərar vermək — vermək köməkçidir.
məşğul olmaq, xəbər tutmaq.||Diqqət!
• Birləşmənin mənası bütövlükdə başa düşülür.
• Köməkçi feil şəxsə və zamana görə dəyişir: kömək edirəm, kömək etdim.
• Ad hissə dəyişmir.`,
  fraz: `Frazeoloji birləşmə — mənası ayrı-ayrı sözlərin mənasından fərqli olan sabit ifadədir.

əl çəkmək — imtina etmək
dil tapmaq — anlaşmaq
ağzı açıq qalmaq — çox təəccüblənmək
əl-ələ vermək — birləşmək
göz yummaq — məhəl qoymamaq||Diqqət!
• Sözlərə yox, bütöv ifadəyə bax.
• Hərfi mənada başa düşmə.
• Frazeologizmlər nitqi zənginləşdirir.`,
  metn: `Mətn bir mövzuya həsr olunmuş, bir-biri ilə əlaqəli cümlələrdən ibarətdir. Mətni təhlil edəndə bunlara baxırıq:
• mövzu — mətn nədən bəhs edir;
• əsas fikir — müəllif nə demək istəyir;
• başlıq — mətnin mövzusunu qısa ifadə edir.

Hissələr: giriş, əsas hissə, yekun.||Diqqət!
• Mətni diqqətlə oxu.
• Başlıq mövzuya uyğun olmalıdır.
• Sualın cavabını mətndə tap.`,
  norma: `Ədəbi dil normaları — dilin düzgün işlədilməsi qaydalarıdır.

Orfoepiya — sözlərin düzgün tələffüzü.
Orfoqrafiya — sözlərin düzgün yazılışı.
Leksik norma — sözün yerində işlədilməsi.
Qrammatik norma — şəkilçi və cümlənin düzgün qurulması.

Ədəbi dil şifahi və yazılı formada olur.||Diqqət!
• Orfoepiya — danışıq, orfoqrafiya — yazı.
• Norma pozulanda nitq düzgün olmur.
• Şübhə olsa orfoqrafiya lüğətinə bax.`,
  dilcem: `Dil cəmiyyətdə yaranır və cəmiyyətə xidmət edir. Dilin əsas funksiyası ünsiyyətdir.

Azərbaycan Respublikasının dövlət dili Azərbaycan dilidir.
Azərbaycan dili türk dilləri ailəsinə aiddir və latın əlifbasında yazılır.||Diqqət!
• Dil fikri bildirmək və ötürmək vasitəsidir.
• Dövlət dili rəsmi sənədlərdə, təhsildə işlədilir.
• Dil xalqın tarixini və mədəniyyətini qoruyur.`,
  nitq: `Nitq mədəniyyəti dili düzgün və gözəl işlətmək bacarığıdır. Yaxşı nitqin xüsusiyyətləri:
• düzgünlük — qaydalara uyğunluq;
• dəqiqlik — fikrin dəqiq ifadəsi;
• aydınlıq — başa düşülən olması;
• təmizlik — lazımsız sözlərdən azadlıq;
• zənginlik — lüğət ehtiyatının bolluğu;
• ifadəlilik — təsirli olması.||Diqqət!
• Böyüyə "siz" deyə müraciət et.
• Danışanı sonuna qədər dinlə.
• Nitq etiketi: salam, təşəkkür, üzr istəmək.`,
  tarix: `Azərbaycan ədəbi dilinin tarixi min illərə söykənir.

"Kitabi-Dədə Qorqud" — oğuz türklərinin qəhrəmanlıq dastanıdır.
Nizami Gəncəvi (XII əsr) — "Xəmsə" müəllifi, fars dilində yazıb.
Nəsimi (XIV–XV əsr) — hürufi şairi.
Xətai (XVI əsr) — Şah İsmayıl, Azərbaycan dilində şeirlər yazıb.
Füzuli (XVI əsr) — "Leyli və Məcnun" poemasının müəllifi.||Diqqət!
• Əsrlər üzrə sıralamaq faydalıdır: Nizami → Nəsimi → Xətai/Füzuli.
• Hər şairin ən məşhur əsərini bil.
• Xalq ədəbiyyatı yazılı ədəbiyyatdan əvvəl yaranıb.`,
  usl: `Üslub — dilin işlənmə sahəsinə görə növləridir. 5 funksional üslub var:
• bədii — roman, şeir, hekayə;
• elmi — dərslik, dissertasiya, elmi məqalə;
• publisistik — qəzet məqaləsi, reportaj;
• rəsmi-işgüzar — ərizə, protokol, əmr, qanun;
• danışıq — gündəlik söhbət.||Diqqət!
• Sənədin növünə baxıb üslubu tap.
• Rəsmi üslubda şəxsi hisslər olmur.
• Bədii üslub obrazlı olur.`,
  dilnez: `Dil bilgisi bölmələri:
• Fonetika — səsləri öyrənir.
• Leksikologiya — söz ehtiyatını (lüğəti) öyrənir.
• Morfologiya — nitq hissələrini və söz formalarını öyrənir.
• Sintaksis — söz birləşməsi və cümləni öyrənir.
• Orfoepiya — düzgün tələffüzü, orfoqrafiya düzgün yazını öyrənir.

Qrammatika = morfologiya + sintaksis.||Diqqət!
• Hansı sahənin nəyi öyrəndiyini ayır.
• Sual: səs → fonetika, söz → leksika, cümlə → sintaksis.
• Dil sistemdir: bütün bölmələr bir-biri ilə bağlıdır.`,
  edeb: `Ədəbiyyat imtahanında müəllif və əsəri bilmək vacibdir.

Füzuli — Leyli və Məcnun
Nizami — Xəmsə
M.F.Axundzadə — Hacı Qara
C.Məmmədquluzadə — Ölülər
M.Ə.Sabir — Hophopnamə
Səməd Vurğun — Vaqif
Hüseyn Cavid — Şeyx Sənan
Ü.Hacıbəyli — Arşın mal alan
N.Nərimanov — Bahadır və Sona
Anar — Beşmərtəbəli evin altıncı mərtəbəsi||Diqqət!
• Əsəri janrı ilə bağla: poema, dram, komediya, opera.
• Dövr və cərəyanı da yadda saxla.
• Əsərin əsas ideyasını öz sözünlə ifadə et.`,
};

export const RIY_DERS: Record<string, string> = {
  topla: `Toplama ədədləri birləşdirir, çıxma götürür. Onlar bir-birinin tərsidir.

45 + 27 = 72, deməli 72 − 27 = 45.
Çoxrəqəmli ədədləri sütunla topla: vahid altında vahid, onluq altında onluq.||Diqqət!
• Mənfi ədədlərdə işarələrə fikir ver: −3 + 5 = 2.
• Hesabladıqdan sonra tərs əməliyyatla yoxla.`,
  vurma: `Vurma təkrar toplamadır: 3 × 4 = 3+3+3+3 = 12. Bölmə vurmanın tərsidir: 12 ÷ 4 = 3, çünki 3 × 4 = 12.

Vurma cədvəlini bilmək bütün riyaziyyatın əsasıdır.||Diqqət!
• Yerini dəyişəndə nəticə dəyişmir: 3×4 = 4×3.
• Sıfıra vurma sıfır edir, 1-ə vurma ədədi dəyişmir.
• Sıfıra bölmək olmaz.`,
  ebob: `ƏBOB — iki ədədi bölən ən böyük ədəddir.

12 və 18: 12-nin bölənləri 1, 2, 3, 4, 6, 12; 18-in bölənləri 1, 2, 3, 6, 9, 18. Ortaq ən böyük: 6.
ƏBOB(12, 18) = 6.||Diqqət!
• Əvvəl hər iki ədədin bölənlərini yaz.
• Kəsri sadələşdirmək üçün ƏBOB-dan istifadə olunur.`,
  kesr: `Kəsr bütövün hissəsidir: 3/4 — bütövü 4 hissəyə böl, 3-nü götür. Surət (üstdə) neçə hissə götürdüyünü, məxrəc (altda) bütövün neçə hissəyə bölündüyünü göstərir.

2/7 + 3/7 = 5/7 (məxrəc eyni olanda surətlər toplanır).||Diqqət!
• Məxrəclər fərqlidirsə, əvvəl ortaq məxrəcə gətir.
• Məxrəc dəyişmir, yalnız surətlər toplanır.`,
  onluq: `Onluq kəsr vergüllə yazılır: 0,5 = 5/10 = 1/2. Vergüldən sonra onda, yüzdə, mində bir gəlir.

2,3 + 1,4 = 3,7. Toplayanda vergülü vergülün altına yaz.||Diqqət!
• Vergülü qoru: 0,5 + 0,25 = 0,75.
• 0,5 = 0,50 — sondakı sıfırlar qiyməti dəyişmir.`,
  faiz: `Faiz yüzdə bir hissədir: 1% = 1/100.

50% = yarısı, 25% = dörddə biri, 10% = onda biri.
80-in 25%-i: 80 × 25 ÷ 100 = 20.

Addımlar: 1) faizi kəsrə çevir (25% = 25/100); 2) ədədə vur. Məs: 200-ün 15%-i = 200 × 15 ÷ 100 = 30. Tərsinə: 30 ədədin 15%-idirsə, ədəd 30 ÷ 15 × 100 = 200.||Diqqət!
• Faizi kəsrə çevir: 20% = 20/100 = 1/5.
• 100% = bütöv.`,
  tenlik: `Tənlikdə bilinməyən (x) tapılır. Məqsəd x-i tək qoymaqdır.

3x + 5 = 20 → 3x = 15 → x = 5.
Əvvəl sabiti o biri tərəfə keçir (işarəsi dəyişir), sonra əmsala böl.||Diqqət!
• Tənliyin hər iki tərəfinə eyni əməliyyat tətbiq olunur.
• Cavabı tənlikdə yoxla: 3·5 + 5 = 20 ✓.`,
  kvtenlik: `Kvadrat tənlik: ax² + bx + c = 0. Sadə hal: x² − Sx + P = 0 tənliyinin kökləri cəmi S, hasili P olan iki ədəddir (Vyet teoremi).

x² − 7x + 12 = 0: cəmi 7, hasili 12 → 3 və 4.||Diqqət!
• Diskriminant D = b² − 4ac. D > 0 — iki kök, D = 0 — bir kök, D < 0 — kök yoxdur.
• Kökləri tənlikdə yoxla.`,
  kok: `Kvadrat kök: √49 = 7, çünki 7 × 7 = 49. Kök kvadrata yüksəltmənin tərsidir.

Öyrənməli kvadratlar: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 225.||Diqqət!
• √a · √a = a.
• Mənfi ədədin həqiqi kvadrat kökü yoxdur.`,
  pif: `Düzbucaqlı üçbucaqda: a² + b² = c² (c — hipotenuz, ən uzun tərəf).

Katetlər 3 və 4 olsa: 9 + 16 = 25, hipotenuz = 5.
Məşhur üçlülər: 3-4-5, 5-12-13, 8-15-17, 6-8-10.||Diqqət!
• Yalnız düzbucaqlı üçbucaqda işləyir.
• Hipotenuz düz bucağın qarşısındakı tərəfdir.`,
  fiqur: `Düzbucaqlının sahəsi S = a·b, perimetri P = 2(a + b).

Tərəfləri 5 və 3: S = 15, P = 16.
Kvadratda a = b: S = a², P = 4a.

Addımlar: 1) fiqurun növünü müəyyən et; 2) uyğun düsturu seç; 3) ölçüləri eyni vahidə gətirib hesabla. Məs: tərəfləri 8 sm və 5 sm olan düzbucaqlının sahəsi 8 × 5 = 40 sm², perimetri 2 × 13 = 26 sm.||Diqqət!
• Sahə — kvadrat vahidlə (sm²), perimetr — uzunluq vahidi ilə (sm).
• Perimetr bütün tərəflərin cəmidir.`,
  funksiya: `Funksiya hər x üçün bir y verən qaydadır: y = f(x).

f(x) = 2x + 1 olarsa: f(3) = 2·3 + 1 = 7.
x-ə qiymət verib y-i tapırıq.

Nümunə: f(x) = x² + 1 üçün f(3) = 3² + 1 = 10, f(−2) = (−2)² + 1 = 5. Xətti funksiya y = kx + b düz xətt, kvadrat funksiya y = ax² + bx + c parabola qrafiki verir. Qiymətlər cədvəli qurub nöqtələri birləşdirmək olar.||Diqqət!
• Hər x-ə yalnız bir y uyğundur.
• Qrafikdə x oxu üfüqi, y oxu şaquli olur.`,
  prog: `Ədədi silsilədə hər hədd əvvəlkindən eyni d qədər fərqlənir (d — fərq).

aₙ = a₁ + (n − 1)·d.
2, 5, 8, 11, ... : a₁ = 2, d = 3, a₁₀ = 2 + 9·3 = 29.

Nümunə: 4, 7, 10, 13, ... silsiləsində a₁ = 4, d = 3. 8-ci hədd: a₈ = 4 + 7·3 = 25. İlk n həddin cəmi: Sₙ = (a₁ + aₙ)·n/2; ilk 8 hədd: (4 + 25)·8/2 = 116.||Diqqət!
• Fərq d = a₂ − a₁.
• n-ci həddi tapanda (n − 1) vurulur.`,
  tore: `Törəmə funksiyanın dəyişmə sürətini göstərir.

(xⁿ)′ = n·xⁿ⁻¹; (axⁿ)′ = a·n·xⁿ⁻¹; sabitin törəməsi 0.
f(x) = 3x² → f′(x) = 6x → f′(2) = 12.

Nümunə: f(x) = 5x³ → f′(x) = 15x². f(x) = x² + 4x → f′(x) = 2x + 4. Cəmin törəməsi hədlərin törəmələrinin cəmidir. f′(x) funksiyanın qrafikinə toxunanın meylini verir.||Diqqət!
• Əvvəl dərəcəni əmsala vur, sonra dərəcəni 1 azalt.
• (x)′ = 1, (c)′ = 0.`,
  nisbet: `Nisbət iki ədədin bölməsidir: a : b. Mütənasiblik iki nisbətin bərabərliyidir: a/b = c/d.

2/3 = x/12 → x = 2·12/3 = 8.
Çarpaz vurma: a·d = b·c.

Məsələ: 3 kitab 12 manatdırsa, 5 kitab neçə manatdır? 3/12 = 5/x → x = 12·5/3 = 20 manat. Əvvəl bir kitabın qiymətini də tapa bilərsən: 12 ÷ 3 = 4, 4 × 5 = 20.||Diqqət!
• Hər iki nisbətdə vahidlər eyni olmalıdır.
• Nisbəti sadələşdir: 6 : 9 = 2 : 3.`,
  bucaq: `Bucaq dərəcə ilə ölçülür. Üçbucağın daxili bucaqlarının cəmi 180°, düz bucaq 90°, açıq bucaq 180°.

İki bucaq 50° və 60° olsa, üçüncü: 180 − 50 − 60 = 70°.||Diqqət!
• Kəskin < 90°, kor > 90° (180°-dən kiçik).
• Qonşu bucaqların cəmi 180°.`,
  stat: `Orta qiymət = ədədlərin cəmi ÷ say.

4, 6, 8, 10, 12: cəmi 40, say 5 → orta = 8.
Median — sıralanmış ədədlərin ortadakı, moda — ən çox təkrarlanan ədəddir.||Diqqət!
• Median üçün əvvəl ədədləri sırala.
• Orta qiymət ən kiçik və ən böyük ədəd arasında yerləşir.`,
  coxhedli: `Çoxhədli dəyişənin müxtəlif qüvvətlərinin cəmidir: x² + 3x + 2.

(x + a)(x + b) = x² + (a + b)x + ab.
(x + 2)(x + 3) = x² + 5x + 6.

Nümunə: (x + 4)(x + 1) = x² + x + 4x + 4 = x² + 5x + 4. Çıxarma halında: (x − 2)(x + 5) = x² + 3x − 10. Hər hədd digər mötərizənin hər həddi ilə vurulur.||Diqqət!
• Hər həddi digər mötərizədəki hər hədlə vur.
• Oxşar hədləri topla.`,
  beraber: `Bərabərsizlik tənlik kimi həll olunur: 2x + 1 > 7 → 2x > 6 → x > 3.

Mənfi ədədə vuranda və ya böləndə işarə dönür: −x > 2 → x < −2.

Nümunə: 3x − 2 ≤ 10 → 3x ≤ 12 → x ≤ 4. Cavab: x 4-ə bərabər və ya ondan kiçikdir. Rəqəm oxunda göstərəndə ≤ və ≥ ilə sərhəd nöqtəsi daxil edilir.||Diqqət!
• Cavab aralıq şəklində verilir.
• > sərhədi daxil etmir, ≥ daxil edir.`,
  oxsar: `Oxşar üçbucaqlarda müvafiq bucaqlar bərabər, müvafiq tərəflər mütənasibdir. Nisbət oxşarlıq əmsalı k adlanır.

k = 2, kiçik tərəf 5 olsa, böyük tərəf 5·2 = 10.||Diqqət!
• Müvafiq tərəfləri düzgün cütləşdir.
• Perimetrlər k dəfə, sahələr k² dəfə fərqlənir.`,
  trig: `Düzbucaqlı üçbucaqda: sin = qarşı kateti/hipotenuz, cos = yan kateti/hipotenuz, tg = qarşı/yan.

Cədvəl: sin30° = 1/2, cos60° = 1/2, sin90° = 1, cos0° = 1, tg45° = 1.||Diqqət!
• sin²x + cos²x = 1.
• 0°, 30°, 45°, 60°, 90° qiymətlərini əzbərlə.`,
  ehtimal: `Ehtimal = əlverişli hallar ÷ bütün hallar. 0 ilə 1 arasında olur.

Qutuda 3 qırmızı, 2 mavi kürə var: qırmızı çıxma ehtimalı 3/5.

Nümunə: zər atılır. Cüt ədəd (2, 4, 6) gəlmə ehtimalı 3/6 = 1/2. Hadisələr bir-birindən asılı olmayanda ehtimallar vurulur: iki dəfə 6 gəlmə ehtimalı 1/6 · 1/6 = 1/36.||Diqqət!
• Mümkün olmayan hadisənin ehtimalı 0, mütləq olanın 1-dir.
• Bütün hadisələrin ehtimalları cəmi 1-dir.`,
  log: `Loqarifma belə soruşur: bu ədədi almaq üçün əsası neçənci qüvvətə yüksəltmək lazımdır?

log_b a = n deməkdir ki, bⁿ = a.
log₂ 8 = 3, çünki 2³ = 8.
log₁₀ 100 = 2, çünki 10² = 100.
log₃ 81 = 4, çünki 3⁴ = 81.

Yəni loqarifma qüvvət göstəricisini tapır.||Diqqət!
• Əsas (b) və arqument (a) müsbət olmalıdır, əsas 1-ə bərabər ola bilməz.
• log_b 1 = 0, log_b b = 1.
• Cavabı yoxla: əsası tapdığın qüvvətə yüksəlt.`,
  komb: `Kombinatorika neçə müxtəlif üsul olduğunu sayır.

Sıralama: n şeyi cərgəyə düzməyin üsulları n! = 1·2·…·n. Məs: 4! = 24.
Seçmə: n nəfərdən 2 nəfər seçmək (sıra vacib deyil) n(n − 1)/2 üsulla olur. 5 nəfərdən 2: 5·4/2 = 10.
n nəfərdən 3 nəfər: n(n − 1)(n − 2)/6.||Diqqət!
• Sıra vacibdirsə — düzmə, vacib deyilsə — seçmə.
• 0! = 1.
• Əvvəl sualın nə tələb etdiyini müəyyən et.`,
  steryo: `Stereometriya fəza fiqurlarını öyrənir. Ən çox işlənən fiqurlar: kub və düzbucaqlı paralelepiped.

Düzbucaqlı paralelepipedin həcmi: V = a·b·c (uzunluq · en · hündürlük).
Kubun həcmi: V = a³.
Ölçüləri 2, 3 və 4 olan qutunun həcmi: 2·3·4 = 24 (kub vahid).||Diqqət!
• Həcm kub vahidlə (sm³), səth kvadrat vahidlə (sm²) ölçülür.
• Səth sahəsi: S = 2(ab + bc + ac).
• Bütün ölçülər eyni vahiddə olmalıdır.`,
  vektor: `Vektor həm uzunluğu, həm istiqaməti olan kəmiyyətdir. Koordinatları ilə verilir: a(x; y).

Cəm: (1; 2) + (3; 4) = (4; 6).
Vektorun uzunluğu: √(x² + y²).||Diqqət!
• Koordinatlar ayrı-ayrı toplanır.
• Fərq: (3; 4) − (1; 2) = (2; 2).`,
  integ: `İnteqral törəmənin tərsi əməliyyatdır və əyri altındakı sahəni hesablayır.

Yoxla: x²-in törəməsi 2x-dir, deməli ∫2x dx = x² + C.
Müəyyən inteqral: ∫₀³ 2x dx = [x²] = 3² − 0² = 9.
Sabit: ∫₀ᵏ a dx = a·k.||Diqqət!
• Yuxarı sərhədi qoy, aşağını çıx.
• Qeyri-müəyyən inteqralda + C yaz.
• ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C.`,
  limit: `Limit x müəyyən ədədə yaxınlaşanda ifadənin yaxınlaşdığı qiymətdir.

Sadə hal: lim (2x + 1), x→3 = 2·3 + 1 = 7.
0/0 çıxanda sadələşdirilir: lim (x² − 9)/(x − 3), x→3. Surəti (x − 3)(x + 3) kimi ayır, (x − 3)-ü ixtisar et: x + 3 → 6.||Diqqət!
• Əvvəl x-in yerinə birbaşa qoy.
• 0/0 çıxsa, vuruqlara ayırıb ixtisar et.
• Limit funksiyanın həmin nöqtədəki qiyməti olmaya bilər.`,
  abit: `Abituriyent təkrarı: riyaziyyatın müxtəlif mövzularından qarışıq suallar.

Strategiya: sualı oxu, mövzunu tap, düsturu yaz, hesabla, cavabı yoxla.

Əvvəlcə mövzunu tanı: tənlik, funksiya, həndəsə, ehtimal və ya silsilə. Sonra uyğun düsturu yaz. Hesabladıqdan sonra cavabı sualla müqayisə et: vahid, işarə və ədədin məntiqliyi.||Diqqət!
• Tələsmə, hesabı iki dəfə yoxla.
• Əvvəl asan sualları həll et.`,
};
