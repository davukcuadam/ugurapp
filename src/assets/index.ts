// Metro yalnız STATİK require('...') qəbul edir. Hər fayl öz sətri ilə yazılıb.
type Loader = () => any;

const safe = (fn: () => any): any => {
  try {
    return fn();
  } catch (e) {
    console.warn('[ASSETS] Yüklənmədi', e);
    return null;
  }
};

export const ASSETS: Record<string, Loader> = {
  logo: () => safe(() => require('../../assets/logo.png')),
  music: () => safe(() => require('../../assets/music.mp3')),
  intro: () => null, // intro.mp4 yoxdur
  tutorial: () => safe(() => require('../../assets/tutorial-groq.mp4')),
  petIdle: () => safe(() => require('../../assets/pet/agiz-qapali.png')),
  petTalk: () => safe(() => require('../../assets/pet/agiz-acik.png')),
  sozlerPdf: () => safe(() => require('../../assets/sozler.pdf')),
  // SFX
  sfxDogru: () => safe(() => require('../../assets/sounds/dogru.ogg')),
  sfxSehv: () => safe(() => require('../../assets/sounds/sehv.ogg')),
  sfxHisse: () => safe(() => require('../../assets/sounds/hisse-tamam.ogg')),
  sfxKlik: () => null,
  sfxFesil: () => safe(() => require('../../assets/sounds/hisse-tamam.ogg')),
  sfxStreak: () => null,
  sfxLevel: () => null,
};

export type AssetKey = keyof typeof ASSETS;
