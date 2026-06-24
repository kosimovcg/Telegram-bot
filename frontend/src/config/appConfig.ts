/**
 * App Configuration
 * Bu yerda ilova sozlamalarini osongina o'zgartirishingiz mumkin
 */

export const APP_CONFIG = {
  // ============================================
  // App Info
  // ============================================
  appName: 'Vocal Separator',
  appVersion: '1.0.0',
  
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
    // 1 reklama = nechta ajratish imkoni
    rewardsPerAd: 1,
    
    // Banner reklamalar ko'rsatilsinmi
    showBanner: true,
    
    // Reklamani bo'sh o'tkazib yuborish (test uchun)
    skipAds: false,
  },
  
  // ============================================
  // AdMob IDs (Production)
  // ============================================
  admob: {
    appId: 'ca-app-pub-9174580381841093~3984804009',
    rewardedAdUnitId: 'ca-app-pub-9174580381841093/1449571780',
    // Banner Ad Unit ID - keyinchalik AdMob da yarating va shu yerga qo'ying
    bannerAdUnitId: 'ca-app-pub-9174580381841093/1449571780',
  },
  
  // ============================================
  // Audio Sozlamalari
  // ============================================
  audio: {
    // Qo'llab-quvvatlanadigan formatlar
    supportedFormats: ['mp3', 'wav', 'm4a', 'flac', 'ogg', 'aac'],
    
    // Maksimum fayl hajmi (MB)
    maxFileSizeMB: 100,
    
    // Output format
    outputFormat: 'm4a',
  },
  
  // ============================================
  // Premium/Subscription (kelajakda)
  // ============================================
  premium: {
    enabled: false, // Hozircha o'chiq
    productId: 'vocal_separator_premium_monthly',
    priceDisplay: '$2.99/oy',
  },
};
