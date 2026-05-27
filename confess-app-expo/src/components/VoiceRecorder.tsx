import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { VoiceRecorderProps } from '../types';
import { useTime } from '../hooks/useTime';

export default function VoiceRecorder({ onRecorded, onError, className }: VoiceRecorderProps) {
  const { isDemonActive } = useTime();
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const durationInterval = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    try {
      // Request permissions
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Microphone permission not granted');
      }

      // Configure audio mode
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });

      // Create and start recording
      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(newRecording);
      setIsRecording(true);
      setDuration(0);

      // Start duration counter
      durationInterval.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);

    } catch (error) {
      console.error('Error starting recording:', error);
      onError?.(error instanceof Error ? error.message : 'Failed to start recording');
    }
  };

  const stopRecording = async () => {
    if (!recording) return;

    try {
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      
      setRecording(null);
      setIsRecording(false);
      
      if (durationInterval.current) {
        clearInterval(durationInterval.current);
        durationInterval.current = null;
      }

      if (uri) {
        setAudioUri(uri);
        onRecorded(uri);
      }
    } catch (error) {
      console.error('Error stopping recording:', error);
      onError?.(error instanceof Error ? error.message : 'Failed to stop recording');
    }
  };

  const clearRecording = () => {
    setAudioUri(null);
    setDuration(0);
    if (durationInterval.current) {
      clearInterval(durationInterval.current);
      durationInterval.current = null;
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View className={`space-y-3 ${className || ''}`}>
      {!audioUri ? (
        <TouchableOpacity
          onPressIn={startRecording}
          onPressOut={stopRecording}
          className={`w-full py-4 rounded-xl border-2 border-dashed items-center justify-center ${
            isRecording
              ? 'border-danger bg-danger/10'
              : isDemonActive
              ? 'border-white/30 bg-white/5'
              : 'border-stroke bg-surface'
          }`}
        >
          <Ionicons 
            name={isRecording ? 'stop' : 'mic'} 
            size={32} 
            color={isRecording ? '#DC2626' : isDemonActive ? '#E5E7EB' : '#6D28D9'} 
          />
          <Text 
            className={`text-base font-medium mt-2 ${
              isRecording
                ? 'text-danger'
                : isDemonActive
                ? 'text-text-tertiary'
                : 'text-text-primary'
            }`}
          >
            {isRecording ? 'Release to Stop' : 'Hold to Record'}
          </Text>
          {isRecording && (
            <Text className="text-sm text-danger mt-1">
              {formatDuration(duration)}
            </Text>
          )}
        </TouchableOpacity>
      ) : (
        <View className="space-y-2">
          <View className={`flex-row items-center justify-between p-3 border rounded-xl ${
            isDemonActive ? 'bg-white/5 border-white/10' : 'bg-surface border-stroke'
          }`}>
            <View className="flex-row items-center space-x-2">
              <Ionicons name="checkmark-circle" size={20} color="#16A34A" />
              <Text className={`text-sm ${isDemonActive ? 'text-text-tertiary' : 'text-text-secondary'}`}>
                Recording saved ({formatDuration(duration)})
              </Text>
            </View>
            <TouchableOpacity onPress={clearRecording}>
              <Text className="text-xs text-danger">Clear</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}
