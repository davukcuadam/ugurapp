# Uğur Akademi

Azərbaycan dilində 5–11-ci sinif şagirdləri üçün oyunlaşdırılmış öyrənmə tətbiqi.

**Fənlər:** Azərbaycan dili · Riyaziyyat · İngilis dili

## Texnologiya

- Expo SDK 52 + React Native
- TypeScript (strict)
- expo-router
- Zustand + AsyncStorage
- react-native-reanimated
- Groq AI (openai/gpt-oss-120b)
- Manrope font

## İşə salmaq

```bash
npm install
npx expo start
```

## APK build (GitHub Actions)

Repo-ya push et → **Actions → Build Android APK** → bitəndə **Artifacts → ugur-akademi-apk** yüklə.

## APK build (EAS, alternativ)

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

## Struktur

- `app/` — ekranlar (expo-router)
- `src/data/mufredat/` — müfredat (ING 5 tam, digərləri skeleton)
- `src/store/` — user, events, progress, ayarlar
- `src/ai/` — Groq client + promptlar
- `src/lib/` — ses, xp, util
- `assets/` — logo, musiqi, pet, səslər, tutorial

## Qeyd

- Backend yoxdur, hər şey cihazda
- API açarı olmadan da əsas axın işləyir
- Riyaziyyat 5–11: 14 mövzu tipi üçün suallar kodla istehsal olunur (tekrarsız 30 sual), cavablar kodla hesablanır
- İngilis dili 5-ci sinif Articles fəsli tam məzmunla hazırdır

## Məzmun vəziyyəti
- Bütün fənlər (RİY, AZ, İNG) 5–11-ci siniflər üçün doludur; "tezliklə" fasil yoxdur.
- Hər fasildə: 2 hissəli ders izahı (qayda + diqqət) → 5+5 mini sual → imtahan.
- RİY: 30 sualluq imtahan (kodla istehsal). İNG: 20 sualluq imtahan. AZ: 20 suala qədər (cədvəl əsaslı mövzularda sual sayı azdır, imtahan mövcud sayla keçirilir; keçid həddi 80%).
- Suallar generator və cədvəllərdən gəlir: `src/data/mufredat/{riygen,dilgen}.ts`; ders izahları: `dersler.ts`.
- İNG 5: əl ilə yazılmış tam məzmun.
- AZ üslubiyyat / dil mövzularında bir neçə sual TAIM "Azərbaycan dili test bankı" (2022) kitabından seçilib (cavabları açarla yoxlanıb). Ümumi buraxılışdan əvvəl nəşriyyatdan icazə lazımdır.
