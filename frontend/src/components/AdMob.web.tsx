/**
 * AdMob Stub for Web Platform
 * Web da AdMob ishlamaydi - bo'sh stub
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const AD_UNIT_IDS = {
  rewarded: '',
  banner: '',
};

export function useRewardedAd() {
  return {
    showAd: async (onReward: () => void, onClose?: () => void): Promise<boolean> => {
      console.log('Web - reklama yo\'q, to\'g\'ridan-to\'g\'ri reward beriladi');
      onReward();
      if (onClose) onClose();
      return true;
    },
    isLoaded: true,
    isLoading: false,
    loadAd: () => {},
  };
}

export function BannerAd() {
  return (
    <View style={styles.webPlaceholder}>
      <Text style={styles.webPlaceholderText}>📱 Banner Reklama (faqat mobil ilovada)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
