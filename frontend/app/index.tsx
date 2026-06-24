import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import { router } from 'expo-router';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { formatFileSize } from '../src/utils/audioProcessor';
import { BannerAd, useRewardedAd } from '../src/components/AdMob';
import { APP_CONFIG } from '../src/config/appConfig';

export default function HomeScreen() {
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [isPreparing, setIsPreparing] = useState(false);
  
  // Rewarded Ad hook
  const { showAd, isLoaded: isAdLoaded, isLoading: isAdLoading } = useRewardedAd();

  const pickAudioFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'audio/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        setSelectedFile(file);
        console.log('Selected file:', file);
      }
    } catch (error) {
      console.error('Error picking file:', error);
      Alert.alert('Xatolik', 'Fayl tanlashda xatolik yuz berdi');
    }
  };

  const startProcessing = async () => {
    if (!selectedFile) {
      Alert.alert('Diqqat', 'Iltimos, audio fayl tanlang');
      return;
    }

    setIsPreparing(true);

    try {
      // Reklamasiz PRO versiya - to'g'ridan-to'g'ri ajratamiz
      if (APP_CONFIG.ads.skipAds) {
        console.log('🌟 PRO versiya - reklama yo\'q');
        navigateToProcessing();
        return;
      }

      // Reklamali versiya - rewarded ad ko'rsatamiz
      if (!isAdLoaded) {
        Alert.alert(
          'Reklama Yuklanmoqda',
          'Reklama hozircha tayyor emas. Iltimos, biroz kuting va qaytadan urinib ko\'ring.',
          [{ text: 'OK' }]
        );
        setIsPreparing(false);
        return;
      }

      // Reklamani ko'rsatamiz
      const rewardEarned = await showAd(
        () => {
          console.log('✅ Reward earned, allowing separation');
        },
        () => {
          console.log('Ad closed');
        }
      );

      if (rewardEarned) {
        navigateToProcessing();
      } else {
        Alert.alert(
          'Reklama Yopildi',
          'Audio ajratish uchun reklamani to\'liq ko\'rishingiz kerak. Iltimos, qaytadan urinib ko\'ring.',
          [{ text: 'OK' }]
        );
        setIsPreparing(false);
      }
    } catch (error) {
      console.error('Processing start error:', error);
      Alert.alert('Xatolik', 'Jarayon boshlanmadi. Qaytadan urinib ko\'ring.');
      setIsPreparing(false);
    }
  };

  const navigateToProcessing = () => {
    router.push({
      pathname: '/processing',
      params: {
        fileUri: selectedFile.uri,
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
      },
    });
    setIsPreparing(false);
  };

  const openTelegramBot = async () => {
    try {
      const supported = await Linking.canOpenURL(APP_CONFIG.telegramBot.url);
      if (supported) {
        await Linking.openURL(APP_CONFIG.telegramBot.url);
      } else {
        Alert.alert(
          'Telegram',
          `Telegram bot: @${APP_CONFIG.telegramBot.username}`,
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Telegram link error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <MaterialIcons name="music-note" size={60} color="#8B5CF6" />
          </View>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{APP_CONFIG.appName}</Text>
            {APP_CONFIG.isPremiumVersion && (
              <View style={styles.proLabelInHeader}>
                <MaterialIcons name="workspace-premium" size={14} color="#fff" />
                <Text style={styles.proLabelText}>PRO</Text>
              </View>
            )}
          </View>
          <Text style={styles.subtitle}>
            Ovoz va minusni ajratib bering
          </Text>
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <MaterialIcons name="offline-bolt" size={24} color="#10B981" />
            <Text style={styles.featureText}>To{'\u2019'}liq offline</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialIcons name="high-quality" size={24} color="#3B82F6" />
            <Text style={styles.featureText}>Yuqori sifat</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialIcons name="speed" size={24} color="#F59E0B" />
            <Text style={styles.featureText}>Tez ishlaydi</Text>
          </View>
        </View>

        {/* Telegram Bot Card */}
        <TouchableOpacity
          style={styles.telegramCard}
          onPress={openTelegramBot}
          activeOpacity={0.8}
          testID="telegram-bot-button"
        >
          <View style={styles.telegramIconContainer}>
            <FontAwesome name="telegram" size={32} color="#0088cc" />
          </View>
          <View style={styles.telegramInfo}>
            <Text style={styles.telegramTitle}>Bizning Telegram Bot</Text>
            <Text style={styles.telegramSubtitle}>
              @{APP_CONFIG.telegramBot.username}
            </Text>
          </View>
          <MaterialIcons name="chevron-right" size={28} color="#0088cc" />
        </TouchableOpacity>

        {/* File Selection */}
        <View style={styles.fileSection}>
          {selectedFile ? (
            <View style={styles.selectedFileCard} testID="selected-file-card">
              <View style={styles.fileIconContainer}>
                <MaterialIcons name="audiotrack" size={32} color="#8B5CF6" />
              </View>
              <View style={styles.fileInfo}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {selectedFile.name}
                </Text>
                <Text style={styles.fileSize}>
                  {formatFileSize(selectedFile.size || 0)}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setSelectedFile(null)}
                style={styles.removeButton}
                testID="remove-file-button"
              >
                <MaterialIcons name="close" size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={pickAudioFile}
              activeOpacity={0.7}
              testID="upload-audio-button"
            >
              <MaterialIcons name="cloud-upload" size={48} color="#8B5CF6" />
              <Text style={styles.uploadText}>Audio fayl yuklang</Text>
              <Text style={styles.uploadSubtext}>
                MP3, WAV, M4A, FLAC
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Process Button with Ad Status */}
        {selectedFile && (
          <>
            <TouchableOpacity
              style={[
                styles.processButton, 
                (isPreparing || (!APP_CONFIG.ads.skipAds && isAdLoading)) && styles.processButtonDisabled
              ]}
              onPress={startProcessing}
              disabled={isPreparing || (!APP_CONFIG.ads.skipAds && isAdLoading)}
              activeOpacity={0.8}
              testID="start-processing-button"
            >
              {isPreparing ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <>
                  <MaterialIcons name="play-circle-filled" size={28} color="#fff" />
                  <Text style={styles.processButtonText}>
                    {APP_CONFIG.ads.skipAds 
                      ? 'Ajratishni Boshlash' 
                      : `Reklamani ko${'\u2019'}rib ajratish`}
                  </Text>
                </>
              )}
            </TouchableOpacity>

            {/* Ad Status Indicator - Faqat reklamali versiyada */}
            {!APP_CONFIG.ads.skipAds && (
              <View style={styles.adStatusContainer}>
                <MaterialIcons 
                  name={isAdLoaded ? "check-circle" : "hourglass-empty"} 
                  size={16} 
                  color={isAdLoaded ? "#10B981" : "#F59E0B"} 
                />
                <Text style={styles.adStatusText}>
                  {isAdLoaded 
                    ? "Reklama tayyor - ajratishni boshlash mumkin" 
                    : "Reklama yuklanmoqda..."}
                </Text>
              </View>
            )}

            {/* PRO Badge - faqat reklamasiz versiyada */}
            {APP_CONFIG.ads.skipAds && (
              <View style={styles.proBadgeContainer}>
                <MaterialIcons name="workspace-premium" size={16} color="#F59E0B" />
                <Text style={styles.proBadgeText}>
                  PRO Versiya - Reklamasiz va Cheksiz
                </Text>
              </View>
            )}
          </>
        )}

        {/* Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Qanday ishlaydi?</Text>
          <View style={styles.infoSteps}>
            <View style={styles.infoStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepText}>Audio fayl yuklang</Text>
            </View>
            {!APP_CONFIG.ads.skipAds && (
              <View style={styles.infoStep}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>2</Text>
                </View>
                <Text style={styles.stepText}>
                  Qisqa reklamani ko{'\u2019'}ring
                </Text>
              </View>
            )}
            <View style={styles.infoStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>
                  {APP_CONFIG.ads.skipAds ? '2' : '3'}
                </Text>
              </View>
              <Text style={styles.stepText}>
                Ajratishni boshlang va natijani yuklab oling
              </Text>
            </View>
          </View>
        </View>

        {/* Footer Note */}
        <View style={styles.footerNote}>
          <MaterialIcons name="info-outline" size={14} color="#666" />
          <Text style={styles.footerText}>
            {APP_CONFIG.ads.skipAds 
              ? 'PRO Versiya - Cheksiz ajratish, reklamasiz' 
              : '1 reklama = 1 ta minus ajratish imkoni'}
          </Text>
        </View>
      </ScrollView>

      {/* Banner Ad at bottom */}
      {APP_CONFIG.ads.showBanner && <BannerAd />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0c0c',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 16,
  },
  logoContainer: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: '#8B5CF620',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  proLabelInHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
  },
  proLabelText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    marginTop: 8,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
    paddingHorizontal: 10,
  },
  featureItem: {
    alignItems: 'center',
    gap: 8,
  },
  featureText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  telegramCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#0088cc40',
  },
  telegramIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#0088cc20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  telegramInfo: {
    flex: 1,
    marginLeft: 16,
  },
  telegramTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  telegramSubtitle: {
    fontSize: 14,
    color: '#0088cc',
  },
  fileSection: {
    marginBottom: 24,
  },
  uploadButton: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#8B5CF6',
    borderStyle: 'dashed',
  },
  uploadText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginTop: 16,
  },
  uploadSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },
  selectedFileCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  fileIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#8B5CF620',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  fileName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  fileSize: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  removeButton: {
    padding: 8,
  },
  processButton: {
    backgroundColor: '#8B5CF6',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  processButtonDisabled: {
    opacity: 0.6,
  },
  processButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#fff',
  },
  adStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 24,
  },
  adStatusText: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  proBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 24,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#F59E0B15',
    borderRadius: 20,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#F59E0B30',
  },
  proBadgeText: {
    fontSize: 13,
    color: '#F59E0B',
    fontWeight: '600',
  },
  infoContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  infoSteps: {
    gap: 16,
  },
  infoStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  stepText: {
    fontSize: 15,
    color: '#D1D5DB',
    flex: 1,
  },
  footerNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  footerText: {
    fontSize: 12,
    color: '#666',
  },
});
