import { MüfredatFənn, Fəsil, Hissə, Sual } from './types';
import { ING_5 } from './ing-5';
import { riyChapter } from './riygen';
import { dilChapter } from './dilgen';

// Placeholder generator for missing full content
function makePlaceholderChapter(
  kod: 'AZ' | 'RİY' | 'İNG',
  sinif: number,
  sıra: number,
  ad: string
): Fəsil {
  const id = `${kod.toLowerCase()}${sinif}-f${sıra}`;
  const suallar: Sual[] = Array.from({ length: 5 }, (_, i) => ({
    id: `${id}-h1-s${i + 1}`,
    tip: 'bosluq' as const,
    sual: `${ad} – nümunə sual ${i + 1}`,
    variantlar: ['A', 'B', 'C', 'D'],
    cavab: 0,
    izah: 'Bu placeholder sualdır. Real məzmun əlavə ediləcək.',
    çətinlik: ((i % 3) + 1) as 1 | 2 | 3,
  }));

  const hissə: Hissə = {
    id: `${id}-h1`,
    ad: `${ad} – giriş`,
    izah: `${ad} mövzusuna giriş. Bu hissə nümunə məzmundur. Tam müfredat əlavə olunduqca yenilənəcək.`,
    suallar,
  };

  return {
    id,
    ad: `${ad} · tezliklə`,
    hazir: false,
    sıra,
    hissələr: [hissə],
    imtahan: { sualSayı: 30, keçməHəddi: 24, dəqiqə: 20 },
  };
}

const ING_TOPICS: Record<number, string[]> = {
  5: ['İLG (articles)', 'NOUN (isim)', 'PRONOUN', 'TO BE', 'HAVE GOT', 'THIS/THAT', 'PRESENT SIMPLE', 'CAN / CAN\'T'],
  6: ['PRESENT CONTINUOUS', 'THERE IS/ARE', 'SOME/ANY', 'MUCH/MANY', 'PREPOSITIONS', 'POSSESSIVE \'S', 'ADJECTIVES', 'PAST SIMPLE giriş'],
  7: ['PAST SIMPLE', 'PAST CONTINUOUS', 'COUNTABLE/UNCOUNTABLE', 'COMPARATIVES', 'GOING TO', 'MUST/SHOULD', 'ADVERBS'],
  8: ['PRESENT PERFECT', 'PERFECT vs PAST', 'WILL/WON\'T', 'FIRST CONDITIONAL', 'RELATIVE CLAUSES', 'PASSIVE giriş', 'TOO/ENOUGH'],
  9: ['PAST PERFECT', 'SECOND CONDITIONAL', 'REPORTED SPEECH', 'MODALS OF DEDUCTION', 'PASSIVE', 'GERUND/INFINITIVE', 'USED TO'],
  10: ['THIRD CONDITIONAL', 'MIXED CONDITIONALS', 'REPORTED SPEECH tam', 'RELATIVE CLAUSES tam', 'INVERSION', 'PHRASAL VERBS', 'ADVANCED PASSIVE'],
  11: ['MIXED TENSES', 'INVERSION/EMPHASIS', 'SUBJUNCTIVE', 'ADVANCED MODALS', 'LINKING WORDS', 'WORD FORMATION', 'ABITURIYENT'],
};

const RIY_TOPICS: Record<number, string[]> = {
  5: ['Natural ədədlər', 'Toplama və çıxma', 'Vurma və bölmə', 'Kəsrlər giriş', 'Onluq kəsrlər', 'Ölçü vahidləri', 'Sadə həndəsi fiqurlar'],
  6: ['Bölünmə əlamətləri', 'ƏBOB və ƏKOB', 'Adi kəsrlər', 'Onluq kəsrlər əməllər', 'Faiz giriş', 'Tənlik', 'Perimetr və sahə'],
  7: ['Tam ədədlər', 'Rasional ədədlər', 'Nisbət və mütənasiblik', 'Faiz məsələləri', 'Xətti tənliklər', 'Bucaqlar', 'Statistika giriş'],
  8: ['Çoxhədlilər', 'Qısaldılmış vurma', 'Kvadrat kök', 'Kvadrat tənlik', 'Bərabərsizliklər', 'Oxşarlıq', 'Pifaqor teoremi'],
  9: ['Funksiya', 'Xətti funksiya', 'Kvadrat funksiya', 'Tənliklər sistemi', 'Proqressiyalar', 'Triqonometriya giriş', 'Ehtimal'],
  10: ['Triqonometriya', 'Loqarifma', 'Göstərici funksiya', 'Çoxhədli tənliklər', 'Kombinatorika', 'Stereometriya giriş', 'Vektorlar'],
  11: ['Törəmə', 'İnteqral giriş', 'Limitlər', 'Ehtimal və statistika', 'Funksiyaların tədqiqi', 'Stereometriya', 'ABITURIYENT'],
};

const AZ_TOPICS: Record<number, string[]> = {
  5: ['Səs və hərf', 'Heca və vurğu', 'İsim giriş', 'Sifət', 'Feil giriş', 'Cümlə quruluşu', 'Orfoqrafiya giriş'],
  6: ['Əvəzlik', 'Say', 'Zərf', 'Feilin zamanları', 'Cümlə üzvləri', 'Durğu işarələri', 'Orfoqrafiya'],
  7: ['Feil formaları', 'Qoşma və bağlayıcı', 'Ədat, nida', 'Mürəkkəb cümlə giriş', 'Söz birləşmələri', 'Orfoqrafiya qaydaları', 'İnşa giriş'],
  8: ['Feil tərkibləri', 'Mürəkkəb cümlə', 'Sintaksis giriş', 'Leksika və məna', 'Frazeologiya', 'Orfoqrafiya', 'İnşa'],
  9: ['Fonetik təhlil', 'Morfologiya təkrarı', 'Sintaksis', 'Mürəkkəb sintaktik quruluşlar', 'Ədəbi dil normaları', 'Orfoqrafiya və durğu', 'Mətn təhlili'],
  10: ['Dil və cəmiyyət', 'Üslubiyyat', 'Nitq mədəniyyəti', 'Ədəbi dil tarixi', 'Morfologiya təkrarı', 'Sintaksis təkrarı', 'İnşa və esse'],
  11: ['Dil nəzəriyyəsi', 'Fonetik və orfoepiya', 'Mürəkkəb sintaksis', 'Üslubiyyat tam', 'Mətn nəzəriyyəsi', 'ABITURIYENT Dil', 'ABITURIYENT Ədəbiyyat'],
};

function buildFenn(
  kod: 'AZ' | 'RİY' | 'İNG',
  ad: string,
  sinif: number,
  topics: string[],
  full?: MüfredatFənn
): MüfredatFənn {
  if (full && full.sinif === sinif) return full;
  return {
    kod,
    ad,
    sinif,
    fəsillər: topics.map((t, i) => makePlaceholderChapter(kod, sinif, i + 1, t)),
  };
}

export function getMüfredat(sinif: number, fənn: 'AZ' | 'RİY' | 'İNG'): MüfredatFənn {
  if (fənn === 'İNG' && sinif === 5) return ING_5;

  const topics =
    fənn === 'İNG'
      ? ING_TOPICS[sinif] || ING_TOPICS[5]
      : fənn === 'RİY'
      ? RIY_TOPICS[sinif] || RIY_TOPICS[5]
      : AZ_TOPICS[sinif] || AZ_TOPICS[5];

  if (fənn === 'RİY') {
    return {
      kod: 'RİY', ad: 'Riyaziyyat', sinif,
      fəsillər: topics.map((t, i) =>
        riyChapter(`${'RİY'.toLowerCase()}${sinif}-f${i + 1}`, i + 1, t) ?? makePlaceholderChapter('RİY', sinif, i + 1, t)),
    };
  }
  if (fənn === 'AZ' || fənn === 'İNG') {
    return {
      kod: fənn, ad: fənn === 'AZ' ? 'Azərbaycan dili' : 'İngilis dili', sinif,
      fəsillər: topics.map((t, i) =>
        dilChapter(fənn, `${fənn.toLowerCase()}${sinif}-f${i + 1}`, i + 1, t) ?? makePlaceholderChapter(fənn, sinif, i + 1, t)),
    };
  }
  const ad = fənn === 'İNG' ? 'İngilis dili' : fənn === 'RİY' ? 'Riyaziyyat' : 'Azərbaycan dili';
  return buildFenn(fənn, ad, sinif, topics);
}

export function getAllFəsillər(sinif: number, fənn: 'AZ' | 'RİY' | 'İNG'): Fəsil[] {
  return getMüfredat(sinif, fənn).fəsillər;
}

export function getFəsil(sinif: number, fənn: 'AZ' | 'RİY' | 'İNG', fəsilId: string): Fəsil | undefined {
  return getMüfredat(sinif, fənn).fəsillər.find((f) => f.id === fəsilId);
}

export function getHissə(
  sinif: number,
  fənn: 'AZ' | 'RİY' | 'İNG',
  fəsilId: string,
  hissəId: string
): Hissə | undefined {
  const f = getFəsil(sinif, fənn, fəsilId);
  return f?.hissələr.find((h) => h.id === hissəId);
}

// Math answer calculator (code, not AI)
export function calcMathAnswer(expression: string): number | null {
  try {
    // very limited safe eval for simple arithmetic
    const cleaned = expression.replace(/[^0-9+\-*/().\s]/g, '');
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${cleaned})`)();
    return typeof result === 'number' && isFinite(result) ? result : null;
  } catch {
    return null;
  }
}
