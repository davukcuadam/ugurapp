import type { Fəsil } from './types';
import type { G } from './riygen';
import { chapterFrom, r, sh } from './riygen';
import { ING_DERS, AZ_DERS } from './dersler';

type Gen = { izah: string; g: () => G; ex?: [string, string][] };
type Row = string[]; // [sual, düzgün, səhv1, səhv2, səhv3, izah?]
const pk = <T,>(a: T[]): T => a[r(0, a.length - 1)];
const tbl = (rows: Row[]) => (): G => { const x = pk(rows); return [x[0], x[1], [x[2], x[3], x[4]], x[5] || `Düzgün cavab: ${x[1]}`]; };
const nr = (c: number) => (c > 1 ? [c - 1, c + 1, c + 2] : [c + 1, c + 2, c + 3]).map(String);
const clean = (s: string) => { const a = s.split('→'); return a[a.length - 1].replace(/\s*\([^)]*\)/g, '').trim(); };
const fill = (stem: string, w: string) => clean(stem).replace('___', w);
// Cədvəl sətirlərindən 3 formatda sual: boşluq, "düzgün cümlə", "səhv cümlə"
const etbl = (rows: Row[]) => (): G => {
  const x = pk(rows), k = r(0, 9), izah = x[5] || `Düzgün cavab: ${x[1]}`;
  if (k < 5 || rows.length < 4) return [x[0], x[1], [x[2], x[3], x[4]], izah];
  if (k < 8) return ['Which sentence is correct?', fill(x[0], x[1]), [x[2], x[3], x[4]].map((d) => fill(x[0], d)), izah];
  const others = sh(rows.filter((y) => y !== x)).slice(0, 3);
  return ['Which sentence is NOT correct?', fill(x[0], pk([x[2], x[3], x[4]])), others.map((y) => fill(y[0], y[1])), izah];
};
const mix = (...gs: (() => G)[]) => () => pk(gs)();

/* ================= AZƏRBAYCAN DİLİ ================= */
const VOW = 'aıoueəiöü';
const vc = (w: string) => [...w.toLowerCase()].filter((c) => VOW.includes(c)).length;
const POS: Record<string, string[]> = {
  isim: ['kitab', 'qələm', 'məktəb', 'ağac', 'çiçək', 'stol', 'quş', 'şəhər', 'dəftər', 'müəllim'],
  sifət: ['böyük', 'kiçik', 'qırmızı', 'gözəl', 'yaxşı', 'uzun', 'soyuq', 'şirin', 'hündür', 'təzə'],
  feil: ['oxumaq', 'yazmaq', 'getmək', 'gəlmək', 'görmək', 'danışmaq', 'qaçmaq', 'yatmaq', 'işləmək'],
  əvəzlik: ['mən', 'sən', 'biz', 'siz', 'onlar', 'kim'],
  say: ['bir', 'iki', 'üç', 'beş', 'on', 'yüz', 'min', 'altmış'],
  zərf: ['dünən', 'sabah', 'indi', 'tezliklə', 'həmişə', 'bəzən', 'burada', 'orada'],
  qoşma: ['üçün', 'ilə', 'kimi', 'qədər', 'görə', 'haqqında'],
  bağlayıcı: ['və', 'amma', 'çünki', 'yaxud', 'lakin'],
  ədat: ['yalnız', 'hətta', 'təkcə', 'məgər', 'axı'],
  nida: ['vay', 'ah', 'aman', 'of', 'afərin'],
};
const CL = Object.keys(POS);
const posGen = (classes: string[]) => (): G => {
  const cls = pk(classes);
  const others = [...new Set([...sh(classes.filter((c) => c !== cls)), ...sh(CL.filter((c) => c !== cls))])];
  if (r(0, 1)) {
    const w = pk(POS[cls]);
    return [`"${w}" sözü hansı nitq hissəsidir?`, cls, others.slice(0, 3), `"${w}" — ${cls}.`];
  }
  const w = pk(POS[cls]);
  return [`Hansı söz "${cls}" nitq hissəsinə aiddir?`, w, others.slice(0, 3).map((c) => pk(POS[c])), `"${w}" — ${cls}.`];
};
const alph = (): G => {
  const k = r(0, 3);
  if (k === 0) return ['Azərbaycan əlifbasında neçə hərf var?', '32', ['30', '28', '34'], 'Əlifba 32 hərfdən ibarətdir: 9 sait, 23 samit.'];
  if (k === 1) return ['Azərbaycan dilində neçə sait hərf var?', '9', ['8', '10', '7'], 'Saitlər: a, ı, o, u, e, ə, i, ö, ü.'];
  if (k === 2) return ['Hansı hərf saitdir?', pk([...VOW]), sh([...'bdklmnrstzvyhcçşğq']).slice(0, 3), 'Saitlər: a, ı, o, u, e, ə, i, ö, ü.'];
  return ['Hansı hərf samitdir?', pk([...'bdklmnrstzvyhcçşğq']), sh([...VOW]).slice(0, 3), 'Saitlərdən başqa hərflər samitdir.'];
};
const WORDS = ['kitab', 'məktəb', 'ağac', 'çiçək', 'qələm', 'uşaq', 'Azərbaycan', 'müəllim', 'dəftər', 'televizor', 'kompüter', 'şagird', 'ana', 'vətən', 'balıq', 'kitabxana', 'yaşıl', 'pəncərə', 'dərs', 'dost', 'göz', 'gül', 'su', 'qız', 'oğlan', 'ailə'];
const heca = (): G => { const w = pk(WORDS), c = vc(w); return [`"${w}" sözündə neçə heca var?`, String(c), nr(c), 'Azərbaycan dilində sözdə neçə sait varsa, o qədər heca var.']; };
const fon = (): G => {
  const w = pk(WORDS), c = vc(w), n = w.length, k = r(0, 2);
  if (k === 0) return heca();
  if (k === 1) return [`"${w}" sözündə neçə sait səs var?`, String(c), nr(c), 'Saitlər: a, ı, o, u, e, ə, i, ö, ü.'];
  return [`"${w}" sözündə neçə samit hərf var?`, String(n - c), nr(n - c), `${n} hərf − ${c} sait = ${n - c} samit.`];
};
const UN = ['', 'bir', 'iki', 'üç', 'dörd', 'beş', 'altı', 'yeddi', 'səkkiz', 'doqquz'];
const TN = ['', 'on', 'iyirmi', 'otuz', 'qırx', 'əlli', 'altmış', 'yetmiş', 'səksən', 'doxsan'];
const say = (): G => {
  const t = r(1, 9), u = r(1, 9), n = t * 10 + u, w = `${TN[t]} ${UN[u]}`;
  const t2 = t === 9 ? 8 : t + 1, u2 = u === 9 ? 8 : u + 1;
  if (r(0, 1)) return [`${n} ədədi sözlə necə yazılır?`, w, [`${TN[t2]} ${UN[u]}`, `${TN[t]} ${UN[u2]}`, `${UN[u]} ${TN[t]}`], `${n} = ${TN[t]} + ${UN[u]}`];
  return [`"${w}" neçədir?`, String(n), [String(t2 * 10 + u), String(t * 10 + u2), String(u * 10 + t)], `${TN[t]} = ${t * 10}, ${UN[u]} = ${u}`];
};
const VB = [['yazmaq', 'yazıram', 'yazdım', 'yazacağam'], ['oxumaq', 'oxuyuram', 'oxudum', 'oxuyacağam'], ['getmək', 'gedirəm', 'getdim', 'gedəcəyəm'], ['gəlmək', 'gəlirəm', 'gəldim', 'gələcəyəm'], ['görmək', 'görürəm', 'gördüm', 'görəcəyəm'], ['bilmək', 'bilirəm', 'bildim', 'biləcəyəm'], ['almaq', 'alıram', 'aldım', 'alacağam'], ['satmaq', 'satıram', 'satdım', 'satacağam'], ['işləmək', 'işləyirəm', 'işlədim', 'işləyəcəyəm'], ['yatmaq', 'yatıram', 'yatdım', 'yatacağam']];
const ZN = ['indiki zaman', 'keçmiş zaman', 'gələcək zaman'];
const zaman = (): G => {
  const v = pk(VB), k = r(0, 2);
  if (r(0, 1)) return [`"${v[k + 1]}" feili hansı zamandadır?`, ZN[k], [...ZN.filter((_, i) => i !== k), 'əmr şəkli'], `${v[0]} feilinin ${ZN[k]} forması: ${v[k + 1]}.`];
  const cue = ['İndi', 'Dünən', 'Sabah'][k];
  return [`${cue} mən ___ (${v[0]}).`, v[k + 1], [...v.slice(1).filter((_, i) => i !== k), v[0]], `${cue} sözü ${ZN[k]} bildirir.`];
};
const SENT = [['Ali kitab oxuyur.', 'Ali', 'oxuyur'], ['Uşaqlar bağda oynayır.', 'Uşaqlar', 'oynayır'], ['Anam çörək bişirdi.', 'Anam', 'bişirdi'], ['Quşlar uçur.', 'Quşlar', 'uçur'], ['Müəllim dərs deyir.', 'Müəllim', 'deyir'], ['Leyla məktəbə getdi.', 'Leyla', 'getdi'], ['Qardaşım şəkil çəkir.', 'Qardaşım', 'çəkir'], ['Kitab masanın üstündədir.', 'Kitab', 'üstündədir'], ['Çay axır.', 'Çay', 'axır'], ['Şagirdlər tapşırığı yazdılar.', 'Şagirdlər', 'yazdılar']];
const uzv = (): G => {
  const [s, m, x] = pk(SENT), ask = r(0, 1), c = ask ? x : m;
  const words = s.replace('.', '').split(' ');
  const pool = [...new Set([...words, ...SENT.map((z) => z[ask ? 2 : 1]), ...SENT.map((z) => z[0].split(' ')[0])])].filter((w) => w !== c);
  return [`"${s}" cümləsində ${ask ? 'xəbər' : 'mübtəda'} hansıdır?`, c, sh(pool).slice(0, 3), ask ? 'Xəbər mübtədanın hərəkətini və ya halını bildirir.' : 'Mübtəda "kim?", "nə?" suallarına cavab verir.'];
};
const CN = [['Bu gün hava günəşlidir.', 'nəqli'], ['Sən nə oxuyursan?', 'sual'], ['Nə gözəl gündür!', 'nida'], ['Kitabı stolun üstünə qoy.', 'əmr'], ['Mən məktəbə gedirəm.', 'nəqli'], ['Sən hara gedirsən?', 'sual'], ['Afərin, çox yaxşı!', 'nida'], ['Dərsini oxu.', 'əmr']];
const CT = ['nəqli', 'sual', 'əmr', 'nida'];
const cnov = (): G => { const [s, t] = pk(CN); return [`"${s}" cümləsi məqsədinə görə hansı cümlədir?`, `${t} cümlə`, CT.filter((x) => x !== t).map((x) => `${x} cümlə`), 'Nəqli (.), sual (?), əmr (əmr/xahiş), nida (!) cümlələri.']; };
const durgu = (): G => {
  const [s, t] = pk(CN), end = { nəqli: 'nöqtə (.)', sual: 'sual işarəsi (?)', nida: 'nida işarəsi (!)', əmr: 'nöqtə (.)' }[t] as string;
  return [`"${s.replace(/[.?!]$/, '')}" cümləsinin sonunda hansı durğu işarəsi qoyulur?`, end, ['nöqtə (.)', 'sual işarəsi (?)', 'nida işarəsi (!)', 'vergül (,)'].filter((x) => x !== end).slice(0, 3), 'Nəqli və əmr cümləsinin sonunda nöqtə, sualda sual, nidada nida işarəsi qoyulur.'];
};
const orf = mix(tbl([
  ['Hansı söz düzgün yazılıb?', 'müəllim', 'müəlim', 'muəllim', 'müellim'], ['Hansı söz düzgün yazılıb?', 'şagird', 'şagrid', 'şagirt', 'shagird'],
  ['Hansı söz düzgün yazılıb?', 'dərs', 'ders', 'dərz', 'dərrs'], ['Hansı söz düzgün yazılıb?', 'Azərbaycan', 'Azərbeycan', 'Azərbayjan', 'Azerbaycan'],
  ['Hansı söz düzgün yazılıb?', 'məktəb', 'məktəp', 'mektəb', 'məktəbb'], ['Hansı söz düzgün yazılıb?', 'kitab', 'kitap', 'kitabb', 'qitab'],
  ['Hansı söz düzgün yazılıb?', 'uşaq', 'uşak', 'uşağ', 'uşaqq'], ['Hansı söz düzgün yazılıb?', 'ağac', 'ağaç', 'agac', 'ağaj'],
  ['Hansı söz düzgün yazılıb?', 'gözəl', 'güzəl', 'gözal', 'gözel'], ['Hansı söz düzgün yazılıb?', 'yaxşı', 'yahşı', 'yaxşi', 'yaxşy'],
  ['Hansı cümlə düzgün yazılıb?', 'Mən Bakıda yaşayıram.', 'mən bakıda yaşayıram.', 'Mən bakıda yaşayıram.', 'mən Bakıda yaşayıram.', 'Cümlə böyük hərflə başlayır, şəhər adları da böyük hərflə yazılır.'],
  ['Hansı cümlə düzgün yazılıb?', 'Aysel Gəncəyə getdi.', 'aysel gəncəyə getdi.', 'Aysel gəncəyə getdi.', 'aysel Gəncəyə getdi.', 'Xüsusi adlar böyük hərflə yazılır.'],
  ['Hansı cümlə düzgün yazılıb?', 'Biz Azərbaycanda yaşayırıq.', 'biz azərbaycanda yaşayırıq.', 'Biz azərbaycanda yaşayırıq.', 'biz Azərbaycanda yaşayırıq.', 'Ölkə adı böyük hərflə yazılır.'],
]));
const PL: [string, string][] = [['kitab', 'lar'], ['dəftər', 'lər'], ['qələm', 'lər'], ['balıq', 'lar'], ['göz', 'lər'], ['gül', 'lər'], ['ev', 'lər'], ['ağac', 'lar'], ['məktəb', 'lər'], ['uşaq', 'lar'], ['şagird', 'lər'], ['qapı', 'lar'], ['pəncərə', 'lər'], ['dost', 'lar'], ['yol', 'lar'], ['quş', 'lar'], ['şəhər', 'lər']];
const cem = (): G => { const [w, s] = pk(PL), o = s === 'lar' ? 'lər' : 'lar'; return [`"${w}" sözünün cəm forması hansıdır?`, w + s, [w + o, w + 's', w + s + s], 'Son saiti qalın olan sözə -lar, incə olana -lər artırılır.']; };
const AN: [string, string][] = [['böyük', 'kiçik'], ['uzun', 'qısa'], ['isti', 'soyuq'], ['yaxşı', 'pis'], ['işıqlı', 'qaranlıq'], ['sevinc', 'kədər'], ['dost', 'düşmən'], ['gec', 'tez'], ['qalın', 'nazik'], ['şirin', 'acı'], ['təmiz', 'çirkli']];
const SY: [string, string][] = [['gözəl', 'göyçək'], ['dost', 'yoldaş'], ['vətən', 'yurd'], ['igid', 'qəhrəman']];
const leks = (): G => {
  if (r(0, 2)) { const i = r(0, AN.length - 1), f = r(0, 1), c = AN[i][1 - f]; return [`"${AN[i][f]}" sözünün əks mənalısı (antonimi) hansıdır?`, c, sh(AN.filter((_, j) => j !== i).map((z) => z[r(0, 1)])).slice(0, 3), `${AN[i][0]} ↔ ${AN[i][1]}`]; }
  const i = r(0, SY.length - 1), c = SY[i][1];
  return [`"${SY[i][0]}" sözünün sinonimi (yaxın mənalısı) hansıdır?`, c, sh(AN.map((z) => z[0])).filter((x) => x !== SY[i][0]).slice(0, 3), `${SY[i][0]} ≈ ${c}`];
};
const synt = mix(uzv, cnov);
const AZG: Record<string, Gen> = {
  ses: { izah: 'Azərbaycan əlifbasında 32 hərf var: 9 sait (a, ı, o, u, e, ə, i, ö, ü) və 23 samit.', g: alph },
  heca: { izah: 'Azərbaycan dilində sözdə neçə sait varsa, o qədər heca olur. Məs: kitab → ki-tab (2 heca).', g: heca, ex: [['kitab', '2 heca'], ['dərs', '1 heca']] },
  fon: { izah: 'Fonetik təhlildə sözün hərflərini, saitlərini, samitlərini və hecalarını sayırıq.', g: fon },
  isim: { izah: 'İsim canlı və cansız əşyaların adını bildirir: kitab, quş, şəhər.', g: posGen(['isim', 'sifət', 'feil']) },
  sifət: { izah: 'Sifət əşyanın əlamətini bildirir: böyük ev, qırmızı alma.', g: posGen(['sifət', 'isim', 'feil']) },
  feil: { izah: 'Feil iş, hərəkət və ya hal bildirir: oxumaq, yazmaq, getmək.', g: posGen(['feil', 'isim', 'sifət']) },
  əvəz: { izah: 'Əvəzlik isim, sifət və ya sayı əvəz edir: mən, sən, o, biz, siz, onlar.', g: posGen(['əvəzlik', 'isim', 'say', 'sifət']) },
  say: { izah: 'Say miqdar bildirir. 10 = on, 20 = iyirmi, 30 = otuz. 25 = iyirmi beş.', g: say },
  zərf: { izah: 'Zərf hərəkətin zamanını, yerini və ya tərzini bildirir: dünən, burada, həmişə.', g: posGen(['zərf', 'isim', 'sifət', 'feil']) },
  zaman: { izah: 'Feilin 3 zamanı var: indiki (yazıram), keçmiş (yazdım), gələcək (yazacağam).', g: zaman },
  uzv: { izah: 'Mübtəda "kim?" "nə?" sualına cavab verir, xəbər onun nə etdiyini bildirir. Ali kitab oxuyur: Ali — mübtəda, oxuyur — xəbər.', g: uzv },
  durğu: { izah: 'Nəqli cümlənin sonunda nöqtə (.), sual cümləsinin sonunda sual işarəsi (?), nida cümləsinin sonunda nida işarəsi (!) qoyulur.', g: durgu },
  orf: { izah: 'Sözləri düzgün yazmaq üçün qaydaları bil: xüsusi adlar və cümlənin ilk sözü böyük hərflə yazılır.', g: orf },
  orfdur: { izah: 'Düzgün yazı və durğu işarələri birlikdə təkrarlanır.', g: mix(orf, durgu) },
  qosma: { izah: 'Qoşma sözlər arasında əlaqə yaradır (üçün, ilə, kimi). Bağlayıcı cümlə üzvlərini bağlayır (və, amma, çünki).', g: posGen(['qoşma', 'bağlayıcı', 'isim', 'ədat']) },
  ədat: { izah: 'Ədat sözə əlavə məna verir (yalnız, hətta). Nida hiss-həyəcan bildirir (vay, afərin).', g: posGen(['ədat', 'nida', 'bağlayıcı', 'qoşma']) },
  leks: { izah: 'Antonim əks mənalı (böyük–kiçik), sinonim yaxın mənalı (gözəl–göyçək) sözlərdir.', g: leks },
  synt: { izah: 'Cümlə məqsədinə görə nəqli, sual, əmr və nida olur. Cümlənin əsas üzvləri mübtəda və xəbərdir.', g: synt },
  morf: { izah: 'Nitq hissələri, cəm şəkilçisi və feilin zamanları təkrarlanır.', g: mix(posGen(CL), cem, zaman) },
  abit: { izah: 'Qarışıq təkrar: fonetika, morfologiya, sintaksis və orfoqrafiya.', g: mix(fon, posGen(CL), cem, zaman, uzv, cnov, orf, leks, say) },
};
const AZK: [string[], string][] = [
  [['abituriyent dil'], 'abit'], [['orfoqrafiya və durğu'], 'orfdur'], [['səs və hərf'], 'ses'], [['heca'], 'heca'], [['fonetik'], 'fon'],
  [['isim giriş'], 'isim'], [['sifət'], 'sifət'], [['feil giriş'], 'feil'], [['əvəzlik'], 'əvəz'], [['feilin zamanları', 'feil formaları'], 'zaman'],
  [['zərf'], 'zərf'], [['cümlə üzvləri'], 'uzv'], [['durğu'], 'durğu'], [['orfoqrafiya'], 'orf'], [['qoşma'], 'qosma'], [['ədat'], 'ədat'],
  [['leksika'], 'leks'], [['cümlə quruluşu', 'sintaksis'], 'synt'], [['morfologiya'], 'morf'],
];

/* ================= İNGİLİS DİLİ ================= */
const pk2 = pk;
const SUBJ = ['I', 'He', 'She', 'We', 'They', 'You', 'My brother', 'The children', 'The cat'];
const beOf = (s: string) => (s === 'I' ? 'am' : ['He', 'She', 'My brother', 'The cat'].includes(s) ? 'is' : 'are');
const VING: [string, string][] = [['watch', 'watching'], ['cook', 'cooking'], ['listen', 'listening'], ['sing', 'singing'], ['write', 'writing'], ['run', 'running'], ['swim', 'swimming'], ['make', 'making'], ['sit', 'sitting'], ['study', 'studying'], ['eat', 'eating']];
const SPELL: [string, string][] = [['write', 'writing'], ['run', 'running'], ['swim', 'swimming'], ['make', 'making'], ['sit', 'sitting'], ['dance', 'dancing']];
const prescont = (): G => {
  if (r(0, 3) === 0) { const [v, ing] = pk(SPELL); return [`What is the -ing form of "${v}"?`, ing, [`${v}ing`, `${v}ed`, `${v}s`], 'Qısa saitdən sonra samit ikiləşir (run → running); -e düşür (make → making).']; }
  const s = pk(SUBJ), b = beOf(s), [v, ing] = pk(VING);
  return [`${s} ___ (${v}) now.`, `${b} ${ing}`, [`${b} ${v}`, `${b === 'are' ? 'is' : 'are'} ${ing}`, `${v}s`], 'am/is/are + V-ing'];
};
const NP: [string, string][] = [['a book', 'is'], ['two cats', 'are'], ['a table', 'is'], ['five chairs', 'are'], ['some water', 'is'], ['three apples', 'are'], ['a pen', 'is'], ['many students', 'are'], ['an egg', 'is'], ['ten pupils', 'are'], ['some milk', 'is'], ['four windows', 'are']];
const thereis = (): G => { const [n, b] = pk(NP); return [`There ___ ${n} in the room.`, b, [b === 'is' ? 'are' : 'is', 'am', 'be'], 'Tək və hesablanmayan: there is. Cəm: there are.']; };
const someany = etbl([['I have ___ apples.', 'some', 'any', 'a', 'an'], ['Is there ___ bread?', 'any', 'a', 'an', 'many'], ["There isn't ___ sugar.", 'any', 'some', 'a', 'an'], ['She wants ___ water.', 'some', 'any', 'a', 'an'], ["We don't have ___ eggs.", 'any', 'some', 'a', 'an'], ['Would you like ___ tea?', 'some', 'any', 'an', 'many'], ['Are there ___ students in the class?', 'any', 'a', 'an', 'much'], ['I need ___ help.', 'some', 'any', 'a', 'an']]);
const CNT = ['apples', 'books', 'friends', 'cars', 'students', 'pencils', 'eggs'], UNC = ['water', 'milk', 'money', 'time', 'sugar', 'rice', 'bread'];
const muchmany = (): G => {
  const c = r(0, 1), n = c ? pk(CNT) : pk(UNC), a = c ? 'many' : 'much';
  return [r(0, 1) ? `How ___ ${n} do you have?` : `There aren't ___ ${n}.`.replace("aren't", c ? "aren't" : "isn't"), a, [c ? 'much' : 'many', 'a', 'an'], 'Hesablanan → many; hesablanmayan → much.'];
};
const prep = etbl([["I get up ___ 7 o'clock.", 'at', 'in', 'on', 'to'], ['The lesson starts ___ Monday.', 'on', 'in', 'at', 'to'], ['My birthday is ___ July.', 'in', 'on', 'at', 'to'], ['We go to school ___ the morning.', 'in', 'on', 'at', 'to'], ['She was born ___ 2012.', 'in', 'on', 'at', 'to'], ['The cat is ___ the table.', 'on', 'to', 'of', 'from'], ['He is ___ school now.', 'at', 'on', 'to', 'of'], ['The book is ___ the bag.', 'in', 'at', 'to', 'of'], ['I sleep ___ night.', 'at', 'in', 'on', 'to'], ['Her party is ___ Saturday evening.', 'on', 'in', 'at', 'to'], ['They live ___ Baku.', 'in', 'on', 'at', 'to']]);
const poss = etbl([['This is the book of Ali. → This is ___ book.', "Ali's", 'Alis', "Alis'", 'Ali'], ['the toys of the children → the ___ toys', "children's", "childrens'", 'childrens', 'children'], ['the bags of the boys → the ___ bags', "boys'", "boy's", "boys's", 'boys'], ['the car of my father → my ___ car', "father's", 'fathers', "fathers'", 'father'], ['the cat of Nigar → ___ cat', "Nigar's", 'Nigars', "Nigars'", 'Nigar'], ['the room of the girls → the ___ room', "girls'", "girl's", "girls's", 'girls']]);
const ADJ = ['big', 'happy', 'red', 'tall', 'beautiful', 'cold', 'new', 'old'], NN = ['table', 'dog', 'city', 'girl', 'book', 'teacher'], VV = ['run', 'eat', 'sing', 'write', 'open', 'sleep'];
const adj = (): G => { const k = r(0, 2), P = [ADJ, NN, VV], N = ['an adjective', 'a noun', 'a verb'], c = pk(P[k]); const o = sh(P.filter((_, i) => i !== k).flat()).slice(0, 3); return [`Which word is ${N[k]}?`, c, o, k === 0 ? 'Adjective əşyanın əlamətini bildirir.' : k === 1 ? 'Noun əşyanın adıdır.' : 'Verb hərəkət bildirir.']; };
const CN_ = ['apple', 'book', 'chair', 'student', 'car', 'egg', 'pen'], UN_ = ['water', 'milk', 'rice', 'money', 'sugar', 'bread', 'information', 'advice', 'furniture'];
const countable = (): G => (r(0, 1) ? ['Which word is uncountable?', pk(UN_), sh(CN_).slice(0, 3), 'Hesablanmayan isimlərin cəmi və a/an-ı olmur.'] : ['Which word is countable?', pk(CN_), sh(UN_).slice(0, 3), 'Hesablanan isimləri saymaq olar: one apple, two apples.']);
const AD3: [string, string, string][] = [['tall', 'taller', 'tallest'], ['big', 'bigger', 'biggest'], ['happy', 'happier', 'happiest'], ['good', 'better', 'best'], ['bad', 'worse', 'worst'], ['beautiful', 'more beautiful', 'most beautiful'], ['expensive', 'more expensive', 'most expensive'], ['small', 'smaller', 'smallest'], ['hot', 'hotter', 'hottest'], ['easy', 'easier', 'easiest'], ['interesting', 'more interesting', 'most interesting']];
const comp = (): G => {
  const [p, c, s] = pk(AD3);
  if (r(0, 1)) return [`Ali is ___ than Vusal. (${p})`, c, [p, s, c.startsWith('more') ? `${p}er` : `more ${p}`], 'Müqayisə: qısa sifət + er; uzun sifət → more + sifət.'];
  return [`This is the ___ ${pk(['book', 'car', 'bag'])} in the shop. (${p})`, s, [p, c, s.startsWith('most') ? `${p}est` : `most ${p}`], 'Üstünlük: the + sifət + est / the most + sifət.'];
};
const goingto = (): G => {
  const s = pk(SUBJ), b = beOf(s), v = pk(['visit', 'watch', 'buy', 'cook', 'play']);
  return r(0, 1) ? [`${s} ___ going to ${v} tomorrow.`, b, [b === 'are' ? 'is' : 'are', 'be', 'will'], 'am/is/are + going to + V1'] : [`She is going to ___ (${v}) her friend.`, v, [`${v}s`, `${v}ing`, `${v}ed`], 'going to-dan sonra felin əsas forması gəlir.'];
};
const modal = etbl([['You ___ wear a seatbelt in a car. It is the law.', 'must', "mustn't", "shouldn't", "can't"], ["Students ___ run in the corridor. It is forbidden.", "mustn't", 'must', 'should', 'can'], ['You look ill. You ___ see a doctor.', 'should', "mustn't", "shouldn't", 'to'], ['You ___ drive without a licence. It is against the law.', "mustn't", 'must', 'should', 'can'], ['It is cold outside. You ___ wear a coat.', 'should', "mustn't", "shouldn't", 'to'], ['You ___ eat so much sugar. It is bad for your teeth.', "shouldn't", 'should', 'must', 'to'], ['Passengers ___ show their tickets. It is the rule.', 'must', "mustn't", "shouldn't", "can't"]]);
const ADV: [string, string][] = [['quick', 'quickly'], ['slow', 'slowly'], ['careful', 'carefully'], ['happy', 'happily'], ['good', 'well'], ['easy', 'easily'], ['loud', 'loudly'], ['bad', 'badly'], ['quiet', 'quietly']];
const adv = (): G => { const [a, b] = pk(ADV); return [`He works ___. (${a})`, b, [a, `${a}er`, `${a}ness`], 'Zərf feili izah edir: adətən sifət + ly (good → well).']; };
const IRR: [string, string][] = [['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['buy', 'bought'], ['have', 'had'], ['make', 'made'], ['take', 'took'], ['write', 'wrote'], ['come', 'came'], ['give', 'gave'], ['run', 'ran'], ['drink', 'drank'], ['play', 'played'], ['watch', 'watched'], ['study', 'studied'], ['stop', 'stopped'], ['visit', 'visited'], ['live', 'lived'], ['work', 'worked'], ['help', 'helped']];
const pastsimple = (): G => {
  const [b, p] = pk(IRR);
  return r(0, 2) ? [`Yesterday ${pk(['I', 'she', 'we', 'they', 'my father'])} ___ (${b}).`, p, [b, `${b}ing`, `${b}s`], 'Keçmiş sadə zaman: düzgün fel + ed, qeyri-düzgün felin 2-ci forması.'] : [`I didn't ___ (${b}) yesterday.`, b, [p, `${b}s`, `${b}ing`], "didn't-dən sonra felin əsas forması gəlir."];
};
const BP: [string, string][] = [['I', 'was'], ['He', 'was'], ['She', 'was'], ['We', 'were'], ['They', 'were'], ['You', 'were']];
const pastcont = (): G => { const [s, b] = pk(BP), [v, ing] = pk(VING.filter((x) => x[0] !== 'swim' && x[0] !== 'run')); return [`${s} ___ (${v}) ${pk(["at 5 o'clock", 'at 9 p.m.', 'when you called', 'at noon'])}.`, `${b} ${ing}`, [`${b === 'was' ? 'were' : 'was'} ${ing}`, `${b} ${v}`, ing], 'was/were + V-ing'];};
const V3: [string, string, string][] = [['go', 'went', 'gone'], ['see', 'saw', 'seen'], ['eat', 'ate', 'eaten'], ['do', 'did', 'done'], ['write', 'wrote', 'written'], ['take', 'took', 'taken'], ['break', 'broke', 'broken'], ['drink', 'drank', 'drunk'], ['give', 'gave', 'given'], ['begin', 'began', 'begun'], ['swim', 'swam', 'swum'], ['sing', 'sang', 'sung'], ['know', 'knew', 'known'], ['speak', 'spoke', 'spoken'], ['choose', 'chose', 'chosen']];
const presperf = (): G => {
  const [b, p2, p3] = pk(V3), s = pk(['I', 'You', 'We', 'They', 'He', 'She']), h = ['He', 'She'].includes(s) ? 'has' : 'have';
  return r(0, 1) ? [`${s} ${h} ___ (${b}) it before.`, p3, [b, p2, `${b}ing`], `${h} + V3: ${b} – ${p2} – ${p3}`] : [`${s} ___ already finished the work.`, h, [h === 'has' ? 'have' : 'has', 'is', 'did'], 'He/she/it → has, qalanlar → have.'];
};
const pastperf = (): G => (r(0, 1) ? (() => { const [b, p2, p3] = pk(V3); return [`When we arrived, she had ___ (${b}) already.`, p3, [b, p2, `${b}ing`], 'had + V3'] as G; })() : tbl([['When I arrived, the train ___ already left.', 'had', 'has', 'have', 'was'], ['She ___ finished her homework before dinner.', 'had', 'has', 'was', 'is'], ["By 8 o'clock they ___ already gone.", 'had', 'have', 'were', 'has']])());
const perfvspast = etbl([['I ___ my keys yesterday.', 'lost', 'have lost', 'lose', 'losing'], ['___ you ever eaten sushi?', 'Have', 'Were', 'Are', 'Is'], ['She ___ in Paris in 2019.', 'lived', 'has lived', 'lives', 'is living'], ['We ___ just finished lunch.', 'have', 'did', 'are', 'were'], ['He ___ here since Monday.', 'has been', 'was', 'is', 'were'], ['They ___ the film last night.', 'watched', 'have watched', 'watch', 'are watching']]);
const will = (): G => (r(0, 1) ? tbl([['I think it ___ rain tomorrow.', 'will', 'is', 'did', 'has'], ["Don't worry. I ___ help you.", 'will', 'am', 'did', 'has']])() : (() => { const [b, p2] = pk(V3); return [`He will ___ (${b}) tomorrow.`, b, [`${b}s`, `${b}ing`, p2], 'will + felin əsas forması'] as G; })());
const cond1 = etbl([['If it ___ tomorrow, we will stay at home.', 'rains', 'will rain', 'rained', 'would rain'], ['If you study hard, you ___ the exam.', 'will pass', 'would pass', 'passed', 'passing'], ['If she ___ me, I will tell her.', 'asks', 'will ask', 'asked', 'would ask'], ['We will be late if we ___ now.', "don't leave", "won't leave", "didn't leave", "wouldn't leave"], ['If I see him, I ___ him your message.', 'will give', 'would give', 'gave', 'giving'], ['If they ___ early, they will catch the bus.', 'leave', 'will leave', 'left', 'would leave'], ['If the weather is nice, we ___ a picnic.', 'will have', 'would have', 'had', 'having']].map((x) => [...x, 'Birinci şərt: If + indiki zaman, will + V1.']));
const cond2 = etbl([['If I ___ rich, I would buy a big house.', 'were', 'am', 'will be', 'would be'], ['If she ___ more, she would pass.', 'studied', 'studies', 'will study', 'would study'], ['I would travel if I ___ time.', 'had', 'have', 'will have', 'would have'], ['If he ___ here, he would help us.', 'were', 'is', 'will be', 'would be'], ['What would you do if you ___ a million dollars?', 'won', 'win', 'will win', 'would win'], ['If they ___ harder, they would succeed.', 'worked', 'work', 'will work', 'would work']].map((x) => [...x, 'İkinci şərt: If + keçmiş zaman, would + V1.']));
const cond3 = etbl([['If I ___ harder, I would have passed.', 'had studied', 'studied', 'would study', 'have studied'], ['She would have come if she ___ about it.', 'had known', 'knew', 'has known', 'would know'], ["If we ___ the bus, we wouldn't have been late.", "hadn't missed", "didn't miss", "haven't missed", "wouldn't miss"], ["If it hadn't rained, we ___ to the beach.", 'would have gone', 'would go', 'had gone', 'will go'], ['They ___ the match if they had played better.', 'would have won', 'would win', 'had won', 'will win']].map((x) => [...x, 'Üçüncü şərt: If + had + V3, would have + V3.']));
const mixedcond = etbl([['If I had studied medicine, I ___ a doctor now.', 'would be', 'would have been', 'will be', 'was'], ['If I had won the lottery, I ___ rich now.', 'would be', 'would have been', 'will be', 'am'], ['If we had left earlier, we ___ here now.', 'would be', 'would have been', 'will be', 'were'], ['If you had listened, you ___ the answer now.', 'would know', 'would have known', 'will know', 'knew']].map((x) => [...x, 'Qarışıq şərt: If + had + V3, would + V1 (indi nəticə).']));
const relative = etbl([['The man ___ lives next door is a doctor.', 'who', 'which', 'where', 'what'], ['This is the book ___ I bought yesterday.', 'which', 'who', 'where', 'whose'], ['That is the school ___ I studied.', 'where', 'who', 'which', 'whose'], ['The girl ___ is singing is my sister.', 'who', 'which', 'where', 'what'], ['I have a dog ___ likes bones.', 'which', 'who', 'where', 'whose'], ['This is the city ___ I was born.', 'where', 'who', 'which', 'whose']].map((x) => [...x, 'who — insan, which — əşya, where — yer.']));
const passive = etbl([['The Eiffel Tower ___ in 1889.', 'was built', 'built', 'is build', 'was build'], ['English ___ all over the world.', 'is spoken', 'speaks', 'is speak', 'speaking'], ['The letter ___ yesterday.', 'was written', 'wrote', 'was wrote', 'is write'], ['These cars ___ in Germany.', 'are made', 'make', 'are make', 'is made'], ['The room ___ every day.', 'is cleaned', 'cleans', 'is clean', 'are cleaned'], ['The cake ___ by my mother yesterday.', 'was baked', 'baked', 'was bake', 'is baked']].map((x) => [...x, 'Məchul növ: be + V3.']));
const advpassive = etbl([['People say that she is a genius. → She ___ to be a genius.', 'is said', 'says', 'said', 'is saying'], ['They believe he stole the money. → He ___ to have stolen the money.', 'is believed', 'believes', 'was believing', 'believed'], ['Someone must clean the room. → The room ___ cleaned.', 'must be', 'must', 'must been', 'must is'], ['They are building a bridge. → A bridge ___ built.', 'is being', 'is', 'has', 'is been'], ['I ___ my hair cut yesterday.', 'had', 'have', 'was', 'did']]);
const tooenough = etbl([['He is ___ tired to walk.', 'too', 'enough', 'much', 'many'], ['She is 20, so she is old ___ to drive a car.', 'enough', 'too', 'much', 'many'], ['The tea is ___ hot to drink. I will wait.', 'too', 'enough', 'much', 'many'], ['He is strong ___ to lift the box. He can do it.', 'enough', 'too', 'much', 'many'], ['It is ___ late to go out now. Stay at home.', 'too', 'enough', 'much', 'many']].map((x) => [...x, 'too + sifət + to: "həddindən artıq"; sifət + enough + to: "kifayət qədər".']));
const reported = etbl([['"He is late," she said. → She said that he ___ late.', 'was', 'is', 'will be', 'has been'], ['"I live in Baku," he said. → He said that he ___ in Baku.', 'lived', 'lives', 'will live', 'is living'], ['"I will call you," she said. → She said that she ___ call me.', 'would', 'will', 'is', 'did'], ['"We are playing," they said. → They said that they ___ playing.', 'were', 'are', 'will be', 'have been'], ['"I can help," he said. → He said that he ___ help.', 'could', 'can', 'will', 'is'], ['"I have seen it," she said. → She said that she ___ seen it.', 'had', 'has', 'have', 'was'], ['"I am tired," he said. → He said that he ___ tired.', 'was', 'is', 'will be', 'has been'], ['"I like pizza," she said. → She said that she ___ pizza.', 'liked', 'likes', 'will like', 'is liking'], ['"We will come," they said. → They said that they ___ come.', 'would', 'will', 'are', 'had'], ['"I can swim," he said. → He said that he ___ swim.', 'could', 'can', 'is', 'will'], ['"I have finished," she said. → She said that she ___ finished.', 'had', 'has', 'have', 'was'], ['"I am working," he said. → He said that he ___ working.', 'was', 'is', 'will be', 'has been']].map((x) => [...x, 'Dolayı nitqdə zaman bir pillə geri gedir.']));
const deduction = etbl([['The lights are on. They ___ be at home.', 'must', "can't", 'might not', "shouldn't"], ["She is on holiday in Spain. She ___ be at school now.", "can't", 'must', 'should', 'will'], ["I'm not sure where Ali is. He ___ be in the library.", 'might', 'must', "can't", "shouldn't"], ['He has just run a marathon. He ___ be tired.', 'must', "can't", "won't", "shouldn't"]].map((x) => [...x, 'must — demək olar ki əminik; can\'t — mümkün deyil; might — bəlkə.']));
const gerund = etbl([['I enjoy ___ (swim).', 'swimming', 'to swim', 'swim', 'swam'], ['She wants ___ (go) home.', 'to go', 'going', 'go', 'went'], ['He decided ___ (study) medicine.', 'to study', 'studying', 'study', 'studied'], ['They avoid ___ (eat) sweets.', 'eating', 'to eat', 'eat', 'ate'], ['We hope ___ (see) you soon.', 'to see', 'seeing', 'see', 'saw'], ['She finished ___ (write) the letter.', 'writing', 'to write', 'write', 'wrote'], ["I'm interested in ___ (learn) English.", 'learning', 'to learn', 'learn', 'learned'], ['He promised ___ (help) us.', 'to help', 'helping', 'help', 'helped'], ['He avoided ___ (answer) the question.', 'answering', 'to answer', 'answer', 'answered']].map((x) => [...x, 'enjoy/avoid/finish + V-ing; want/decide/hope/promise + to V.']));
const usedto = etbl([['When I was a child, I ___ play football every day.', 'used to', 'use to', 'was used to', 'am used to'], ["He ___ getting up early. It's not hard for him now.", 'is used to', 'used to', 'use to', 'was use to'], ['We ___ live in Gəncə, but now we live in Baku.', 'used to', 'use to', 'are used to', 'get used to'], ['Did you ___ smoke?', 'use to', 'used to', 'using to', 'be used to']].map((x) => [...x, 'used to + V1 — keçmiş vərdiş; be used to + V-ing — öyrəşmək.']));
const inversion = etbl([['Never have I ___ such a beautiful place. (see)', 'seen', 'saw', 'see', 'seeing'], ['Hardly ___ he arrived when it started to rain.', 'had', 'did', 'has', 'was'], ['Not only ___ she sing well, but she also dances.', 'does', 'do', 'is', 'has'], ['Rarely ___ he eat meat.', 'does', 'do', 'is', 'has'], ['Little ___ they know about the danger.', 'did', 'had', 'were', 'are'], ['No sooner ___ I sat down than the phone rang.', 'had', 'did', 'was', 'have'], ['It was Ali ___ broke the window.', 'who', 'which', 'whom', 'whose'], ['What I need ___ a rest.', 'is', 'are', 'be', 'am']].map((x) => [...x, 'Mənfi/məhdudlaşdırıcı sözlər cümlənin əvvəlində gələndə köməkçi fel mübtədadan əvvəl gəlir.']));
const PV: [string, string][] = [['give up', 'stop trying'], ['look after', 'take care of'], ['run out of', 'have none left'], ['put off', 'postpone'], ['find out', 'discover'], ['call off', 'cancel'], ['take off', 'leave the ground (a plane)'], ['set up', 'establish'], ['bring up', 'raise a child'], ['turn down', 'refuse'], ['get up', 'leave your bed']];
const phrasal = (): G => { const i = r(0, PV.length - 1); return [`What does "${PV[i][0]}" mean?`, PV[i][1], sh(PV.filter((_, j) => j !== i).map((x) => x[1])).slice(0, 3), `${PV[i][0]} = ${PV[i][1]}`]; };
const subj = etbl([['I wish I ___ a bird.', 'were', 'am', 'will be', 'would be'], ['I wish I ___ taller.', 'were', 'am', 'will be', 'would be'], ['If only I ___ the answer!', 'knew', 'know', 'will know', 'would know'], ['I wish it ___ summer now.', 'were', 'is', 'will be', 'be'], ["It's high time we ___ home.", 'went', 'go', 'will go', 'going']].map((x) => [...x, 'wish / if only / it\'s high time + keçmiş zaman (indiki arzu üçün).']));
const advmodal = etbl([['You ___ have told me earlier. I was waiting for hours.', 'should', 'can', 'will', 'shall'], ["He ___ have left. His coat is still here.", "can't", 'will', 'shall', 'need'], ['She ___ have been very tired. She slept all day.', 'must', "can't", "shouldn't", "needn't"], ['I ___ have taken an umbrella. Now I am wet.', 'should', 'will', 'shall', 'can']].map((x) => [...x, 'must have — əminlik; can\'t have — mümkünsüzlük; should have — peşmançılıq.']));
const linking = tbl([['I was tired; ___, I kept working.', 'however', 'because', 'so', 'therefore'], ['It rained all day. ___, we stayed at home.', 'Therefore', 'However', 'Although', 'Despite'], ['___ it was cold, he went swimming.', 'Although', 'Because', 'Despite', 'However'], ["She failed ___ she didn't study.", 'because', 'although', 'however', 'despite'], ['He left early ___ he could catch the train.', 'so that', 'despite', 'however', 'although'], ['___ the rain, we played outside.', 'Despite', 'Although', 'Because', 'However'], ['I like tea, ___ my sister prefers coffee.', 'whereas', 'because', 'therefore', 'despite']]);
const wordform = etbl([['He is a very ___ person. (create)', 'creative', 'creation', 'creatively', 'creator'], ['Her ___ is amazing. (beautiful)', 'beauty', 'beautiful', 'beautifully', 'beautify'], ['He works ___. (care)', 'carefully', 'careful', 'care', 'careless'], ['The ___ of the show was great. (perform)', 'performance', 'performed', 'performs', 'performative'], ['It was an ___ story. (amaze)', 'amazing', 'amazement', 'amazingly', 'amaze'], ['She is very ___. (help)', 'helpful', 'helpfully', 'help', 'helpness'], ['His ___ made us angry. (rude)', 'rudeness', 'rudely', 'rude', 'rudest']]);

const ENG: Record<string, Gen> = {
  prescont: { izah: 'Hazırda baş verən hərəkət: am/is/are + V-ing. She is reading now.', g: prescont },
  thereis: { izah: 'There is + tək isim; There are + cəm isim.', g: thereis },
  someany: { izah: 'some — təsdiqdə; any — inkar və sualda.', g: someany },
  muchmany: { izah: 'many — hesablanan cəm isimlərlə; much — hesablanmayanlarla.', g: muchmany },
  prep: { izah: 'at — dəqiq vaxt/nöqtə (at 7), on — gün (on Monday), in — ay/il/səhər (in July).', g: prep },
  poss: { izah: "Mənsubiyyət: isim + 's (Ali's book). Cəm -s ilə bitəndə yalnız ' (boys' bags).", g: poss },
  adj: { izah: 'Adjective əşyanın əlamətini bildirir, noun-dan əvvəl gəlir: a red car.', g: adj },
  pastsimple: { izah: 'Keçmiş sadə zaman: düzgün fel + ed (played), qeyri-düzgün fel 2-ci forma (went).', g: pastsimple },
  pastcont: { izah: 'Keçmişdə davam edən hərəkət: was/were + V-ing.', g: pastcont },
  countable: { izah: 'Hesablanan isimlər (apple, book) və hesablanmayan isimlər (water, money).', g: countable },
  comp: { izah: 'Müqayisə: taller than; üstünlük: the tallest. Uzun sifətlər: more/most beautiful.', g: comp },
  goingto: { izah: 'Planlar: am/is/are + going to + V1.', g: goingto },
  modal: { izah: 'must — məcburiyyət; mustn\'t — qadağa; should — məsləhət.', g: modal },
  adv: { izah: 'Zərf feili izah edir: quick → quickly; good → well.', g: adv },
  presperf: { izah: 'Present Perfect: have/has + V3. I have seen it.', g: presperf },
  perfvspast: { izah: 'Dəqiq keçmiş vaxt (yesterday, in 2019) → Past Simple; vaxt göstərilmir/ever/just/since → Present Perfect.', g: perfvspast },
  will: { izah: 'Proqnoz və qərarlar: will + V1.', g: will },
  cond1: { izah: 'Birinci şərt: If + indiki zaman, will + V1.', g: cond1 },
  relative: { izah: 'who — insan, which — əşya, where — yer.', g: relative },
  passive: { izah: 'Məchul növ: be + V3. The window was broken.', g: passive },
  tooenough: { izah: 'too + sifət + to V; sifət + enough + to V.', g: tooenough },
  pastperf: { izah: 'Past Perfect: had + V3 — başqa keçmiş hərəkətdən əvvəl olan hərəkət.', g: pastperf },
  cond2: { izah: 'İkinci şərt: If + keçmiş zaman, would + V1.', g: cond2 },
  reported: { izah: 'Dolayı nitq: zaman bir pillə geri gedir (am → was, will → would).', g: reported },
  deduction: { izah: 'must be — əminik; can\'t be — mümkün deyil; might be — bəlkə.', g: deduction },
  gerund: { izah: 'enjoy/avoid/finish + V-ing; want/decide/hope + to V.', g: gerund },
  usedto: { izah: 'used to + V1 — keçmiş vərdiş; be used to + V-ing — öyrəşmək.', g: usedto },
  cond3: { izah: 'Üçüncü şərt: If + had + V3, would have + V3.', g: cond3 },
  mixedcond: { izah: 'Qarışıq şərt: If + had + V3, would + V1.', g: mixedcond },
  advpassive: { izah: 'Mürəkkəb məchul: It is said → He is said to...; must be + V3.', g: advpassive },
  inversion: { izah: 'Never, hardly, not only, little ilə başlayan cümlədə köməkçi fel mübtədadan əvvəl gəlir.', g: inversion },
  phrasal: { izah: 'Phrasal verb = fel + ədat, mənası dəyişir: give up = əl çəkmək.', g: phrasal },
  subj: { izah: 'wish / if only / it\'s high time + keçmiş zaman.', g: subj },
  advmodal: { izah: 'should have — peşmançılıq; must have — əminlik; can\'t have — mümkünsüzlük.', g: advmodal },
  linking: { izah: 'however — lakin, therefore — buna görə, although — baxmayaraq, because — çünki, despite + isim.', g: linking },
  wordform: { izah: 'Söz yaradıcılığı: create → creative → creation → creatively.', g: wordform },
};
ENG.mixedtenses = { izah: 'Müxtəlif zamanlar qarışıq təkrarlanır.', g: mix(prescont, pastsimple, presperf, pastcont, pastperf, will, cond1, passive) };
ENG.abit = { izah: 'Abituriyent təkrarı: bütün mövzulardan qarışıq suallar.', g: () => pk(Object.values(ENG).filter((x) => x !== ENG.abit))!.g() };
const ENK: [string[], string][] = [
  [['abituriyent'], 'abit'], [['perfect vs past'], 'perfvspast'], [['past perfect'], 'pastperf'], [['present perfect'], 'presperf'], [['present continuous'], 'prescont'], [['past continuous'], 'pastcont'], [['past simple'], 'pastsimple'],
  [['there is'], 'thereis'], [['some/any'], 'someany'], [['much/many'], 'muchmany'], [['preposition'], 'prep'], [['possessive'], 'poss'], [['adjectives'], 'adj'], [['countable'], 'countable'], [['comparatives'], 'comp'],
  [['going to'], 'goingto'], [['must/should'], 'modal'], [['adverbs'], 'adv'], [["will/won't"], 'will'], [['first conditional'], 'cond1'], [['second conditional'], 'cond2'], [['third conditional'], 'cond3'], [['mixed conditionals'], 'mixedcond'],
  [['relative'], 'relative'], [['advanced passive'], 'advpassive'], [['passive'], 'passive'], [['too/enough'], 'tooenough'], [['reported'], 'reported'], [['deduction'], 'deduction'], [['gerund'], 'gerund'], [['used to'], 'usedto'],
  [['inversion'], 'inversion'], [['phrasal'], 'phrasal'], [['mixed tenses'], 'mixedtenses'], [['subjunctive'], 'subj'], [['advanced modals'], 'advmodal'], [['linking'], 'linking'], [['word formation'], 'wordform'],
];


/* --- İNG üçün əlavə sətir və formatlar --- */
const LM: [string, string][] = [['however', 'lakin'], ['therefore', 'buna görə'], ['although', 'baxmayaraq ki'], ['because', 'çünki'], ['whereas', 'halbuki'], ['so that', '…-sin deyə'], ['moreover', 'üstəlik'], ['in addition', 'əlavə olaraq'], ['for example', 'məsələn'], ['finally', 'nəhayət'], ['as a result', 'nəticədə']];
const linkm = (): G => { const i = r(0, LM.length - 1); return r(0, 1) ? [`What does "${LM[i][0]}" mean?`, LM[i][1], sh(LM.filter((_, j) => j !== i).map((x) => x[1])).slice(0, 3), `${LM[i][0]} = ${LM[i][1]}`] : [`Which word means "${LM[i][1]}"?`, LM[i][0], sh(LM.filter((_, j) => j !== i).map((x) => x[0])).slice(0, 3), `${LM[i][0]} = ${LM[i][1]}`]; };
const phr2 = (): G => { const i = r(0, PV.length - 1); return [`Which phrasal verb means "${PV[i][1]}"?`, PV[i][0], sh(PV.filter((_, j) => j !== i).map((x) => x[0])).slice(0, 3), `${PV[i][0]} = ${PV[i][1]}`]; };
ENG.linking.g = mix(linking, linkm, linkm);
ENG.phrasal.g = mix(phrasal, phr2);
ENG.thereis.g = etbl(NP.map(([n, b]) => [`There ___ ${n} in the room.`, b, b === 'is' ? 'are' : 'is', 'am', 'be']));
ENG.adv.g = etbl(ADV.map(([a, b]) => [`He works ___. (${a})`, b, a, `${a}ness`, `${a}ful`]));
ENG.countable.g = mix(countable, etbl([["I'd like ___ rice, please.", 'some', 'a', 'an', 'many'], ['She gave me ___ useful advice.', 'some', 'a', 'an', 'many'], ['How ___ money do you have?', 'much', 'many', 'a', 'few'], ['We bought ___ furniture yesterday.', 'some', 'a', 'many', 'an'], ['There are ___ eggs in the fridge.', 'some', 'a', 'an', 'much'], ['He ate ___ apple.', 'an', 'a', 'much', 'many']]));
ENG.will.g = mix(will, etbl([['I think it ___ rain tomorrow.', 'will', 'is', 'did', 'has'], ["Don't worry. I ___ help you.", 'will', 'am', 'did', 'has'], ['It ___ be sunny tomorrow, I think.', 'will', 'is', 'did', 'has'], ['I ___ call you tonight.', 'will', 'am', 'did', 'is'], ['Perhaps they ___ come to the party.', 'will', 'are', 'to', 'be'], ['She ___ be 18 next year.', 'will', 'is', 'to', 'does']]));
ENG.pastperf.g = mix(pastperf, etbl([['When I arrived, the train ___ already left.', 'had', 'has', 'have', 'was'], ['She ___ finished her homework before dinner.', 'had', 'has', 'was', 'is'], ["By 8 o'clock they ___ already gone.", 'had', 'have', 'were', 'has'], ['He ___ never seen snow before he came here.', 'had', 'has', 'have', 'is']]));

/* --- Azərbaycan dili: yeni mövzular (əl ilə yazılmış sətirlər) --- */
const MURS: [string, string][] = [['Yağış yağdı, biz evdə qaldıq.', 'tabesiz'], ['Günəş çıxdı və hava isindi.', 'tabesiz'], ['Mən oxuyuram, qardaşım isə yazır.', 'tabesiz'], ['Hava soyuq idi, amma biz gəzməyə çıxdıq.', 'tabesiz'], ['Çünki hava soyuq idi, biz evdə qaldıq.', 'tabeli'], ['Əgər çalışsan, uğur qazanarsan.', 'tabeli'], ['Mən bilirəm ki, sən haqlısan.', 'tabeli'], ['Biz bilirik ki, Bakı gözəl şəhərdir.', 'tabeli'], ['Biz parkda gəzirik.', 'sadə'], ['Uşaqlar məktəbə getdi.', 'sadə']];
const MN: Record<string, string> = { tabesiz: 'tabesiz mürəkkəb cümlə', tabeli: 'tabeli mürəkkəb cümlə', sadə: 'sadə cümlə' };
const mur = (): G => { const [s, t] = pk(MURS); return [`"${s}" cümləsi hansı cümlədir?`, MN[t], [...Object.values(MN).filter((x) => x !== MN[t]), 'nida cümləsi'], 'Bir xəbər — sadə; bərabər hissələr — tabesiz; asılı hissə (çünki, əgər, ki) — tabeli.']; };
const BUD: [string, string][] = [['Mən evdə qaldım, çünki xəstə idim.', 'səbəb'], ['Çünki hava soyuq idi, biz evdə qaldıq.', 'səbəb'], ['Əgər çalışsan, uğur qazanarsan.', 'şərt'], ['Əgər yağış yağsa, biz evdə qalarıq.', 'şərt'], ['Mən oxuyuram ki, həkim olum.', 'məqsəd'], ['Çalışıram ki, imtahandan keçim.', 'məqsəd'], ['Mən bilirəm ki, sən haqlısan.', 'izah'], ['Müəllim dedi ki, sabah imtahan var.', 'izah']];
const BN = ['səbəb', 'şərt', 'məqsəd', 'izah'];
const budaq = (): G => { const [s, t] = pk(BUD); return [`"${s}" cümləsində budaq cümlənin növü hansıdır?`, `${t} budaq cümləsi`, BN.filter((x) => x !== t).map((x) => `${x} budaq cümləsi`), 'çünki — səbəb; əgər — şərt; "…ki, olum" — məqsəd; "bilirəm ki" — izah.']; };
const AW: [string, string][] = [['Leyli və Məcnun (poema)', 'Məhəmməd Füzuli'], ['Xəmsə', 'Nizami Gəncəvi'], ['Hacı Qara', 'Mirzə Fətəli Axundzadə'], ['Ölülər', 'Cəlil Məmmədquluzadə'], ['Hophopnamə', 'Mirzə Ələkbər Sabir'], ['Vaqif', 'Səməd Vurğun'], ['Şeyx Sənan', 'Hüseyn Cavid'], ['Arşın mal alan', 'Üzeyir Hacıbəyli'], ['Bahadır və Sona', 'Nəriman Nərimanov'], ['Beşmərtəbəli evin altıncı mərtəbəsi', 'Anar']];
const edeb = (): G => {
  const [w, a] = pk(AW), pool = [...new Set(AW.map((x) => x[1]))].filter((x) => x !== a);
  return r(0, 1) ? [`"${w}" əsərinin müəllifi kimdir?`, a, sh(pool).slice(0, 3), `${w} — ${a}`] : [`${a} hansı əsərin müəllifidir?`, w, sh(AW.filter((x) => x[1] !== a).map((x) => x[0])).slice(0, 3), `${w} — ${a}`];
};
const T = (q: string, c: string, a: string, b: string, d: string): Row => [q, c, a, b, d];
const BM = 'Xəmsə neçə poemadan ibarətdir?';
const MT: Row[] = [
  ['Arı çox çalışqan həşəratdır. O, səhərdən axşama qədər çiçəkdən çiçəyə uçur və bal hazırlayır. Arının zəhməti sayəsində biz dadlı bal yeyirik.\n\nMətn üçün ən uyğun başlıq hansıdır?', 'Çalışqan arı', 'Soyuq qış', 'Yeni məktəb', 'Dəniz səfəri'],
  ['Arı çox çalışqan həşəratdır. O, səhərdən axşama qədər çiçəkdən çiçəyə uçur və bal hazırlayır. Arının zəhməti sayəsində biz dadlı bal yeyirik.\n\nMətnin əsas fikri nədir?', 'Arı zəhmətkeşdir və bal verir', 'Arılar qorxaqdır', 'Bal zərərlidir', 'Çiçəklər qurudur'],
  ['Bakıda yay çox isti keçir. Uşaqlar çox vaxt dənizdə çimirlər. Axşamlar isə bulvarda gəzirlər.\n\nUşaqlar yayda harada çimirlər?', 'dənizdə', 'dağda', 'meşədə', 'bulvarda'],
  ['Bakıda yay çox isti keçir. Uşaqlar çox vaxt dənizdə çimirlər. Axşamlar isə bulvarda gəzirlər.\n\nMətn üçün ən uyğun başlıq hansıdır?', 'Bakıda yay', 'Qışda dağlar', 'Yeni kitab', 'Məktəb həyatı'],
  ['Nigar hər gün səhər tezdən qalxır. O, əvvəlcə üzünü yuyur, sonra səhər yeməyini yeyir. Daha sonra məktəbə yola düşür.\n\nNigar səhər yeməyindən sonra nə edir?', 'məktəbə yola düşür', 'yenidən yatır', 'üzünü yuyur', 'bulvarda gəzir'],
  ['Nigar hər gün səhər tezdən qalxır. O, əvvəlcə üzünü yuyur, sonra səhər yeməyini yeyir. Daha sonra məktəbə yola düşür.\n\nNigar ilk olaraq nə edir?', 'üzünü yuyur', 'səhər yeməyi yeyir', 'məktəbə gedir', 'televizora baxır'],
  ['Mətn neçə hissədən ibarət olur?', 'giriş, əsas hissə, yekun', 'yalnız giriş', 'yalnız yekun', 'hissəsi olmur'],
  ['Mətnin nədən bəhs etdiyini göstərən nədir?', 'mövzu', 'şəkilçi', 'heca', 'durğu işarəsi'],
];
const AZX: Record<string, Gen> = {
  mursint: { izah: '', g: mix(mur, budaq) },
  mur: { izah: '', g: mur },
  sozb: { izah: '', g: tbl([['"gözəl şəhər" birləşməsində əsas söz hansıdır?', 'şəhər', 'gözəl', 'hər ikisi', 'heç biri'], ['"kitab oxumaq" birləşməsində əsas söz hansıdır?', 'oxumaq', 'kitab', 'hər ikisi', 'heç biri'], ['"məktəb çantası" birləşməsində əsas söz hansıdır?', 'çanta', 'məktəb', 'hər ikisi', 'heç biri'], ['"tez getmək" birləşməsində əsas söz hansıdır?', 'getmək', 'tez', 'hər ikisi', 'heç biri'], ['"qırmızı alma" birləşməsində asılı söz hansıdır?', 'qırmızı', 'alma', 'hər ikisi', 'heç biri'], ['"kitab oxumaq" hansı birləşmədir?', 'feili birləşmə', 'ismi birləşmə', 'sadə cümlə', 'nida'], ['"məktəb çantası" hansı birləşmədir?', 'ismi birləşmə', 'feili birləşmə', 'sadə cümlə', 'nida'], ['"qırmızı alma" hansı birləşmədir?', 'ismi birləşmə', 'feili birləşmə', 'sadə cümlə', 'nida'], ['"tez getmək" hansı birləşmədir?', 'feili birləşmə', 'ismi birləşmə', 'sadə cümlə', 'nida']]) },
  insa: { izah: '', g: tbl([T('İnşa neçə hissədən ibarətdir?', '3', '2', '4', '5'), T('İnşada mövzunu təqdim edən hissə hansıdır?', 'giriş', 'nəticə', 'əsas hissə', 'plan'), T('İnşada fikirlərin geniş izah olunduğu hissə hansıdır?', 'əsas hissə', 'giriş', 'nəticə', 'plan'), T('İnşanın yekun fikrinin yazıldığı hissə hansıdır?', 'nəticə', 'giriş', 'əsas hissə', 'plan'), T('Yazmağa başlamazdan əvvəl nə hazırlanır?', 'plan', 'nəticə', 'imza', 'lüğət'), T('Esse hansı yazıdır?', 'müəllifin öz fikrini sərbəst ifadə etdiyi yazı', 'dərslikdən köçürmə', 'qanun mətni', 'lüğət'), T('Essenin əsas hissəsində nə olur?', 'tezis və arqumentlər', 'yalnız şeir', 'lüğət', 'cədvəl'), T('Hər yeni fikir necə yazılır?', 'ayrıca abzasda', 'cümlənin ortasında', 'başlıqsız', 'vergüllə')]) },
  feiltark: { izah: '', g: tbl([T('"kömək etmək" birləşməsində köməkçi feil hansıdır?', 'etmək', 'kömək', 'olmaq', 'vermək'), T('"qərar vermək" birləşməsində köməkçi feil hansıdır?', 'vermək', 'qərar', 'etmək', 'olmaq'), T('"məşğul olmaq" birləşməsində köməkçi feil hansıdır?', 'olmaq', 'məşğul', 'etmək', 'vermək'), T('"xəbər tutmaq" birləşməsində köməkçi feil hansıdır?', 'tutmaq', 'xəbər', 'etmək', 'olmaq'), T('Hansı mürəkkəb feildir?', 'qərar vermək', 'oxumaq', 'yazmaq', 'getmək'), T('Hansı mürəkkəb feildir?', 'kömək etmək', 'gəlmək', 'görmək', 'yatmaq')]) },
  fraz: { izah: '', g: tbl([T('"əl çəkmək" ifadəsinin mənası nədir?', 'imtina etmək', 'əl yumaq', 'yazmaq', 'qaçmaq'), T('"dil tapmaq" ifadəsinin mənası nədir?', 'anlaşmaq', 'dil öyrənmək', 'susmaq', 'söyüş söymək'), T('"ağzı açıq qalmaq" ifadəsinin mənası nədir?', 'çox təəccüblənmək', 'çox yemək', 'yatmaq', 'gülmək'), T('"əl-ələ vermək" ifadəsinin mənası nədir?', 'birləşmək', 'dava etmək', 'salamlaşmaq', 'getmək'), T('"göz yummaq" ifadəsinin mənası nədir?', 'məhəl qoymamaq', 'yatmaq', 'ağlamaq', 'axtarmaq'), T('"ürəyi yerinə gəlmək" ifadəsinin mənası nədir?', 'sakitləşmək', 'xəstələnmək', 'qorxmaq', 'qaçmaq'), T('"ürək vermək" ifadəsinin mənası nədir?', 'ruhlandırmaq', 'sevinmək', 'almaq', 'itirmək')]) },
  metn: { izah: '', g: tbl(MT) },
  norma: { izah: '', g: tbl([T('Sözlərin düzgün tələffüzünü öyrənən sahə hansıdır?', 'orfoepiya', 'orfoqrafiya', 'leksika', 'sintaksis'), T('Sözlərin düzgün yazılışını öyrənən sahə hansıdır?', 'orfoqrafiya', 'orfoepiya', 'fonetika', 'morfologiya'), T('Ədəbi dil hansı formalarda olur?', 'şifahi və yazılı', 'yalnız yazılı', 'yalnız şifahi', 'yalnız bədii'), T('Söz ehtiyatını öyrənən sahə hansıdır?', 'leksikologiya', 'sintaksis', 'orfoqrafiya', 'fonetika'), T('Cümlənin qurulmasını öyrənən sahə hansıdır?', 'sintaksis', 'fonetika', 'leksika', 'orfoepiya'), T('Şəkilçi və cümlənin düzgün qurulması hansı normaya aiddir?', 'qrammatik norma', 'leksik norma', 'orfoepik norma', 'üslub')]) },
  dilcem: { izah: '', g: tbl([T('Azərbaycan Respublikasının dövlət dili hansıdır?', 'Azərbaycan dili', 'rus dili', 'türk dili', 'ingilis dili'), T('Azərbaycan dili hansı dil ailəsinə aiddir?', 'türk dilləri', 'slavyan dilləri', 'german dilləri', 'roman dilləri'), T('Azərbaycan dili hazırda hansı əlifbada yazılır?', 'latın', 'kiril', 'ərəb', 'yunan'), T('Dilin əsas funksiyası nədir?', 'ünsiyyət', 'əyləncə', 'ticarət', 'nəqliyyat'), T('Dil cəmiyyətlə necə bağlıdır?', 'cəmiyyətdə yaranır və ona xidmət edir', 'cəmiyyətdən asılı deyil', 'yalnız şeirdə işlənir', 'yalnız məktəbdə var')]) },
  nitq: { izah: '', g: tbl([T('"Fikrin başa düşülən olması" nitqin hansı xüsusiyyətidir?', 'aydınlıq', 'zənginlik', 'ifadəlilik', 'təmizlik'), T('Lüğət ehtiyatının bol olması nitqin hansı xüsusiyyətidir?', 'zənginlik', 'aydınlıq', 'dəqiqlik', 'düzgünlük'), T('Böyüyə müraciətdə hansı əvəzlik işlədilir?', 'siz', 'sən', 'o', 'biz'), T('Danışanı sonuna qədər dinləmək nəyi göstərir?', 'nitq etiketini', 'kobudluğu', 'tələskənliyi', 'laqeydliyi'), T('Nitqdə lazımsız sözlərdən qaçmaq nitqin hansı xüsusiyyətidir?', 'təmizlik', 'zənginlik', 'ifadəlilik', 'aydınlıq'), T('Fikrin dəqiq ifadə olunması nitqin hansı xüsusiyyətidir?', 'dəqiqlik', 'zənginlik', 'təmizlik', 'ifadəlilik'), T('Nitq qaydalara uyğun olarsa, hansı xüsusiyyətdir?', 'düzgünlük', 'zənginlik', 'ifadəlilik', 'aydınlıq')]) },
  tarix: { izah: '', g: tbl([T('"Kitabi-Dədə Qorqud" hansı janrdadır?', 'dastan', 'roman', 'poema', 'komediya'), T('Nizami Gəncəvi "Xəmsə"ni hansı dildə yazıb?', 'fars dilində', 'ərəb dilində', 'rus dilində', 'fransız dilində'), T('Hürufi şairi kimdir?', 'İmadəddin Nəsimi', 'Füzuli', 'Sabir', 'Səməd Vurğun'), T('Şah İsmayıl Xətai hansı əsrdə yaşayıb?', 'XVI əsr', 'XII əsr', 'XIX əsr', 'XX əsr'), T('"Xəmsə"nin müəllifi kimdir?', 'Nizami Gəncəvi', 'Füzuli', 'Nəsimi', 'Xətai'), T('Hansı şair XII əsrdə yaşayıb?', 'Nizami Gəncəvi', 'Füzuli', 'Nəsimi', 'Sabir'), T('Hansı şair həm hökmdar, həm şair olub?', 'Şah İsmayıl Xətai', 'Nizami', 'Sabir', 'Füzuli'), T('Füzuli hansı əsrdə yaşayıb?', 'XVI əsr', 'XII əsr', 'XIX əsr', 'XX əsr')]) },
  usl: { izah: '', g: tbl([T('Ərizə hansı üsluba aiddir?', 'rəsmi-işgüzar', 'bədii', 'elmi', 'danışıq'), T('Roman hansı üsluba aiddir?', 'bədii', 'elmi', 'rəsmi-işgüzar', 'publisistik'), T('Qəzet məqaləsi hansı üsluba aiddir?', 'publisistik', 'bədii', 'rəsmi-işgüzar', 'danışıq'), T('Dərslik hansı üsluba aiddir?', 'elmi', 'bədii', 'publisistik', 'danışıq'), T('Gündəlik söhbət hansı üslubdadır?', 'danışıq', 'elmi', 'rəsmi-işgüzar', 'bədii'), T('Protokol hansı üsluba aiddir?', 'rəsmi-işgüzar', 'bədii', 'publisistik', 'danışıq'), T('Şeir hansı üsluba aiddir?', 'bədii', 'elmi', 'rəsmi-işgüzar', 'danışıq'), T('Azərbaycan dilində neçə funksional üslub var?', '5', '3', '4', '7'), T('Dissertasiya hansı üsluba aiddir?', 'elmi', 'bədii', 'danışıq', 'publisistik'), T('Reportaj hansı üsluba aiddir?', 'publisistik', 'bədii', 'elmi', 'rəsmi-işgüzar')]) },
  dilnez: { izah: '', g: tbl([T('Səsləri öyrənən bölmə hansıdır?', 'fonetika', 'sintaksis', 'leksikologiya', 'morfologiya'), T('Söz ehtiyatını (lüğəti) öyrənən bölmə hansıdır?', 'leksikologiya', 'fonetika', 'sintaksis', 'orfoqrafiya'), T('Söz birləşməsi və cümləni öyrənən bölmə hansıdır?', 'sintaksis', 'fonetika', 'leksikologiya', 'orfoepiya'), T('Nitq hissələrini öyrənən bölmə hansıdır?', 'morfologiya', 'fonetika', 'leksikologiya', 'orfoepiya'), T('Düzgün tələffüzü öyrənən bölmə hansıdır?', 'orfoepiya', 'orfoqrafiya', 'sintaksis', 'leksikologiya'), T('Düzgün yazını öyrənən bölmə hansıdır?', 'orfoqrafiya', 'orfoepiya', 'fonetika', 'leksikologiya'), T('Qrammatika hansı iki bölmədən ibarətdir?', 'morfologiya və sintaksis', 'fonetika və leksika', 'orfoepiya və orfoqrafiya', 'üslub və nitq'), T('Sinonim və antonimləri öyrənən bölmə hansıdır?', 'leksikologiya', 'fonetika', 'sintaksis', 'morfologiya')]) },
  edeb: { izah: '', g: mix(edeb, edeb, tbl([T('Xəmsə neçə poemadan ibarətdir?', '5', '3', '4', '7'), T('Nizami hansı əsrdə yaşayıb?', 'XII əsr', 'XVI əsr', 'XIX əsr', 'XX əsr'), T('Füzuli hansı əsrdə yaşayıb?', 'XVI əsr', 'XII əsr', 'XIX əsr', 'XX əsr'), T('Nəsimi hansı cərəyanın nümayəndəsidir?', 'hürufilik', 'realizm', 'futurizm', 'klassisizm'), T('Sabir hansı janrda yazırdı?', 'satira', 'dastan', 'epos', 'faciə'), T('Şərqin ilk operasını kim yaradıb?', 'Üzeyir Hacıbəyli', 'Füzuli', 'Sabir', 'Anar')])) },
};
Object.assign(AZG, AZX);
AZK.unshift(
  [['mürəkkəb sintaktik', 'mürəkkəb sintaksis'], 'mursint'], [['mürəkkəb cümlə'], 'mur'], [['söz birləşmələri'], 'sozb'], [['inşa'], 'insa'], [['feil tərkibləri'], 'feiltark'], [['frazeologiya'], 'fraz'],
  [['mətn'], 'metn'], [['ədəbi dil normaları'], 'norma'], [['dil və cəmiyyət'], 'dilcem'], [['nitq mədəniyyəti'], 'nitq'], [['ədəbi dil tarixi'], 'tarix'], [['üslubiyyat'], 'usl'], [['dil nəzəriyyəsi'], 'dilnez'], [['abituriyent ədəbiyyat'], 'edeb'],
);


/* --- TAIM "Azərbaycan dili test bankı" (2022) kitabından seçilmiş, cavabı açarla yoxlanmış suallar --- */
const tbk = (rows: Row[]) => (): G => { const x = pk(rows); return [x[0], x[1], sh(x.slice(2)).slice(0, 3), 'Mənbə: Azərbaycan dili test bankı (TAIM, 2022).']; };
AZG.usl.g = mix(AZG.usl.g, tbk([
  ['"Yasaqlığın ərazisində tonqal qalamaq, ətrafa məişət tullantıları atmaq, həmçinin ekoloji problem yaradacaq hərəkətlər qəti qadağandır." Nümunə hansı üslubdadır?', 'rəsmi-işgüzar', 'bədii', 'elmi', 'məişət', 'publisistik'],
  ['Mitinqlərdə, tribunalarda səslənən pafoslu dil hansı üsluba aiddir?', 'publisistik', 'elmi', 'bədii', 'məişət', 'rəsmi-işgüzar'],
  ['"...... geniş mülahizənin əsas müddəalarını əks etdirən yığcam qeydlərdir." Nöqtələrin yerinə nə yazılmalıdır?', 'tezis', 'xülasə', 'üslub', 'nitq', 'sənəd dili'],
]));
AZG.dilcem.g = mix(AZG.dilcem.g, tbk([
  ['Yanlış fikri müəyyən edin.', 'Uşaq bioloji cəhətdən valideynlərinə bənzədiyi kimi onların danışdığı dildə də danışmalıdır.', 'Dil ictimai hadisədir, o yalnız insan cəmiyyətində formalaşa bilər.', 'Dil irq və irsi xüsusiyyətlərə bağlı deyil.', 'İnsan cəmiyyət xaricində düşdüyü şəraitə uyğun olaraq dəyişə bilir, ancaq onda nitq inkişaf edə bilmir.', 'Dilin yaranması üçün insan orqanizminin fizioloji cəhətdən müəyyən şəkildə formalaşması da vacib şərtlərdən biridir.'],
  ['Alman tərbiyəsi almış uşaq orta məktəbdə təhsilini ingilis dilində alarsa, valideynləri ilə hansı dildə danışar?', 'alman', 'ingilis', 'rus', 'polyak'],
]));

export function dilChapter(kod: 'AZ' | 'İNG', id: string, sıra: number, ad: string): Fəsil | null {
  const t = ad.toLowerCase().replace(/\u0307/g, '');
  const key = t === 'say' && kod === 'AZ' ? 'say' : (kod === 'AZ' ? AZK : ENK).find(([ks]) => ks.some((k) => t.includes(k)))?.[1];
  const gen = key ? (kod === 'AZ' ? AZG : ENG)[key] : undefined;
  if (!key || !gen) return null;
  const izah = (kod === 'AZ' ? AZ_DERS : ING_DERS)[key] ?? gen.izah;
  return chapterFrom(id, sıra, ad, izah, gen.g, gen.ex, 20);
}
