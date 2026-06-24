/**
 * AdMob Integration - Real Implementation
 * Rewarded Ads: 1 reklama = 1 minus ajratish
 * Web da ishlamaydi - faqat native (iOS/Android) da
 */

import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

// Web da AdMob ni import qilmaymiz (ishlamaydi)
let GoogleBannerAd: any = null;
let BannerAdSize: any = null;
let RewardedAdLib: any = null;
let RewardedAdEventType: any = null;
let AdEventType: any = null;
let TestIds: any = { REWARDED: '', BANNER: '' };

if (Platform.OS !== 'web') {
  try {
    const ads = require('react-native-google-mobile-ads');
    GoogleBannerAd = ads.BannerAd;
    BannerAdSize = ads.BannerAdSize;
    RewardedAdLib = ads.RewardedAd;
    RewardedAdEventType = ads.RewardedAdEventType;
    AdEventType = ads.AdEventType;
    TestIds = ads.TestIds;
  } catch (e) {
    console.warn('Google Mobile Ads not available:', e);
  }
}

// ============================================
// REAL AdMob IDs (Production)
// ============================================
const PRODUCTION_AD_IDS = {
  appId: 'ca-app-pub-9174580381841093~3984804009',
  rewarded: 'ca-app-pub-9174580381841093/1449571780',
  banner: 'ca-app-pub-9174580381841093/1449571780',
};

// Development da test reklamalar, Production da haqiqiy
export const AD_UNIT_IDS = {
  rewarded: __DEV__ ? (TestIds.REWARDED || 'ca-app-pub-3940256099942544/5224354917') : PRODUCTION_AD_IDS.rewarded,
  banner: __DEV__ ? (TestIds.BANNER || 'ca-app-pub-3940256099942544/6300978111') : PRODUCTION_AD_IDS.banner,
};

// ============================================
// Rewarded Ad Hook
// ============================================
export function useRewardedAd() {
  const [rewardedAd, setRewardedAd] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loadAd = useCallback(() => {
    // Web da ishlamaydi - har doim "loaded" deb hisoblaymiz
    if (Platform.OS === 'web' || !RewardedAdLib) {
      setIsLoaded(true);
      return;
    }
    
    if (isLoading || isLoaded) return;
    
    setIsLoading(true);
    console.log('🎬 Loading rewarded ad...');
    
    const ad = RewardedAdLib.createForAdRequest(AD_UNIT_IDS.rewarded, {
      requestNonPersonalizedAdsOnly: false,
    });

    const unsubscribeLoaded = ad.addAdEventListener(
      RewardedAdEventType.LOADED,
      () => {
        console.log('✅ Rewarded ad loaded');
        setIsLoaded(true);
        setIsLoading(false);
      }
    );

    const unsubscribeError = ad.addAdEventListener(
      AdEventType.ERROR,
      (error: any) => {
        console.error('❌ Ad load error:', error);
        setIsLoaded(false);
        setIsLoading(false);
      }
    );

    ad.load();
    setRewardedAd(ad);

    return () => {
      unsubscribeLoaded();
      unsubscribeError();
    };
  }, [isLoading, isLoaded]);

  const showAd = useCallback((onReward: () => void, onClose?: () => void): Promise<boolean> => {
    return new Promise((resolve) => {
      // Web da reklamasiz to'g'ridan-to'g'ri reward beramiz
      if (Platform.OS === 'web' || !rewardedAd) {
        console.log('Web platform - skipping ad');
        onReward();
        if (onClose) onClose();
        resolve(true);
        return;
      }

      if (!isLoaded) {
        console.warn('⚠️ Ad not ready');
        resolve(false);
        return;
      }

      let earnedReward = false;

      const unsubscribeEarned = rewardedAd.addAdEventListener(
        RewardedAdEventType.EARNED_REWARD,
        (reward: any) => {
          console.log('🎁 User earned reward:', reward);
          earnedReward = true;
          onReward();
        }
      );

      const unsubscribeClosed = rewardedAd.addAdEventListener(
        AdEventType.CLOSED,
        () => {
          console.log('🚪 Ad closed');
          unsubscribeEarned();
          unsubscribeClosed();
          setIsLoaded(false);
          setRewardedAd(null);
          
          setTimeout(() => loadAd(), 500);
          
          if (onClose) onClose();
          resolve(earnedReward);
        }
      );

      try {
        rewardedAd.show();
      } catch (error) {
        console.error('Show ad error:', error);
        resolve(false);
      }
    });
  }, [rewardedAd, isLoaded, loadAd]);

  // Auto-load on mount
  useEffect(() => {
    loadAd();
  }, []);

  return { showAd, isLoaded, isLoading, loadAd };
}

// ============================================
// Banner Ad Component
// ============================================
export function BannerAd() {
  const [error, setError] = useState(false);

  if (error) {
    return null;
  }

  // On web, return placeholder
  if (Platform.OS === 'web' || !GoogleBannerAd) {
    return (
      <View style={styles.webPlaceholder}>
        <Text style={styles.webPlaceholderText}>📱 Banner Reklama (mobil ilovada)</Text>
      </View>
    );
  }

  return (
    <View style={styles.bannerContainer}>
      <GoogleBannerAd
        unitId={AD_UNIT_IDS.banner}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: false,
        }}
        onAdFailedToLoad={(err: any) => {
          console.error('Banner ad error:', err);
          setError(true);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#0c0c0c',
    paddingVertical: 4,
  },
  webPlaceholder: {
    width: '100%',
    height: 60,
    backgroundColor: '#1a1a1a',
    borderTopWidth: 1,
    borderTopColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webPlaceholderText: {
    fontSize: 12,
    color: '#666',
  },
});
