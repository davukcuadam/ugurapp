import { Audio, AVPlaybackStatus } from 'expo-av';
import { ASSETS } from '../assets';
import { useAyarlarStore } from '../store/ayarlar';

let musicSound: Audio.Sound | null = null;
let sfxCache: Record<string, Audio.Sound> = {};
let currentVolume = 0.35;
let isMusicPlaying = false;

export async function initAudio() {
  try {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: false,
      staysActiveInBackground: false,
      shouldDuckAndroid: true,
    });
  } catch (e) {
    console.warn('Audio mode error', e);
  }
}

export async function playMusic(volume = 0.35) {
  const { musiqiAçıq } = useAyarlarStore.getState();
  if (!musiqiAçıq) return;

  try {
    const source = ASSETS.music();
    if (!source) return;

    if (musicSound) {
      await musicSound.setVolumeAsync(volume);
      if (!isMusicPlaying) {
        await musicSound.playAsync();
        isMusicPlaying = true;
      }
      currentVolume = volume;
      return;
    }

    const { sound } = await Audio.Sound.createAsync(source, {
      isLooping: true,
      volume,
      shouldPlay: true,
    });
    musicSound = sound;
    isMusicPlaying = true;
    currentVolume = volume;
  } catch (e) {
    console.warn('Music play error', e);
  }
}

export async function setMusicVolume(volume: number, fadeMs = 300) {
  if (!musicSound) return;
  try {
    // simple set, real fade would need interval
    await musicSound.setVolumeAsync(volume);
    currentVolume = volume;
  } catch {}
}

export async function pauseMusic() {
  if (musicSound && isMusicPlaying) {
    try {
      await musicSound.pauseAsync();
      isMusicPlaying = false;
    } catch {}
  }
}

export async function resumeMusic() {
  if (musicSound && !isMusicPlaying) {
    const { musiqiAçıq } = useAyarlarStore.getState();
    if (!musiqiAçıq) return;
    try {
      await musicSound.playAsync();
      isMusicPlaying = true;
    } catch {}
  }
}

export async function stopMusic() {
  if (musicSound) {
    try {
      await musicSound.stopAsync();
      await musicSound.unloadAsync();
    } catch {}
    musicSound = null;
    isMusicPlaying = false;
  }
}

type SfxKey = 'dogru' | 'sehv' | 'hisse' | 'klik' | 'fesil' | 'streak' | 'level';

const SFX_MAP: Record<SfxKey, () => any> = {
  dogru: ASSETS.sfxDogru,
  sehv: ASSETS.sfxSehv,
  hisse: ASSETS.sfxHisse,
  klik: ASSETS.sfxKlik,
  fesil: ASSETS.sfxFesil,
  streak: ASSETS.sfxStreak,
  level: ASSETS.sfxLevel,
};

export async function playSfx(key: SfxKey, volume = 0.7) {
  const { effektlərAçıq } = useAyarlarStore.getState();
  if (!effektlərAçıq) return;

  try {
    // stop previous same sfx if playing
    if (sfxCache[key]) {
      try {
        await sfxCache[key].stopAsync();
      } catch {}
    }

    const source = SFX_MAP[key]();
    if (!source) return;

    if (sfxCache[key]) {
      await sfxCache[key].replayAsync();
      return;
    }

    const { sound } = await Audio.Sound.createAsync(source, {
      volume,
      shouldPlay: true,
    });
    sfxCache[key] = sound;
    sound.setOnPlaybackStatusUpdate((status: AVPlaybackStatus) => {
      if (status.isLoaded && status.didJustFinish) {
        // keep cached for reuse
      }
    });
  } catch (e) {
    // silent fail for missing sfx
  }
}

export async function preloadSfx() {
  const keys: SfxKey[] = ['dogru', 'sehv', 'hisse'];
  for (const k of keys) {
    try {
      const source = SFX_MAP[k]();
      if (source && !sfxCache[k]) {
        const { sound } = await Audio.Sound.createAsync(source, { volume: 0 });
        sfxCache[k] = sound;
      }
    } catch {}
  }
}
