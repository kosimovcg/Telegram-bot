/**
 * App Configuration
 * Bu yerda ilova sozlamalarini osongina o'zgartirishingiz mumkin
 * 
 * ============================================
 * MUHIM: 2 XIL VERSIYA UCHUN
 * ============================================
 * 
 * 🆓 BEPUL VERSIYA (Reklamali) - PlayMarket uchun:
 *    noAdsVersion: false  ← PlayMarket uchun shunday qiling
 * 
 * 💎 PREMIUM VERSIYA (Reklamasiz) - Telegram'da sotish uchun:
 *    noAdsVersion: true   ← Telegram orqali sotish uchun shunday qiling
 * 
 * ============================================
 */

// ⭐ BU YERNI O'ZGARTIRING - VERSIYANI TANLASH UCHUN
const NO_ADS_VERSION = false; // true = Reklamasiz (Telegram), false = Reklamali (PlayMarket)
// ============================================

export const APP_CONFIG = {
  // ============================================
  // App Info
  // ============================================
  appName: NO_ADS_VERSION ? 'Vocal Separator PRO' : 'Vocal Separator',
  appVersion: '1.0.0',
  isPremiumVersion: NO_ADS_VERSION, // PRO versiya belgisi
  
  // ============================================
  // Telegram Bot
  // ============================================
  telegramBot: {
    username: 'Clearvocalbot',
    url: 'https://t.me/Clearvocalbot',
    label: 'Telegram Bot',
  },
  
  // ============================================
  // Reklama Strategiyasi
  // ============================================
  ads: {
    // Reklamani umuman ko'rsatmaslik (PRO versiya uchun)
    skipAds: NO_ADS_VERSION,
    
    // Banner reklamalar ko'rsatilsinmi
    showBanner: !NO_ADS_VERSION,
    
    // 1 reklama = nechta ajratish imkoni
    rewardsPerAd: 1,
  },
  
  // ============================================
  // AdMob IDs (faqat reklamali versiyada ishlatiladi)
  // ============================================
  admob: {
    appId: 'ca-app-pub-9174580381841093~3984804009',
    rewardedAdUnitId: 'ca-app-pub-9174580381841093/1449571780',
    bannerAdUnitId: 'ca-app-pub-9174580381841093/1449571780',
  },
  
  // ============================================
  // Audio Sozlamalari
  // ============================================
  audio: {
    supportedFormats: ['mp3', 'wav', 'm4a', 'flac', 'ogg', 'aac'],
    maxFileSizeMB: 100,
    outputFormat: 'm4a',
  },
  
  // ============================================
  // Premium/Subscription (kelajakda)
  // ============================================
  premium: {
    enabled: false,
    productId: 'vocal_separator_premium_monthly',
    priceDisplay: '$2.99/oy',
  },
};
