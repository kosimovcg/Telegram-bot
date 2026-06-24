import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { Audio } from 'expo-audio';
import * as Sharing from 'expo-sharing';
import { BannerAd } from '../src/components/AdMob';
import { APP_CONFIG } from '../src/config/appConfig';

type AudioTrack = 'vocals' | 'instrumental' | null;

export default function ResultScreen() {
  const params = useLocalSearchParams();
  const { vocalsUri, instrumentalUri, fileName } = params;

  const [playingTrack, setPlayingTrack] = useState<AudioTrack>(null);
  const [vocalsSound, setVocalsSound] = useState<Audio.Sound | null>(null);
  const [instrumentalSound, setInstrumentalSound] = useState<Audio.Sound | null>(null);

  useEffect(() => {
    // Configure audio mode
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });

    return () => {
      // Cleanup
      if (vocalsSound) {
        vocalsSound.unloadAsync();
      }
      if (instrumentalSound) {
        instrumentalSound.unloadAsync();
      }
    };
  }, []);

  const playAudio = async (track: 'vocals' | 'instrumental') => {
    try {
      // Stop other track if playing
      if (playingTrack && playingTrack !== track) {
        await stopAudio(playingTrack);
      }

      const uri = track === 'vocals' ? vocalsUri : instrumentalUri;
      const existingSound = track === 'vocals' ? vocalsSound : instrumentalSound;

      if (existingSound) {
        const status = await existingSound.getStatusAsync();
        if (status.isLoaded) {
          if (playingTrack === track) {
            // Pause if currently playing
            await existingSound.pauseAsync();
            setPlayingTrack(null);
          } else {
            // Resume playing
            await existingSound.playAsync();
            setPlayingTrack(track);
          }
        }
      } else {
        // Load and play new sound
        const { sound } = await Audio.Sound.createAsync(
          { uri: uri as string },
          { shouldPlay: true },
          (status) => {
            if (status.isLoaded && status.didJustFinish) {
              setPlayingTrack(null);
            }
          }
        );

        if (track === 'vocals') {
          setVocalsSound(sound);
        } else {
          setInstrumentalSound(sound);
        }
        setPlayingTrack(track);
      }
    } catch (error) {
      console.error('Play error:', error);
      Alert.alert('Xatolik', 'Audio ni ijro etishda xatolik yuz berdi');
    }
  };

  const stopAudio = async (track: 'vocals' | 'instrumental') => {
    try {
      const sound = track === 'vocals' ? vocalsSound : instrumentalSound;
      if (sound) {
        await sound.stopAsync();
        setPlayingTrack(null);
      }
    } catch (error) {
      console.error('Stop error:', error);
    }
  };

  const downloadFile = async (track: 'vocals' | 'instrumental') => {
    try {
      const uri = track === 'vocals' ? vocalsUri : instrumentalUri;
      const trackName = track === 'vocals' ? 'vocals' : 'instrumental';
      const originalName = (fileName as string).replace(/\.[^/.]+$/, '');
      const newFileName = `${originalName}_${trackName}.m4a`;

      // Check if sharing is available
      const isAvailable = await Sharing.isAvailableAsync();
      
      if (isAvailable) {
        await Sharing.shareAsync(uri as string, {
          dialogTitle: `${trackName} ni saqlash`,
          mimeType: 'audio/m4a',
          UTI: 'public.audio',
        });
      } else {
        Alert.alert(
          'Ma\'lumot',
          `Fayl manzili: ${uri}\nFaylni qo'lda nusxalashingiz mumkin.`
        );
      }
    } catch (error) {
      console.error('Download error:', error);
      Alert.alert('Xatolik', 'Faylni saqlashda xatolik yuz berdi');
    }
  };

  const downloadBoth = async () => {
    try {
      await downloadFile('vocals');
      setTimeout(() => {
        downloadFile('instrumental');
      }, 500);
    } catch (error) {
      console.error('Download both error:', error);
    }
  };

  const goHome = () => {
    // Cleanup sounds before navigating
    if (vocalsSound) {
      vocalsSound.unloadAsync();
    }
    if (instrumentalSound) {
      instrumentalSound.unloadAsync();
    }
    router.replace('/');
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
        {/* Success Header */}
        <View style={styles.header}>
          <View style={styles.successIcon}>
            <MaterialIcons name="check-circle" size={60} color="#10B981" />
          </View>
          <Text style={styles.title}>Tayyor!</Text>
          <Text style={styles.subtitle}>
            Audio muvaffaqiyatli ajratildi
          </Text>
        </View>

        {/* Audio Tracks */}
        <View style={styles.tracksContainer}>
          {/* Vocals Track */}
          <View style={styles.trackCard}>
            <View style={styles.trackHeader}>
              <View style={styles.trackIconContainer}>
                <MaterialIcons name="mic" size={28} color="#8B5CF6" />
              </View>
              <View style={styles.trackInfo}>
                <Text style={styles.trackTitle}>Vocals (Ovoz)</Text>
                <Text style={styles.trackSubtitle}>Faqat vokal qism</Text>
              </View>
            </View>

            <View style={styles.trackActions}>
              <TouchableOpacity
                style={[styles.playButton, playingTrack === 'vocals' && styles.playButtonActive]}
                onPress={() => playAudio('vocals')}
              >
                <MaterialIcons
                  name={playingTrack === 'vocals' ? 'pause' : 'play-arrow'}
                  size={24}
                  color="#fff"
                />
                <Text style={styles.playButtonText}>
                  {playingTrack === 'vocals' ? 'Pauza' : 'Tinglash'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.downloadButton}
                onPress={() => downloadFile('vocals')}
              >
                <MaterialIcons name="download" size={24} color="#8B5CF6" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Instrumental Track */}
          <View style={styles.trackCard}>
            <View style={styles.trackHeader}>
              <View style={styles.trackIconContainer}>
                <MaterialIcons name="piano" size={28} color="#3B82F6" />
              </View>
              <View style={styles.trackInfo}>
                <Text style={styles.trackTitle}>Instrumental (Minus)</Text>
                <Text style={styles.trackSubtitle}>Faqat musiqa qism</Text>
              </View>
            </View>

            <View style={styles.trackActions}>
              <TouchableOpacity
                style={[styles.playButton, playingTrack === 'instrumental' && styles.playButtonActive]}
                onPress={() => playAudio('instrumental')}
              >
                <MaterialIcons
                  name={playingTrack === 'instrumental' ? 'pause' : 'play-arrow'}
                  size={24}
                  color="#fff"
                />
                <Text style={styles.playButtonText}>
                  {playingTrack === 'instrumental' ? 'Pauza' : 'Tinglash'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.downloadButton}
                onPress={() => downloadFile('instrumental')}
              >
                <MaterialIcons name="download" size={24} color="#3B82F6" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Download All Button */}
        <TouchableOpacity
          style={styles.downloadAllButton}
          onPress={downloadBoth}
        >
          <MaterialIcons name="download" size={24} color="#fff" />
          <Text style={styles.downloadAllText}>Hammasini Yuklash</Text>
        </TouchableOpacity>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.newButton}
            onPress={goHome}
            testID="new-file-button"
          >
            <MaterialIcons name="add" size={24} color="#8B5CF6" />
            <Text style={styles.newButtonText}>Yangi Fayl</Text>
          </TouchableOpacity>
        </View>

        {/* Telegram Bot Card */}
        <TouchableOpacity
          style={styles.telegramCard}
          onPress={openTelegramBot}
          activeOpacity={0.8}
          testID="result-telegram-button"
        >
          <View style={styles.telegramIconContainer}>
            <FontAwesome name="telegram" size={28} color="#0088cc" />
          </View>
          <View style={styles.telegramInfo}>
            <Text style={styles.telegramTitle}>Telegram Bot</Text>
            <Text style={styles.telegramSubtitle}>
              @{APP_CONFIG.telegramBot.username}
            </Text>
          </View>
          <MaterialIcons name="open-in-new" size={24} color="#0088cc" />
        </TouchableOpacity>

        {/* Info */}
        <View style={styles.infoBox}>
          <MaterialIcons name="info-outline" size={20} color="#9CA3AF" />
          <Text style={styles.infoText}>
            Fayllar qurilmangizda saqlanadi va istalgan vaqt o{'\u2019'}chirishingiz mumkin.
          </Text>
        </View>
      </ScrollView>

      {/* Banner Ad */}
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
    marginBottom: 32,
    marginTop: 20,
  },
  successIcon: {
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  tracksContainer: {
    gap: 16,
    marginBottom: 24,
  },
  trackCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  trackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  trackIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#8B5CF620',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackInfo: {
    flex: 1,
    marginLeft: 16,
  },
  trackTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  trackSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  trackActions: {
    flexDirection: 'row',
    gap: 12,
  },
  playButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    padding: 14,
  },
  playButtonActive: {
    backgroundColor: '#7C3AED',
  },
  playButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  downloadButton: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  downloadAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#10B981',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  downloadAllText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  actionButtons: {
    marginBottom: 16,
  },
  telegramCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#0088cc40',
  },
  telegramIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0088cc20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  telegramInfo: {
    flex: 1,
    marginLeft: 14,
  },
  telegramTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  telegramSubtitle: {
    fontSize: 13,
    color: '#0088cc',
  },
  newButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#8B5CF6',
  },
  newButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B5CF6',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 20,
  },
});
