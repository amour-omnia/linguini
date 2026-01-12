
import { useState, useCallback } from 'react';
import { generateSpeech } from '../services/geminiService';
import { decode, decodeAudioData } from '../utils/audioUtils';

export function useAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [audioContext] = useState(() => new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 }));

  const playSpeech = useCallback(async (text: string, id: string) => {
    if (isPlaying) return;
    
    setIsPlaying(id);
    try {
      const base64 = await generateSpeech(text);
      const audioBytes = decode(base64);
      const audioBuffer = await decodeAudioData(audioBytes, audioContext, 24000, 1);
      
      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);
      source.onended = () => setIsPlaying(null);
      source.start();
    } catch (error) {
      console.error("Speech playback error:", error);
      setIsPlaying(null);
    }
  }, [isPlaying, audioContext]);

  return { playSpeech, isPlaying };
}
