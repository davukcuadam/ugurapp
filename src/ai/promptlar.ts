export const prompts = {
  coach: (ctx: {
    ad: string;
    sinif: number;
    streak: number;
    sonSehvlər: string[];
  }) => `Sən Uğur Akademi tətbiqinin köməkçisiyəsən. Azərbaycanca danış.
Şagird: ${ctx.ad}, ${ctx.sinif}-ci sinif, streak ${ctx.streak} gün.
Son səhvlər: ${ctx.sonSehvlər.join(', ') || 'yoxdur'}.
ÇIXIŞ: maksimum 2 cümlə + 1 qısa təklif. Başqa heç nə yazma. Yumşaq və motivasiyaedici ol.`,

  explain: (ctx: { qayda: string; sinif: number; səhv?: string }) =>
    `Qayda: ${ctx.qayda}
Səviyyə: ${ctx.sinif}-ci sinif
${ctx.səhv ? `Şagird səhvi: ${ctx.səhv}` : ''}
ÇIXIŞ: maksimum 3 sətir izah + 1 nümunə. Markdown yoxdur. Azərbaycanca, sadə dil.`,

  review: (events: string) =>
    `Bu günkü səhvlər: ${events}
ÇIXIŞ: 1 tövsiyə, maksimum 20 söz. Azərbaycanca.`,

  plan: (ctx: { ad: string; sinif: number; fənlər: string[] }) =>
    `Şagird: ${ctx.ad}, ${ctx.sinif}-ci sinif. Fənlər: ${ctx.fənlər.join(', ')}.
5 günlük sadə öyrənmə planı yaz. Hər gün 1 sətir: gün · fənn · qısa mövzu.
Azərbaycanca. Başqa izah yazma.`,
};

export const onsartPrompt = (ctx: { fənn: string; qayda: string; sinif: number }) =>
  `${ctx.sinif}-ci sinif şagirdi "${ctx.qayda}" (${ctx.fənn}) mövzusunu bilmir.
Bu mövzunu başa düşmək üçün əvvəl bilməli olduğu ƏN ASAN ön mövzunu tap və onu öyrət.
ÇIXIŞ: 1-ci sətir: ön mövzunun adı. Sonra maksimum 3 sətir sadə izah + 1 nümunə. Markdown yoxdur. Azərbaycanca.`;
