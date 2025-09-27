import { useRef, useCallback, useEffect, useState } from 'react';

interface AudioState {
  isEnabled: boolean;
  isMuted: boolean;
  volume: number;
}

interface AudioConfig {
  enabledByDefault?: boolean;
  defaultVolume?: number;
  fadeInDuration?: number;
  fadeOutDuration?: number;
}

export interface SoundEffect {
  id: string;
  frequency?: number;
  duration?: number;
  type?: 'sine' | 'square' | 'triangle' | 'sawtooth';
  volume?: number;
}

export function useAudioSystem(config: AudioConfig = {}) {
  const {
    enabledByDefault = false, // Start muted by default for better UX
    defaultVolume = 0.3,
    fadeInDuration = 1000,
    fadeOutDuration = 500
  } = config;

  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSoundsRef = useRef<Map<string, { oscillator: OscillatorNode; gainNode: GainNode }>>(new Map());
  const ambientSoundRef = useRef<{ oscillator: OscillatorNode; gainNode: GainNode } | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const [audioState, setAudioState] = useState<AudioState>({
    isEnabled: enabledByDefault,
    isMuted: false,
    volume: defaultVolume
  });

  // Initialize Web Audio API context
  const initializeAudio = useCallback(async () => {
    if (audioContextRef.current || isInitialized) return;

    try {
      // Create audio context
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Resume context if suspended (Chrome autoplay policy)
      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      setIsInitialized(true);
      console.log('Audio system initialized');
    } catch (error) {
      console.warn('Audio initialization failed:', error);
    }
  }, [isInitialized]);

  // Generate bubble sounds with varying frequencies
  const generateBubbleSounds = useCallback(() => {
    const context = audioContextRef.current;
    if (!context || !audioState.isEnabled || audioState.isMuted) return;

    const frequencies = [220, 330, 440, 550]; // Musical notes
    const randomFreq = frequencies[Math.floor(Math.random() * frequencies.length)];
    
    // Create oscillator for bubble sound
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    
    // Bubble sound characteristics
    oscillator.frequency.setValueAtTime(randomFreq, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(randomFreq * 0.5, context.currentTime + 0.3);
    oscillator.type = 'sine';
    
    // Volume envelope for bubble pop
    gainNode.gain.setValueAtTime(0, context.currentTime);
    gainNode.gain.linearRampToValueAtTime(audioState.volume * 0.1, context.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.3);
    
    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + 0.3);
  }, [audioState.isEnabled, audioState.isMuted, audioState.volume]);

  // Create can opening sound
  const playCanOpenSound = useCallback(() => {
    const context = audioContextRef.current;
    if (!context || !audioState.isEnabled || audioState.isMuted) return;

    // First part: pressure release (hiss)
    const hissOscillator = context.createOscillator();
    const hissGain = context.createGain();
    const hissFilter = context.createBiquadFilter();
    
    hissOscillator.connect(hissFilter);
    hissFilter.connect(hissGain);
    hissGain.connect(context.destination);
    
    hissOscillator.type = 'sawtooth';
    hissOscillator.frequency.setValueAtTime(8000, context.currentTime);
    hissFilter.type = 'highpass';
    hissFilter.frequency.setValueAtTime(2000, context.currentTime);
    
    hissGain.gain.setValueAtTime(0, context.currentTime);
    hissGain.gain.linearRampToValueAtTime(audioState.volume * 0.15, context.currentTime + 0.05);
    hissGain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.3);
    
    hissOscillator.start(context.currentTime);
    hissOscillator.stop(context.currentTime + 0.3);

    // Second part: metallic click
    setTimeout(() => {
      const clickOscillator = context.createOscillator();
      const clickGain = context.createGain();
      
      clickOscillator.connect(clickGain);
      clickGain.connect(context.destination);
      
      clickOscillator.type = 'square';
      clickOscillator.frequency.setValueAtTime(1500, context.currentTime);
      clickOscillator.frequency.exponentialRampToValueAtTime(100, context.currentTime + 0.1);
      
      clickGain.gain.setValueAtTime(0, context.currentTime);
      clickGain.gain.linearRampToValueAtTime(audioState.volume * 0.2, context.currentTime + 0.01);
      clickGain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.1);
      
      clickOscillator.start(context.currentTime);
      clickOscillator.stop(context.currentTime + 0.1);
    }, 200);
  }, [audioState.isEnabled, audioState.isMuted, audioState.volume]);

  // Create ambient background sound
  const startAmbientSound = useCallback(() => {
    const context = audioContextRef.current;
    if (!context || !audioState.isEnabled || audioState.isMuted || ambientSoundRef.current) return;

    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    const filterNode = context.createBiquadFilter();
    
    oscillator.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(context.destination);
    
    // Subtle ambient tone
    oscillator.frequency.setValueAtTime(60, context.currentTime); // Very low frequency
    oscillator.type = 'sine';
    
    // Low-pass filter for warmth
    filterNode.type = 'lowpass';
    filterNode.frequency.setValueAtTime(200, context.currentTime);
    filterNode.Q.setValueAtTime(1, context.currentTime);
    
    // Very low volume for ambient effect
    gainNode.gain.setValueAtTime(0, context.currentTime);
    gainNode.gain.linearRampToValueAtTime(audioState.volume * 0.05, context.currentTime + fadeInDuration / 1000);
    
    oscillator.start();
    
    ambientSoundRef.current = { oscillator, gainNode };
  }, [audioState.isEnabled, audioState.isMuted, audioState.volume, fadeInDuration]);

  // Stop ambient sound
  const stopAmbientSound = useCallback(() => {
    if (!ambientSoundRef.current || !audioContextRef.current) return;

    const { oscillator, gainNode } = ambientSoundRef.current;
    const context = audioContextRef.current;
    
    gainNode.gain.linearRampToValueAtTime(0, context.currentTime + fadeOutDuration / 1000);
    
    setTimeout(() => {
      try {
        oscillator.stop();
      } catch (error) {
        // Oscillator may already be stopped
      }
      ambientSoundRef.current = null;
    }, fadeOutDuration);
  }, [fadeOutDuration]);

  // Play UI interaction sound
  const playInteractionSound = useCallback((type: 'hover' | 'click' | 'success' | 'error') => {
    const context = audioContextRef.current;
    if (!context || !audioState.isEnabled || audioState.isMuted) return;

    const soundMap = {
      hover: { freq: 800, duration: 0.1, volume: 0.05 },
      click: { freq: 1200, duration: 0.15, volume: 0.1 },
      success: { freq: 660, duration: 0.3, volume: 0.08 },
      error: { freq: 330, duration: 0.2, volume: 0.08 }
    };

    const sound = soundMap[type];
    
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    
    oscillator.frequency.setValueAtTime(sound.freq, context.currentTime);
    if (type === 'success') {
      oscillator.frequency.linearRampToValueAtTime(sound.freq * 1.5, context.currentTime + sound.duration);
    } else if (type === 'error') {
      oscillator.frequency.linearRampToValueAtTime(sound.freq * 0.7, context.currentTime + sound.duration);
    }
    
    oscillator.type = type === 'error' ? 'sawtooth' : 'sine';
    
    gainNode.gain.setValueAtTime(0, context.currentTime);
    gainNode.gain.linearRampToValueAtTime(audioState.volume * sound.volume, context.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + sound.duration);
    
    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + sound.duration);
  }, [audioState.isEnabled, audioState.isMuted, audioState.volume]);

  // Control functions
  const toggleAudio = useCallback(async () => {
    if (!isInitialized) {
      await initializeAudio();
    }
    
    setAudioState(prev => {
      const newEnabled = !prev.isEnabled;
      if (newEnabled) {
        // Start ambient when enabling
        setTimeout(startAmbientSound, 100);
      } else {
        // Stop ambient when disabling
        stopAmbientSound();
      }
      return { ...prev, isEnabled: newEnabled };
    });
  }, [isInitialized, initializeAudio, startAmbientSound, stopAmbientSound]);

  const toggleMute = useCallback(() => {
    setAudioState(prev => {
      const newMuted = !prev.isMuted;
      if (newMuted) {
        stopAmbientSound();
      } else if (prev.isEnabled) {
        setTimeout(startAmbientSound, 100);
      }
      return { ...prev, isMuted: newMuted };
    });
  }, [startAmbientSound, stopAmbientSound]);

  const setVolume = useCallback((volume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, volume));
    setAudioState(prev => ({ ...prev, volume: clampedVolume }));
  }, []);

  // Update ambient sound volume when volume changes
  useEffect(() => {
    if (ambientSoundRef.current && audioContextRef.current) {
      const { gainNode } = ambientSoundRef.current;
      const targetVolume = audioState.isEnabled && !audioState.isMuted ? audioState.volume * 0.05 : 0;
      gainNode.gain.linearRampToValueAtTime(targetVolume, audioContextRef.current.currentTime + 0.1);
    }
  }, [audioState.volume, audioState.isEnabled, audioState.isMuted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAmbientSound();
      currentSoundsRef.current.clear();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stopAmbientSound]);

  // Initialize audio on first user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!isInitialized) {
        initializeAudio();
      }
    };

    document.addEventListener('click', handleFirstInteraction, { once: true });
    document.addEventListener('touchstart', handleFirstInteraction, { once: true });
    document.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [initializeAudio, isInitialized]);

  return {
    audioState,
    isInitialized,
    toggleAudio,
    toggleMute,
    setVolume,
    generateBubbleSounds,
    playCanOpenSound,
    playInteractionSound,
    startAmbientSound,
    stopAmbientSound
  };
}