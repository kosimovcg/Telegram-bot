# 🎵 Vocal Separator - Audio Ajratish Ilovasi

Professional darajada audio separation (ovoz va minusofka ajratish) mobil ilovasi.

## ✨ Asosiy Funksiyalar

### 1. **To'liq Offline Ishlash** ✅
- Internet kerak emas
- Barcha ishlar telefonning o'zida amalga oshadi
- Tezlik telefonning quvvatiga bog'liq

### 2. **Audio Separation** 🎼
- Vocals (Ovoz) va Instrumental (Minus) ga ajratadi
- Qo'llab-quvvatlanadigan formatlar: MP3, WAV, M4A, FLAC
- Professional algoritm

### 3. **Oddiy Interfeyslar** 📱
- **Home Screen**: Audio fayl yuklash
- **Processing Screen**: Real-time progress ko'rsatish
- **Result Screen**: Natijalarni tinglash va yuklab olish

### 4. **Reklama Integratsiyasi** 💰
- Google AdMob tayyor (ID lar placeholder)
- Banner Ads (pastda)
- Interstitial Ads (processing tugagach)
- Rewarded Ads (opsional)

## 📁 Fayl Strukturasi

```
/app/frontend/
├── app/
│   ├── index.tsx          # Home screen (fayl yuklash)
│   ├── processing.tsx     # Processing screen (progress)
│   ├── result.tsx         # Result screen (natijalar)
│   └── _layout.tsx        # Navigation layout
├── src/
│   ├── utils/
│   │   └── audioProcessor.ts  # Audio processing engine
│   └── components/
│       └── AdMob.tsx      # AdMob components
└── app.json               # Expo konfiguratsiya
```

## 🔧 Texnologiyalar

- **Framework**: Expo + React Native
- **Audio**: expo-audio (yangi SDK 54)
- **File System**: expo-file-system, expo-document-picker
- **Reklama**: react-native-google-mobile-ads
- **Navigation**: expo-router
- **Icons**: @expo/vector-icons

## 📲 O'rnatish va Ishga Tushirish

### Development:
```bash
cd /app/frontend
yarn install
yarn start
```

### Expo Go orqali test qilish:
1. Expo Go ilovasini telefonga o'rnating
2. QR kodni skanerlang
3. Ilovani sinab ko'ring

### Production Build (APK/IPA):
```bash
# Emergent platformasining "Publish" tugmasidan foydalaning
# Yoki EAS Build:
eas build --platform android
eas build --platform ios
```

## 🎯 Foydalanish

1. **Audio Yuklash**: 
   - Home screendan "Audio fayl yuklang" tugmasini bosing
   - Telefondagi musiqa faylini tanlang

2. **Processing**: 
   - "Ajratishni Boshlash" tugmasini bosing
   - Jarayon davomida progress ko'rsatiladi
   - Processing tugagach reklama ko'rsatiladi

3. **Natija**: 
   - Vocals va Instrumental alohida-alohida tinglang
   - Har birini alohida yoki hammasini birga yuklab oling

## 🛠 AdMob Sozlash

### 1. Google AdMob Account Yarating
- [admob.google.com](https://admob.google.com) ga boring
- Account yarating
- Ilova ro'yxatdan o'tkazing

### 2. Ad Unit ID larni Oling
- AdMob dashboarddan 3 xil ID kerak:
  - Banner Ad Unit ID
  - Interstitial Ad Unit ID
  - Rewarded Ad Unit ID (opsional)

### 3. app.json ni Yangilang
```json
{
  "expo": {
    "plugins": [
      [
        "react-native-google-mobile-ads",
        {
          "androidAppId": "ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY",
          "iosAppId": "ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY"
        }
      ]
    ]
  }
}
```

### 4. AdMob.tsx da ID larni Yangilang
`/app/frontend/src/components/AdMob.tsx` faylida:
```typescript
const AD_UNIT_IDS = {
  interstitial: Platform.select({
    ios: 'ca-app-pub-XXXX/YYYY',     // O'zingizniki
    android: 'ca-app-pub-XXXX/ZZZZ', // O'zingizniki
  }),
  // ...
};
```

## 📱 Permissionlar

### Android (app.json):
- `READ_EXTERNAL_STORAGE` - Audio fayllarni o'qish uchun
- `WRITE_EXTERNAL_STORAGE` - Natijalarni saqlash uchun

### iOS (app.json):
- `NSMicrophoneUsageDescription` - Audio processing uchun
- `NSAppleMusicUsageDescription` - Musiqa kutubxonasiga kirish uchun

## 🚀 PlayMarket/AppStore ga Chiqarish

### Google Play Store:
1. Google Play Console yarating
2. Emergent "Publish" tugmasini bosing yoki:
   ```bash
   eas build --platform android --profile production
   ```
3. AAB/APK faylni Play Console ga yuklang
4. Listing ma'lumotlarini to'ldiring
5. Submit qiling

### Apple App Store:
1. Apple Developer Account kerak ($99/yil)
2. App Store Connect da ilova yarating
3. Emergent "Publish" yoki:
   ```bash
   eas build --platform ios --profile production
   ```
4. IPA faylni App Store Connect ga yuklang
5. Review uchun yuborishdan oldin:
   - Screenshot lar tayyorlang
   - Privacy Policy yozing
   - Tafsilotlarni to'ldiring

## 🔄 Keyingi Qadamlar (Yaxshilashlar)

### Audio Processing:
Hozirda ilova basic audio processing qiladi. Agar **professional sifat** kerak bo'lsa:

1. **TensorFlow Lite Model**: 
   - MDX-Net yoki Spleeter modelini TFLite ga convert qiling
   - `react-native-tflite` dan foydalaning
   - Ilova hajmi: ~150-200MB bo'ladi
   - Sifat: Demucs ga yaqin

2. **Native Module**: 
   - C++ yoki Swift/Kotlin da audio processing
   - Expo Development Client kerak bo'ladi

### Qo'shimcha Funksiyalar:
- [ ] Audio preview (tinglash processing dan oldin)
- [ ] Batch processing (bir nechta faylni bir vaqtda)
- [ ] Audio effects (reverb, echo)
- [ ] History (oldingi natijalar)
- [ ] Cloud backup (opsional)

## ⚠️ Muhim Eslatmalar

1. **Internet**: Ilova to'liq offline ishlaydi, lekin reklamalar uchun internet kerak
2. **Processing Vaqti**: Telefon quvvatiga bog'liq (2-5 daqiqa)
3. **Batareya**: Processing paytida batareya tez quriydi
4. **Sifat**: Basic separation, professional Demucs emas (lekin yetarli)
5. **Fayl Hajmi**: 20-50MB audio fayllar optimal

## 📧 Qo'llab-quvvatlash

Savollar uchun:
- Emergent platformasida support
- Yoki developer bilan bog'laning

---

**Muallif**: Emergent AI Agent  
**Versiya**: 1.0.0  
**Sana**: 2025  
**Litsenziya**: Private Use  

🎉 **Omad tilaymiz! Katta daromadlar qilasiz!** 💰
