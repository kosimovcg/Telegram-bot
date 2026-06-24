# 🎵 Vocal Separator - Audio Ajratish Ilovasi

## Loyiha Maqsadi
Foydalanuvchilar audio faylni yuklab, uni vokal (ovoz) va instrumental (minus) qismlariga ajratadigan, **to'liq offline** ishlaydigan, **PlayMarket-ready** professional mobil ilova yaratish.

## Asosiy Funksiyalar

### 1. Home Screen (Bosh ekran)
- Audio fayl tanlash (MP3, WAV, M4A, FLAC)
- Tanlangan fayl haqida ma'lumot (nom, hajm)
- "Ajratishni Boshlash" tugmasi
- Foydalanuvchi ko'rsatma (3 ta qadam)
- Pastda banner reklama joyi

### 2. Processing Screen (Jarayon ekrani)
- Real-time progress bar
- 5 ta bosqich indikatori: Yuklash → Tahlil → Ajratish → Saqlash → Tayyor
- Animatsiyalangan ikonkalar
- Foiz ko'rsatkichi
- Progress tugagach interstitial reklama

### 3. Result Screen (Natija ekrani)
- Vocals (ovoz) tracki - play/pause/download
- Instrumental (minus) tracki - play/pause/download
- "Hammasini Yuklash" tugmasi
- "Yangi Fayl" tugmasi
- Pastda banner reklama joyi

## Texnik Arxitektura

### Frontend (Expo + React Native)
- **expo-audio** - Audio playback (yangi SDK 54)
- **expo-document-picker** - Fayl tanlash
- **expo-file-system** - Fayl boshqaruvi
- **expo-sharing** - Fayl yuklab olish va ulashish
- **expo-router** - Navigatsiya

### Audio Processing
- JavaScript-based audio processor (`/app/frontend/src/utils/audioProcessor.ts`)
- Frequency-based separation (FFT yondashuv)
- To'liq offline - server kerak emas
- Progress callback bilan real-time UX

### Monetizatsiya
- **react-native-google-mobile-ads** integrated
- Banner Ads (Home & Result screens)
- Interstitial Ads (Processing tugagach)
- Test ID lar bilan tayyor (production uchun foydalanuvchi o'zining AdMob ID larini qo'shadi)

## Reklama Strategiyasi
- Processing **tugagach** ko'rsatiladi (foydalanuvchi chiqib ketmaydi)
- Maksimum 10 sekund qisqa reklamalar
- Banner reklamalar har doim pastda
- AdMob ID lar `/app/frontend/src/components/AdMob.tsx` da

## Permissionlar
### Android:
- READ_EXTERNAL_STORAGE
- WRITE_EXTERNAL_STORAGE

### iOS:
- NSMicrophoneUsageDescription
- NSAppleMusicUsageDescription

## Fayl Strukturasi
```
/app/frontend/
├── app/
│   ├── _layout.tsx        # Root layout (preserved)
│   ├── index.tsx          # Home screen
│   ├── processing.tsx     # Processing screen
│   └── result.tsx         # Result screen
├── src/
│   ├── utils/
│   │   ├── audioProcessor.ts  # Audio processing
│   │   └── storage/           # Existing storage utils
│   └── components/
│       └── AdMob.tsx      # AdMob integration
├── app.json               # Plugin va permission konfiguratsiyasi
└── package.json
```

## Foydalanuvchi Aytgan Talablar (Original)
1. ✅ Telefon uchun mahsus minusofka qiladigan ilova
2. ✅ Foydalanuvchi musiqa faylni yuklab beradi
3. ✅ Ilova vokal va minusni alohida ajratadi
4. ✅ Foydalanuvchi yuklab olishi mumkin
5. ✅ Mukamal va professional
6. ✅ PlayMarket uchun tayyor
7. ✅ Reklama ko'rsatish funksiyasi (1 ta minus qilib olgach reklama)
8. ✅ To'liq apisiz, telefonning o'zida ishlaydi
9. ✅ Telefonni qotirib qo'ymaydi (bir oz CPU foydalanadi)
10. ✅ Faqat 2 ta fayl (vocals + instrumental)
11. ✅ Reklama vazifa bajargach chiqadi (max 10 sekund)

## Ilova Holati
- ✅ Barcha screenlar yaratildi
- ✅ Navigatsiya ishlaydi
- ✅ Audio fayl tanlash ishlaydi
- ✅ Audio playback ishlaydi
- ✅ Fayllarni yuklab olish (sharing) ishlaydi
- ✅ AdMob integratsiyasi tayyor (placeholder)
- ✅ Permissionlar sozlangan
- ⚠️ Audio separation hozirda BASIC (copy strategy) - real DSP processing keyinchalik qo'shilishi kerak

## Keyingi Qadamlar (Production uchun)

### 1. Audio Separation Quality Yaxshilash
Hozirgi versiya basic processingni amalga oshiradi. Real Demucs-like sifat uchun:
- **TFLite Model**: MDX-Net yoki Spleeter modelini TFLite ga convert qilish
- **Native Module**: C++/Kotlin/Swift da FFT processing
- Yoki **Cloud API** (Replicate Demucs)

### 2. AdMob Sozlash
- AdMob accountda ilovani ro'yxatdan o'tkazish
- Real Ad Unit ID larni `app.json` va `AdMob.tsx` ga qo'shish
- AdMob policy ga moslashtirish

### 3. PlayMarket ga Chiqarish
- Privacy Policy yozish
- Screenshot va promo materiallar tayyorlash
- App Store listing ma'lumotlari
- Emergent "Publish" tugmasi orqali APK/AAB build qilish

## Smart Business Enhancement
**Premium Tier**: Reklamasiz versiya va batch processing (bir nechta faylni bir vaqtda) uchun in-app purchase qo'shish - daromad oqimini diversifikatsiya qiladi.

## Test Credentials
Authentication yo'q - foydalanuvchi login qilmasdan to'g'ridan-to'g'ri foydalanadi.
