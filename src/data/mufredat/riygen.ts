import type { Sual, Fəsil } from './types';
import { RIY_DERS } from './dersler';

export const r = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
export const sh = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const near = (c: number) => [c + 1, c - 1, c + 10, c - 10, c + 2].map(String);
export type G = [string, string, string[], string]; // sual, düzgün, səhvlər, izah

const GEN: Record<string, { izah: string; g: () => G }> = {
  topla: { izah: 'Toplama ədədləri birləşdirir, çıxma onları götürür. Onlar bir-birinin tərsidir.', g: () => {
    const a = r(10, 99), b = r(10, 99);
    return r(0, 1) ? [`${a} + ${b} = ?`, String(a + b), near(a + b), `${a} + ${b} = ${a + b}`]
      : [`${a + b} − ${b} = ?`, String(a), near(a), 'Çıxma toplamanın tərsidir.'];
  } },
  vurma: { izah: 'Vurma təkrar toplamadır: 3 × 4 = 3+3+3+3. Bölmə vurmanın tərsidir.', g: () => {
    const a = r(2, 12), b = r(2, 12);
    return r(0, 1) ? [`${a} × ${b} = ?`, String(a * b), near(a * b), `${a} × ${b} = ${a * b}`]
      : [`${a * b} ÷ ${b} = ?`, String(a), near(a), `${a} × ${b} = ${a * b}, deməli ${a * b} ÷ ${b} = ${a}`];
  } },
  ebob: { izah: 'ƏBOB iki ədədi eyni anda bölən ən böyük ədəddir. Məs: 12 və 18 üçün ƏBOB = 6.', g: () => {
    const k = r(2, 9), a = k * r(2, 6), b = k * r(2, 6), d = gcd(a, b);
    return [`ƏBOB(${a}, ${b}) = ?`, String(d), [String((a * b) / d), String(Math.min(a, b)), String(d + 1), String(d * 2)], `${a} və ${b} ədədlərini bölən ən böyük ədəd ${d}-dir.`];
  } },
  kesr: { izah: 'Məxrəci eyni olan kəsrlərdə surətlər toplanır, məxrəc dəyişmir: 2/7 + 3/7 = 5/7.', g: () => {
    const d = r(4, 12), a = r(1, d - 3), b = r(1, d - 1 - a);
    return [`${a}/${d} + ${b}/${d} = ?`, `${a + b}/${d}`, [`${a + b}/${2 * d}`, `${a * b}/${d}`, `${a + b + 1}/${d}`], 'Məxrəc eyni qalır, surətlər toplanır.'];
  } },
  onluq: { izah: 'Onluq kəsrləri vergülü vergülün altına yazıb toplayırıq.', g: () => {
    const a = r(11, 99), b = r(11, 99), s = ((a + b) / 10).toFixed(1);
    return [`${(a / 10).toFixed(1)} + ${(b / 10).toFixed(1)} = ?`, s, [((a + b + 1) / 10).toFixed(1), ((a + b - 1) / 10).toFixed(1), ((a + b) / 100).toFixed(2)], 'Vergülü vergülün altına yaz.'];
  } },
  faiz: { izah: 'Faiz yüzdə bir hissədir. 50% = yarısı, 25% = dörddə biri, 10% = onda biri.', g: () => {
    const p = [10, 20, 25, 50][r(0, 3)], y = r(2, 20) * 20, c = (p * y) / 100;
    return [`${y}-in ${p}%-i neçədir?`, String(c), near(c), `${y} × ${p} ÷ 100 = ${c}`];
  } },
  tenlik: { izah: 'Tənlikdə bilinməyəni tək qoyuruq: əvvəl toplananı keçir, sonra əmsala böl.', g: () => {
    const x = r(1, 12), a = r(2, 9), b = r(1, 20);
    return [`${a}x + ${b} = ${a * x + b} tənliyində x = ?`, String(x), near(x), `${a}x = ${a * x}, x = ${x}`];
  } },
  kvtenlik: { izah: 'x² − Sx + P = 0 tənliyinin kökləri cəmi S, hasili P olan iki ədəddir (Vyet).', g: () => {
    const p = r(1, 6), q = r(7, 12);
    return [`x² − ${p + q}x + ${p * q} = 0 tənliyinin böyük kökü?`, String(q), [String(p), String(p + q), String(p * q), String(q + 1)], `Cəmi ${p + q}, hasili ${p * q} olan ədədlər ${p} və ${q}.`];
  } },
  kok: { izah: 'Kvadrat kök: √49 = 7, çünki 7 × 7 = 49.', g: () => {
    const n = r(2, 15);
    return [`√${n * n} = ?`, String(n), near(n), `${n} × ${n} = ${n * n}`];
  } },
  pif: { izah: 'Düzbucaqlı üçbucaqda: a² + b² = c². Ən məşhur: 3, 4, 5.', g: () => {
    const [a, b, c] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]][r(0, 3)];
    return [`Katetləri ${a} və ${b} olan düzbucaqlı üçbucağın hipotenuzu?`, String(c), [String(a + b), String(c + 1), String(c - 1), String(a * b)], `${a}² + ${b}² = ${c}²`];
  } },
  fiqur: { izah: 'Düzbucaqlının sahəsi a × b, perimetri 2 × (a + b).', g: () => {
    const a = r(3, 15), b = r(2, 12);
    return r(0, 1) ? [`Tərəfləri ${a} və ${b} olan düzbucaqlının sahəsi?`, String(a * b), [String(2 * (a + b)), String(a + b), String(a * b + 2)], 'Sahə = a × b']
      : [`Tərəfləri ${a} və ${b} olan düzbucaqlının perimetri?`, String(2 * (a + b)), [String(a * b), String(a + b), String(2 * (a + b) + 2)], 'Perimetr = 2 × (a + b)'];
  } },
  funksiya: { izah: 'f(x) = ax + b yazılışında x yerinə ədəd qoyub nəticəni tapırıq.', g: () => {
    const a = r(2, 9), b = r(1, 9), x = r(1, 9), c = a * x + b;
    return [`f(x) = ${a}x + ${b} olarsa, f(${x}) = ?`, String(c), near(c), `${a}·${x} + ${b} = ${c}`];
  } },
  prog: { izah: 'Ədədi silsilə: aₙ = a₁ + (n − 1)·d. Hər addımda d qədər artır.', g: () => {
    const a = r(1, 10), d = r(2, 6), n = r(5, 12), c = a + (n - 1) * d;
    return [`a₁ = ${a}, d = ${d} olan silsilənin ${n}-ci həddi?`, String(c), [String(a + n * d), ...near(c)], `${a} + ${n - 1}·${d} = ${c}`];
  } },
  tore: { izah: '(axⁿ)′ = n·a·xⁿ⁻¹. Məs: (3x²)′ = 6x.', g: () => {
    const n = r(2, 4), a = r(1, 5), k = r(1, 3), c = n * a * Math.pow(k, n - 1);
    return [`f(x) = ${a}x^${n} olarsa, f′(${k}) = ?`, String(c), near(c), `f′(x) = ${n * a}x^${n - 1}`];
  } },
  nisbet: { izah: 'Mütənasiblikdə çarpaz vurma: a/b = x/c olarsa x = a·c/b.', g: () => { const b = r(2, 9), k = r(2, 6), a = r(1, 9), c = b * k, x = a * k; return [`${a}/${b} = x/${c} olarsa, x = ?`, String(x), near(x), `x = ${a}·${c}/${b} = ${x}`]; } },
  bucaq: { izah: 'Üçbucağın daxili bucaqlarının cəmi 180°-dir.', g: () => { const a = r(30, 80), b = r(30, 80), c = 180 - a - b; return [`Üçbucağın iki bucağı ${a}° və ${b}°-dir. Üçüncü bucaq?`, `${c}°`, [`${c + 10}°`, `${c - 10}°`, `${a + b}°`], `180 − ${a} − ${b} = ${c}`]; } },
  stat: { izah: 'Orta qiymət = ədədlərin cəmi ÷ say.', g: () => { const m = r(4, 15); let xs: number[], l = 0; do { xs = Array.from({ length: 4 }, () => r(1, 20)); l = 5 * m - xs.reduce((a, b) => a + b, 0); } while (l < 1 || l > 25); xs.push(l); return [`${xs.join(', ')} ədədlərinin orta qiyməti?`, String(m), near(m), `Cəm ${5 * m}, ÷ 5 = ${m}`]; } },
  coxhedli: { izah: '(x + a)(x + b) = x² + (a + b)x + ab.', g: () => { const a = r(1, 9), b = r(1, 9); return [`(x + ${a})(x + ${b}) açılışında x-in əmsalı?`, String(a + b), near(a + b), `${a} + ${b} = ${a + b}`]; } },
  beraber: { izah: 'Bərabərsizlik tənlik kimi həll olunur. Mənfi ədədə bölünəndə işarə dönür.', g: () => { const x = r(1, 9), a = r(2, 6), b = r(1, 9); return [`${a}x + ${b} > ${a * x + b} bərabərsizliyinin həlli?`, `x > ${x}`, [`x < ${x}`, `x > ${x + 1}`, `x > ${x - 1}`], `${a}x > ${a * x}, x > ${x}`]; } },
  oxsar: { izah: 'Oxşar üçbucaqlarda müvafiq tərəflərin nisbəti sabitdir (oxşarlıq əmsalı k).', g: () => { const k = r(2, 5), a = r(2, 9); return [`Oxşarlıq əmsalı ${k} olan üçbucaqlarda bir tərəf ${a}-dir. Müvafiq tərəf?`, String(a * k), [String(a + k), ...near(a * k)], `${a} × ${k} = ${a * k}`]; } },
  trig: { izah: 'Əsas qiymətlər: sin30°=1/2, cos60°=1/2, sin90°=1, cos0°=1, sin0°=cos90°=0, tg45°=1.', g: () => { const t = [['sin 30°', '1/2'], ['cos 60°', '1/2'], ['sin 90°', '1'], ['cos 0°', '1'], ['sin 0°', '0'], ['cos 90°', '0'], ['tg 45°', '1']][r(0, 6)]; return [`${t[0]} = ?`, t[1], ['0', '1/2', '1', '√3/2', '√2/2'].filter((x) => x !== t[1]), 'Cədvəl qiyməti']; } },
  ehtimal: { izah: 'Ehtimal = əlverişli hallar ÷ bütün hallar.', g: () => { const a = r(2, 8), b = r(2, 8); return [`Qutuda ${a} qırmızı, ${b} mavi kürə var. Qırmızı çıxma ehtimalı?`, `${a}/${a + b}`, [`${b}/${a + b}`, `${a}/${b}`, `${a + 1}/${a + b}`], `${a} / (${a} + ${b})`]; } },
  log: { izah: 'log_b(bⁿ) = n. Məs: log₂8 = 3, çünki 2³ = 8.', g: () => { const b = [2, 3, 5][r(0, 2)], n = r(2, 5); return [`log${b === 2 ? '₂' : b === 3 ? '₃' : '₅'} ${Math.pow(b, n)} = ?`, String(n), near(n), `${b}^${n} = ${Math.pow(b, n)}`]; } },
  komb: { izah: 'n-dən 2-lik seçmə: C = n(n−1)/2.', g: () => { const n = r(4, 9), c = (n * (n - 1)) / 2; return [`${n} nəfərdən 2 nəfərlik komanda neçə üsulla seçilir?`, String(c), [String(n * (n - 1)), ...near(c)], `${n}·${n - 1}/2 = ${c}`]; } },
  steryo: { izah: 'Düzbucaqlı paralelepipedin həcmi V = a · b · c.', g: () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9), v = a * b * c; return [`Ölçüləri ${a}, ${b}, ${c} olan qutunun həcmi?`, String(v), [String(2 * (a * b + b * c + a * c)), String(a + b + c), ...near(v)], `${a}·${b}·${c} = ${v}`]; } },
  vektor: { izah: 'Vektorlar koordinatlarla toplanır: (x₁; y₁) + (x₂; y₂) = (x₁+x₂; y₁+y₂).', g: () => { const a = r(1, 9), b = r(1, 9), c = r(1, 9), d = r(1, 9); return [`(${a}; ${b}) + (${c}; ${d}) = ?`, `(${a + c}; ${b + d})`, [`(${a + c}; ${b - d})`, `(${a - c}; ${b + d})`, `(${a * c}; ${b * d})`], 'Koordinatlar ayrı-ayrı toplanır.']; } },
  integ: { izah: '∫2x dx = x² + C. Müəyyən inteqralda yuxarı və aşağı həddi qoyub çıxırıq.', g: () => { const k = r(2, 9); return [`∫₀^${k} 2x dx = ?`, String(k * k), near(k * k), `x² = ${k}² − 0 = ${k * k}`]; } },
  limit: { izah: 'Limit: x ədədə yaxınlaşanda ifadənin yaxınlaşdığı qiymət. (x²−k²)/(x−k) = x + k.', g: () => { const k = r(2, 9); return [`lim (x² − ${k * k})/(x − ${k}), x→${k} = ?`, String(2 * k), near(2 * k), `x + ${k} → ${2 * k}`]; } },
  abit: { izah: 'Qarışıq təkrar: müxtəlif mövzulardan suallar.', g: () => { const ks = Object.keys(GEN).filter((k) => k !== 'abit'); return GEN[ks[r(0, ks.length - 1)]].g(); } },
};

const KEYS: [string[], string][] = [
  [['abituriyent'], 'abit'], [['ehtimal'], 'ehtimal'], [['statistika'], 'stat'], [['stereometriya'], 'steryo'], [['triqonometriya'], 'trig'], [['loqarifma'], 'log'], [['kombinatorika'], 'komb'], [['vektor'], 'vektor'], [['inteqral'], 'integ'], [['limit'], 'limit'], [['nisbət'], 'nisbet'], [['bucaq'], 'bucaq'], [['çoxhədlilər'], 'coxhedli'], [['bərabərsizlik'], 'beraber'], [['oxşarlıq'], 'oxsar'],
  [['kvadrat tənlik'], 'kvtenlik'], [['kvadrat kök'], 'kok'], [['pifaqor'], 'pif'],
  [['əbob'], 'ebob'], [['onluq'], 'onluq'], [['kəsr'], 'kesr'], [['faiz'], 'faiz'],
  [['tənlik'], 'tenlik'], [['funksiya'], 'funksiya'], [['proqressiya'], 'prog'], [['törəmə'], 'tore'],
  [['vurma', 'bölünmə'], 'vurma'], [['perimetr', 'həndəsi', 'ölçü'], 'fiqur'],
  [['toplama', 'natural', 'tam ədəd', 'rasional'], 'topla'],
];

export function toSual(id: string, [s, c, d, iz]: G, lv: 1 | 2 | 3): Sual {
  const w = [...new Set(d.filter((x) => x !== c))].slice(0, 3);
  let k = 0;
  while (w.length < 3) {
    k++;
    const f = /^(\d+)\/(\d+)$/.exec(c), v2 = /^\((\d+); (\d+)\)$/.exec(c);
    const v = f ? `${Number(f[1]) + k * 2}/${f[2]}` : v2 ? `(${Number(v2[1]) + k}; ${v2[2]})` : isNaN(Number(c)) ? `${c}${'′'.repeat(k)}` : String(Number(c) + k * 7);
    if (v !== c && !w.includes(v)) w.push(v);
  }
  const v = sh([c, ...w]);
  return { id, tip: 'secim', sual: s, variantlar: v, cavab: v.indexOf(c), izah: iz, çətinlik: lv };
}

// --- sual müxtəlifliyini artıran əlavə formatlar ---
const nearp = (c: number) => [c + 1, c + 2, c + 3, c + 10, c - 1].filter((x) => x > 0).map(String);
const fact = (n: number): number => (n < 2 ? 1 : n * fact(n - 1));
GEN.kok.g = () => { const n = r(2, 25); return [`√${n * n} = ?`, String(n), nearp(n), `${n} × ${n} = ${n * n}`]; };
GEN.pif.g = () => {
  const k = r(1, 3), [a, b, c] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]][r(0, 3)].map((x) => x * k);
  return r(0, 1)
    ? [`Katetləri ${a} və ${b} olan düzbucaqlı üçbucağın hipotenuzu?`, String(c), [String(a + b), String(c + 1), String(c - 1), String(a * b)], `${a}² + ${b}² = ${c}²`]
    : [`Hipotenuzu ${c}, bir kateti ${a} olan düzbucaqlı üçbucağın digər kateti?`, String(b), [String(c - a), String(c + a), String(b + 1), String(b - 1)], `${c}² − ${a}² = ${b}²`];
};
const TP = ['0', '1/2', '1', '√3/2', '√2/2', '√3', '−1'];
const TT: [string, string][] = [['sin 30°', '1/2'], ['cos 60°', '1/2'], ['sin 90°', '1'], ['cos 0°', '1'], ['sin 0°', '0'], ['cos 90°', '0'], ['tg 45°', '1'], ['sin 60°', '√3/2'], ['cos 30°', '√3/2'], ['sin 45°', '√2/2'], ['cos 45°', '√2/2'], ['tg 60°', '√3'], ['tg 0°', '0'], ['cos 180°', '−1']];
GEN.trig.g = () => { const t = TT[r(0, TT.length - 1)]; return [`${t[0]} = ?`, t[1], TP.filter((x) => x !== t[1]), 'Cədvəl qiyməti']; };
const SUB: Record<number, string> = { 2: '₂', 3: '₃', 4: '₄', 5: '₅', 10: '₁₀' };
GEN.log.g = () => { const b = [2, 3, 4, 5, 10][r(0, 4)], n = r(1, 6); return [`log${SUB[b]} ${Math.pow(b, n)} = ?`, String(n), near(n), `${b}^${n} = ${Math.pow(b, n)}`]; };
GEN.komb.g = () => {
  const k = r(0, 2);
  if (k === 0) { const n = r(3, 7); return [`${n}! = ?`, String(fact(n)), nearp(fact(n)), `${n}! = 1·2·…·${n}`]; }
  if (k === 1) { const n = r(4, 12), c = (n * (n - 1)) / 2; return [`${n} nəfərdən 2 nəfərlik komanda neçə üsulla seçilir?`, String(c), nearp(c), `${n}·${n - 1}/2 = ${c}`]; }
  const n = r(5, 10), c = (n * (n - 1) * (n - 2)) / 6; return [`${n} nəfərdən 3 nəfərlik komanda neçə üsulla seçilir?`, String(c), nearp(c), `${n}·${n - 1}·${n - 2}/6 = ${c}`];
};
GEN.integ.g = () => {
  const k = r(2, 9), f = r(0, 2);
  if (f === 0) return [`∫₀^${k} 2x dx = ?`, String(k * k), near(k * k), `x² = ${k}² − 0 = ${k * k}`];
  if (f === 1) return [`∫₀^${k} 3x² dx = ?`, String(k ** 3), near(k ** 3), `x³ = ${k}³ − 0 = ${k ** 3}`];
  const a = r(2, 5); return [`∫₀^${k} ${a} dx = ?`, String(a * k), near(a * k), `${a}·${k} = ${a * k}`];
};
const oldLimit = GEN.limit.g;
GEN.limit.g = () => { if (r(0, 1)) return oldLimit(); const a = r(2, 5), b = r(1, 9), k = r(1, 5), c = a * k + b; return [`lim (${a}x + ${b}), x→${k} = ?`, String(c), near(c), `${a}·${k} + ${b} = ${c}`]; };

export function riyChapter(id: string, sıra: number, ad: string): Fəsil | null {
  const t = ad.toLowerCase().replace(/\u0307/g, '');
  const key = KEYS.find(([ks]) => ks.some((k) => t.includes(k)))?.[1];
  if (!key) return null;
  const { izah, g } = GEN[key];
  return chapterFrom(id, sıra, ad, RIY_DERS[key] ?? izah, g);
}

export function chapterFrom(id: string, sıra: number, ad: string, izah: string, g: () => G, nümunə?: [string, string][], sayı = 30): Fəsil {
  const [i1, i2] = izah.split('||');
  const mk = (n: number, tag: string): Sual[] => {
    const seen = new Set<string>(); const out: Sual[] = []; let t = 0;
    while (out.length < n && t++ < 80) {
      const x = g(), key = `${x[0]}|${x[1]}`;
      if (!seen.has(key)) { seen.add(key); out.push(toSual(`${id}-${tag}-s${out.length + 1}`, x, ((out.length % 3) + 1) as 1 | 2 | 3)); }
    }
    return out;
  };
  return {
    id, ad, sıra,
    hissələr: [
      { id: `${id}-h1`, ad: `${ad} – qayda`, izah: i1.trim(), nümunə, suallar: mk(5, 'h1') },
      { id: `${id}-h2`, ad: `${ad} – tətbiq`, izah: (i2 ?? 'İndi öyrəndiyini yoxla. Tələsmə, əvvəl düşün.').trim(), suallar: mk(5, 'h2') },
    ],
    imtahan: { sualSayı: sayı, keçməHəddi: Math.ceil(sayı * 0.8), dəqiqə: 20 },
    gen: () => toSual(`${id}-x${Math.random().toString(36).slice(2, 7)}`, g(), 2),
  };
}
