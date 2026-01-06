import { useEffect, useRef, useState } from 'react';
import {
  useAudioRecorder,
  AudioModule,
  RecordingPresets
} from 'expo-audio';

export const useSpeechDetection = () => {
  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const volumeInterval = useRef<NodeJS.Timeout | null | number>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [loudness, setLoudness] = useState(0);
  const [recording, setRecording] = useState<string | null>(null);

  const startRecording = async () => {
    const permission = await AudioModule.requestRecordingPermissionsAsync();
    if (!permission.granted) {
      console.warn('Microphone permission not granted');
      return;
    }

    try {
      await audioRecorder.prepareToRecordAsync();
      const rec = await audioRecorder.record();
      setRecording(audioRecorder.uri); // set actual recording reference
      startVolumeMonitoring();
    } catch (error) {
      console.error('Failed to start recording:', error);
    }
  };

  const stopRecording = async () => {
    try {
      await audioRecorder.stop();
      const finishedRecording = audioRecorder.uri;
      setRecording(finishedRecording || null);
    } catch (error) {
      console.error('Failed to stop recording:', error);
    } finally {
      if (volumeInterval.current) clearInterval(volumeInterval.current);
      setIsSpeaking(false);
      setLoudness(0);
    }
  };

  const startVolumeMonitoring = () => {
    volumeInterval.current = setInterval(() => {
      const fakeVolume = Math.random() * 100;
      setLoudness(fakeVolume);
      setIsSpeaking(fakeVolume > 25);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (volumeInterval.current) clearInterval(volumeInterval.current);
    };
  }, []);

  return {
    isSpeaking,
    loudness,
    startRecording,
    stopRecording,
    recording, // this is the file recording object
  };
};
