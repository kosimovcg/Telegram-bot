/**
 * AdMob Integration - Real Implementation
 * Rewarded Ads: 1 reklama = 1 minus ajratish
 */

import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import {
  BannerAd as GoogleBannerAd,
  BannerAdSize,
  RewardedAd,
  RewardedAdEventType,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

// ============================================
// REAL AdMob IDs (Production)
// ============================================
const PRODUCTION_AD_IDS = {
  // App ID - app.json da ham bor
  appId: 'ca-app-pub-9174580381841093~3984804009',
  
  // Rewarded Ad Unit ID (1 reklama = 1 minus)
  rewarded: 'ca-app-pub-9174580381841093/1449571780',
  
  // Banner Ad Unit ID (siz keyinchalik AdMob da yarating va shu yerga qo'ying)
  // Hozircha test ID
  banner: __DEV__ ? TestIds.BANNER : 'ca-app-pub-9174580381841093/1449571780',
};

// Development da test reklamalar, Production da haqiqiy
export const AD_UNIT_IDS = {
  rewarded: __DEV__ ? TestIds.REWARDED : PRODUCTION_AD_IDS.rewarded,
  banner: __DEV__ ? TestIds.BANNER : PRODUCTION_AD_IDS.banner,
};

// ============================================
// Rewarded Ad Hook
// 1 reklama ko'rilgach, 1 ta minus ajratish imkoni beradi
// ============================================
export function useRewardedAd() {
  const [rewardedAd, setRewardedAd] = useState<RewardedAd | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loadAd = useCallback(() => {
    if (isLoading || isLoaded) return;
    
    setIsLoading(true);
    console.log('🎬 Loading rewarded ad...');
    
    const ad = RewardedAd.createForAdRequest(AD_UNIT_IDS.rewarded, {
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
      (error) => {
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
      if (!rewardedAd || !isLoaded) {
        console.warn('⚠️ Ad not ready');
        resolve(false);
        return;
      }

      let earnedReward = false;

      const unsubscribeEarned = rewardedAd.addAdEventListener(
        RewardedAdEventType.EARNED_REWARD,
        (reward) => {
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
          
          // Reload for next time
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
  if (Platform.OS === 'web') {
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
        onAdFailedToLoad={(err) => {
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
