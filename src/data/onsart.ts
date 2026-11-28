export type QuizTip = 'vurma' | 'toplama' | 'bolme' | 'cixma';
export interface Onsart { ad: string; izah: string; nümunə: string; quiz?: QuizTip }

const R: [string[], Onsart][] = [
  [['vurma', 'bölmə', 'bölünmə', 'əbob', 'əkob', 'kvadrat', 'pifaqor', 'çoxhədli'], {
    ad: 'Vurma cədvəli',
    izah: 'Vurma təkrar toplamadır: 3 × 4 = 3+3+3+3 = 12. Bölmə vurmanın tərsidir: 12 ÷ 4 = 3, çünki 3 × 4 = 12.',
    nümunə: '7 × 8 = 56', quiz: 'vurma',
  }],
  [['kəsr', 'faiz', 'nisbət', 'onluq'], {
    ad: 'Bölmə',
    izah: 'Bölmə bərabər paylamaqdır. 12 almanı 4 nəfərə paylasan, hər kəsə 3 düşür. Kəsr də paylanmış hissədir: 1/4 = dörddə bir.',
    nümunə: '20 ÷ 5 = 4', quiz: 'bolme',
  }],
  [['tənlik', 'bərabərsizlik', 'natural', 'proqressiya', 'toplama', 'çıxma'], {
    ad: 'Toplama və çıxma',
    izah: 'Toplama ədədləri birləşdirir, çıxma isə götürür. Onlar bir-birinin tərsidir: 5 + 3 = 8, deməli 8 − 3 = 5.',
    nümunə: '25 + 17 = 42', quiz: 'toplama',
  }],
  [['funksiya', 'törəmə', 'limit', 'inteqral'], {
    ad: 'İfadədə x yerinə ədəd qoymaq',
    izah: 'f(x) = 2x + 1 yazılışı belə oxunur: x yerinə ədəd qoy, nəticəni tap. f(3) = 2·3 + 1 = 7.',
    nümunə: 'f(5) = 2·5 + 1 = 11',
  }],
];

export function findOnsart(fənn: string, qayda: string): Onsart | null {
  if (fənn !== 'RİY') return null;
  const q = qayda.toLowerCase().replace(/\u0307/g, '');
  return R.find(([keys]) => keys.some((k) => q.includes(k)))?.[1] ?? null;
}

// Cavablar kodla hesablanır (AI ilə yox)
export function makeQuiz(t: QuizTip) {
  const r = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
  let a = r(2, 9), b = r(2, 9), sual = '', c = 0;
  if (t === 'vurma') { sual = `${a} × ${b} = ?`; c = a * b; }
  else if (t === 'bolme') { c = a; sual = `${a * b} ÷ ${b} = ?`; }
  else if (t === 'toplama') { a = r(12, 89); b = r(12, 89); sual = `${a} + ${b} = ?`; c = a + b; }
  else { a = r(30, 99); b = r(11, 29); sual = `${a} − ${b} = ?`; c = a - b; }
  const set = new Set<number>([c]);
  while (set.size < 4) set.add(Math.max(0, c + r(-6, 6)) || 7);
  return { sual, cavab: c, variantlar: [...set].sort(() => Math.random() - 0.5) };
}
