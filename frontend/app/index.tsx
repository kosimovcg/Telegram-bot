import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import { Audio } from 'expo-audio';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { AudioProcessor, formatFileSize } from '../src/utils/audioProcessor';
import { BannerAd } from '../src/components/AdMob';

export default function HomeScreen() {
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);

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

    // Navigate to processing screen with file data
    router.push({
      pathname: '/processing',
      params: {
        fileUri: selectedFile.uri,
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <MaterialIcons name="music-note" size={60} color="#8B5CF6" />
          <Text style={styles.title}>Vocal Separator</Text>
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

        {/* File Selection */}
        <View style={styles.fileSection}>
          {selectedFile ? (
            <View style={styles.selectedFileCard}>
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
              >
                <MaterialIcons name="close" size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={pickAudioFile}
              activeOpacity={0.7}
            >
              <MaterialIcons name="cloud-upload" size={48} color="#8B5CF6" />
              <Text style={styles.uploadText}>Audio fayl yuklang</Text>
              <Text style={styles.uploadSubtext}>
                MP3, WAV, M4A, FLAC
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Process Button */}
        {selectedFile && (
          <TouchableOpacity
            style={[styles.processButton, isProcessing && styles.processButtonDisabled]}
            onPress={startProcessing}
            disabled={isProcessing}
            activeOpacity={0.8}
          >
            {isProcessing ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <MaterialIcons name="play-arrow" size={24} color="#fff" />
                <Text style={styles.processButtonText}>Ajratishni Boshlash</Text>
              </>
            )}
          </TouchableOpacity>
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
            <View style={styles.infoStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepText}>Ajratish jarayonini boshlang</Text>
            </View>
            <View style={styles.infoStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepText}>Natijalarni yuklab oling</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Banner Ad at bottom */}
      <BannerAd />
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
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    marginTop: 8,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 32,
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
    marginBottom: 32,
  },
  processButtonDisabled: {
    opacity: 0.6,
  },
  processButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  infoContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#333',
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
});
