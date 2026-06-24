/**
 * AdMob Integration Components
 * These are placeholders - user will add their AdMob IDs later
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

// Note: These are TEST IDs - User should replace with their own AdMob IDs
const AD_UNIT_IDS = {
  interstitial: Platform.select({
    ios: 'ca-app-pub-3940256099942544/4411468910', // Test ID
    android: 'ca-app-pub-3940256099942544/1033173712', // Test ID
  }),
  rewarded: Platform.select({
    ios: 'ca-app-pub-3940256099942544/1712485313', // Test ID
    android: 'ca-app-pub-3940256099942544/5224354917', // Test ID
  }),
  banner: Platform.select({
    ios: 'ca-app-pub-3940256099942544/2934735716', // Test ID
    android: 'ca-app-pub-3940256099942544/6300978111', // Test ID
  }),
};

/**
 * Interstitial Ad (Full screen after processing)
 */
export function useInterstitialAd() {
  const [isLoaded, setIsLoaded] = useState(false);

  const loadAd = async () => {
    try {
      // TODO: Implement actual AdMob loading
      console.log('Loading interstitial ad...');
      setIsLoaded(true);
    } catch (error) {
      console.error('Failed to load ad:', error);
    }
  };

  const showAd = async () => {
    try {
      if (isLoaded) {
        console.log('Showing interstitial ad...');
        // TODO: Implement actual ad display
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to show ad:', error);
      return false;
    }
  };

  return { loadAd, showAd, isLoaded };
}

/**
 * Banner Ad Component (Bottom of screen)
 */
export function BannerAd() {
  return (
    <View style={styles.bannerContainer}>
      <Text style={styles.bannerPlaceholder}>
        📢 Reklama joyi (AdMob banner)
      </Text>
    </View>
  );
}

/**
 * Ad Placeholder for development
 */
export function AdPlaceholder({ type }: { type: 'banner' | 'interstitial' | 'rewarded' }) {
  return (
    <View style={[styles.placeholder, type === 'banner' && styles.bannerPlaceholder]}>
      <Text style={styles.placeholderText}>
        {type === 'banner' ? '📢 Banner Reklama' : '🎬 Full Screen Reklama'}
      </Text>
      <Text style={styles.placeholderSubtext}>
        AdMob ID ni sozlanganda bu yerda reklama ko'rsatiladi
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    width: '100%',
    height: 60,
    backgroundColor: '#1a1a1a',
    borderTopWidth: 1,
    borderTopColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerPlaceholder: {
    fontSize: 12,
    color: '#666',
  },
  placeholder: {
    padding: 20,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
    marginVertical: 10,
  },
  placeholderText: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});

export { AD_UNIT_IDS };
