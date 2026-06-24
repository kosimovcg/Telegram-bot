import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { AudioProcessor, ProcessingProgress } from '../src/utils/audioProcessor';
import { useInterstitialAd } from '../src/components/AdMob';

export default function ProcessingScreen() {
  const params = useLocalSearchParams();
  const { fileUri, fileName } = params;

  const [progress, setProgress] = useState<ProcessingProgress>({
    stage: 'loading',
    percent: 0,
    message: 'Boshlanyapti...',
  });

  const [pulseAnim] = useState(new Animated.Value(1));
  const { loadAd, showAd } = useInterstitialAd();

  useEffect(() => {
    // Load ad in background
    loadAd();

    // Start pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Start processing
    processAudio();
  }, []);

  const processAudio = async () => {
    try {
      const processor = new AudioProcessor((prog) => {
        setProgress(prog);
      });

      const result = await processor.separateAudio(fileUri as string);

      // Show ad after processing
      const adShown = await showAd();
      
      // Small delay before navigating
      setTimeout(() => {
        router.replace({
          pathname: '/result',
          params: {
            vocalsUri: result.vocalsUri,
            instrumentalUri: result.instrumentalUri,
            fileName: fileName,
          },
        });
      }, adShown ? 1000 : 500);

    } catch (error) {
      console.error('Processing error:', error);
      Alert.alert(
        'Xatolik',
        'Audio faylni qayta ishlashda xatolik yuz berdi',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    }
  };

  const getStageIcon = () => {
    switch (progress.stage) {
      case 'loading':
        return 'file-download';
      case 'analyzing':
        return 'analytics';
      case 'separating':
        return 'filter-alt';
      case 'saving':
        return 'save';
      case 'complete':
        return 'check-circle';
      default:
        return 'hourglass-empty';
    }
  };

  const getStageColor = () => {
    switch (progress.stage) {
      case 'complete':
        return '#10B981';
      case 'separating':
        return '#8B5CF6';
      default:
        return '#3B82F6';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.content}>
        {/* Animated Icon */}
        <Animated.View
          style={[
            styles.iconContainer,
            { transform: [{ scale: pulseAnim }] },
          ]}
        >
          <MaterialIcons
            name={getStageIcon()}
            size={80}
            color={getStageColor()}
          />
        </Animated.View>

        {/* Progress Text */}
        <Text style={styles.title}>{progress.message}</Text>
        <Text style={styles.fileName} numberOfLines={1}>
          {fileName}
        </Text>

        {/* Progress Bar */}
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBarBackground}>
            <Animated.View
              style={[
                styles.progressBarFill,
                {
                  width: `${progress.percent}%`,
                  backgroundColor: getStageColor(),
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>{progress.percent}%</Text>
        </View>

        {/* Stage Indicators */}
        <View style={styles.stagesContainer}>
          {['loading', 'analyzing', 'separating', 'saving', 'complete'].map(
            (stage, index) => {
              const isActive = progress.stage === stage;
              const isPassed = ['loading', 'analyzing', 'separating', 'saving', 'complete'].indexOf(progress.stage) > index;
              
              return (
                <View key={stage} style={styles.stageItem}>
                  <View
                    style={[
                      styles.stageDot,
                      (isActive || isPassed) && styles.stageDotActive,
                    ]}
                  >
                    {isPassed && (
                      <MaterialIcons name="check" size={12} color="#fff" />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.stageLabel,
                      (isActive || isPassed) && styles.stageLabelActive,
                    ]}
                  >
                    {stage === 'loading' && 'Yuklash'}
                    {stage === 'analyzing' && 'Tahlil'}
                    {stage === 'separating' && 'Ajratish'}
                    {stage === 'saving' && 'Saqlash'}
                    {stage === 'complete' && 'Tayyor'}
                  </Text>
                </View>
              );
            }
          )}
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <MaterialIcons name="info-outline" size={20} color="#9CA3AF" />
          <Text style={styles.infoText}>
            Iltimos, kuting. Jarayon bir necha daqiqa davom etishi mumkin.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0c0c',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  fileName: {
    fontSize: 16,
    color: '#9CA3AF',
    marginBottom: 40,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  progressBarContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
  },
  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: '#1a1a1a',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  stagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  stageItem: {
    alignItems: 'center',
    gap: 8,
  },
  stageDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1a1a1a',
    borderWidth: 2,
    borderColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageDotActive: {
    backgroundColor: '#8B5CF6',
    borderColor: '#8B5CF6',
  },
  stageLabel: {
    fontSize: 11,
    color: '#666',
  },
  stageLabelActive: {
    color: '#fff',
    fontWeight: '600',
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
