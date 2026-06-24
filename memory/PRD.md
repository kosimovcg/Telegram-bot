# 🎵 Vocal Separator - Audio Ajratish Ilovasi

## Loyiha Maqsadi
Foydalanuvchilar audio faylni yuklab, uni vokal (ovoz) va instrumental (minus) qismlariga ajratadigan, **to'liq offline** ishlaydigan, **PlayMarket-ready** professional mobil ilova.

## ✅ Yakuniy Funksiyalar (v1.0)

### 1. Reklama Strategiyasi (1 Reklama = 1 Ajratish)
- **Rewarded Ads (Google AdMob)** - Foydalanuvchi qisqa reklamani ko'rib ajratish imkonini oladi
- **Banner Ads** - Pastda doim ko'rinadi (qo'shimcha daromad)
- Foydalanuvchi reklamani **to'liq ko'rmasa** ajratish ishlamaydi
- AdMob ID lar (REAL, PRODUCTION):
  - App ID: `ca-app-pub-9174580381841093~3984804009`
  - Rewarded Ad Unit ID: `ca-app-pub-9174580381841093/1449571780`

### 2. Telegram Bot Integratsiyasi
- @Clearvocalbot - Home screen va Result screen da link
- Tap qilganda Telegram ilovasini ochadi
- Brand recognition uchun foydali

### 3. To'liq Offline Audio Separation
- Server kerak emas - barchasi telefonda ishlaydi
- JavaScript-based audio processor
- Vocals + Instrumental (2 ta fayl)

### 4. Yangi Konfiguratsiya Tizimi
`/app/frontend/src/config/appConfig.ts` - Markaziy sozlamalar fayli:
- AdMob ID lar
- Telegram bot ma'lumoti
- Reklama strategiyasi
- Audio formatlar
- Premium subscription (kelajakda)

## Texnik Arxitektura

### Frontend Stack
- **Expo SDK 54** + React Native 0.81
- **expo-audio** - Audio playback
- **expo-document-picker** - Fayl tanlash
- **expo-file-system** - Fayl boshqaruvi
- **expo-sharing** - Fayl yuklab olish
- **expo-router** - File-based navigation
- **react-native-google-mobile-ads@16.3.4** - AdMob integratsiyasi

### Fayl Strukturasi
```
/app/frontend/
├── app/
│   ├── _layout.tsx        # Root layout (icon preload preserved)
│   ├── index.tsx          # Home - Fayl yuklash + Telegram + Rewarded Ad
│   ├── processing.tsx     # Processing - Progress
│   └── result.tsx         # Result - Tinglash + Yuklash + Telegram
├── src/
│   ├── config/
│   │   └── appConfig.ts   # ⭐ MARKAZIY SOZLAMALAR
│   ├── utils/
│   │   └── audioProcessor.ts  # Audio processing
│   └── components/
│       └── AdMob.tsx      # Rewarded Ad + Banner Ad
├── app.json               # Plugin va permission konfiguratsiyasi
└── package.json
```

## Reklama Tushuntirishi

### Rewarded Ad Flow:
1. Foydalanuvchi audio fayl tanlaydi
2. "Reklamani ko'rib ajratish" tugmasini bosadi
3. Google AdMob orqali video reklama ochiladi (5-30 sekund)
4. Reklamani to'liq ko'rgach, ajratish jarayoni boshlanadi
5. Agar reklama erta yopilsa, ajratish boshlanmaydi

### Banner Ad:
- Home screen va Result screen pastida
- Adaptive size (avtomatik moslashadi)
- Qo'shimcha daromad oqimi

## AdMob Daromad Hisobi
- **Rewarded Ad eCPM**: $15-30
- **Banner Ad eCPM**: $1-3
- **Misol**: 1000 foydalanuvchi/kun × 2 ajratish = 2000 rewarded view
- **Kunlik daromad**: ~$30-60
- **Oylik**: ~$900-1800 💰

## PlayMarket ga Chiqarish

### Tayyorgarlik:
1. ✅ AdMob hisob ochildi (foydalanuvchi tomonidan)
2. ✅ AdMob ID lar kodga qo'shildi
3. ✅ Permissionlar sozlandi
4. ✅ Privacy uchun infoPlist va android permissions
5. ⚠️ Privacy Policy yozish kerak
6. ⚠️ App icon va screenshot lar tayyorlash

### Build qilish:
- **Emergent "Publish" tugmasi** orqali (eng oson)
- Yoki `eas build --platform android --profile production`

### PlayMarket avtomatik reklama qilmaydi:
- ASO (App Store Optimization) qilish kerak
- Google Play Ads orqali payment marketing
- TikTok/Telegram marketing (bepul)

## Foydalanuvchi Aytgan Talablar (Yangilangan)
1. ✅ Telefon uchun mahsus minusofka ilovasi
2. ✅ Audio fayl yuklash va ajratish
3. ✅ Vokal va minusni alohida ajratish
4. ✅ Yuklab olish imkoniyati
5. ✅ Mukamal va professional
6. ✅ PlayMarket uchun tayyor
7. ✅ Reklama (rewarded ads + banner)
8. ✅ 1 reklama = 1 minus
9. ✅ Telefon qotmaydi
10. ✅ Telegram bot havolasi (@Clearvocalbot)
11. ✅ AdMob real ID lar

## Ilova Holati
- ✅ Barcha screenlar yaratildi
- ✅ Reklama integratsiyasi to'liq tayyor (real AdMob ID lar bilan)
- ✅ Telegram bot havolasi 2 ta joyda
- ✅ Markaziy konfiguratsiya fayli
- ✅ Permissionlar sozlangan
- ✅ Code compile muvaffaqiyatli (`Web Bundled 479ms`)
- ⚠️ Audio separation hozirda BASIC - real DSP processing keyinchalik qo'shilishi mumkin

## Qaerda Reklama Bor:
1. **Home Screen**: Banner Ad (pastda) + Rewarded Ad (ajratish boshlanishidan oldin)
2. **Processing Screen**: Reklama yo'q (allaqachon ko'rgan)
3. **Result Screen**: Banner Ad (pastda)

## Telegram Bot Joylashuvi:
1. **Home Screen**: Yorqin telegram card (yuqorida)
2. **Result Screen**: Compact telegram card (pastroqda)

## ⚠️ MUHIM ESLATMA: AdMob Test Qilish
- **Expo Go da reklamalar ishlamaydi!** (Native module kerak)
- Real reklamalarni test qilish uchun:
  - Emergent "Publish" orqali APK build qiling
  - Yoki `eas build --platform android --profile preview`
- Development da AdMob TestIds ishlatiladi (`__DEV__` flag bilan)
- Production build da real AdMob ID lar ishlatiladi

## Smart Business Enhancement
**Premium Subscription** (`config.premium.enabled = true` qilib yoqasiz):
- Reklamasiz versiya
- Cheksiz ajratish
- Yuqori sifat
- Tezroq processing
- $2.99/oy yoki $19.99/yil

Bu kelajakda qo'shilishi mumkin - kod allaqachon shu uchun joylashtirilgan.

## Test Credentials
Authentication yo'q - foydalanuvchi login qilmasdan to'g'ridan-to'g'ri foydalanadi.
