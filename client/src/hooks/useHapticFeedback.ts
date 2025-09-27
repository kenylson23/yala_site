import { useCallback, useRef } from 'react';

interface HapticOptions {
  enabledByDefault?: boolean;
  intensity?: 'light' | 'medium' | 'heavy';
}

export function useHapticFeedback(options: HapticOptions = {}) {
  const { enabledByDefault = true, intensity = 'medium' } = options;
  const enabledRef = useRef(enabledByDefault);

  // Check if device supports haptic feedback
  const isSupported = useCallback(() => {
    return 'vibrate' in navigator || 
           'hapticFeedback' in navigator ||
           (window as any).DeviceMotionEvent !== undefined;
  }, []);

  // Vibration patterns for different interaction types
  const vibrationPatterns = {
    light: {
      tap: [10],
      hover: [5],
      success: [10, 50, 10],
      error: [50, 100, 50],
      notification: [100],
      heartbeat: [30, 100, 30, 100],
      bubble: [5, 20, 5],
      canOpen: [20, 50, 100]
    },
    medium: {
      tap: [25],
      hover: [10],
      success: [20, 100, 20],
      error: [100, 200, 100],
      notification: [150],
      heartbeat: [50, 150, 50, 150],
      bubble: [10, 30, 10],
      canOpen: [30, 80, 150]
    },
    heavy: {
      tap: [50],
      hover: [20],
      success: [30, 150, 30],
      error: [150, 300, 150],
      notification: [200],
      heartbeat: [80, 200, 80, 200],
      bubble: [20, 50, 20],
      canOpen: [50, 120, 200]
    }
  };

  // Trigger haptic feedback
  const triggerHaptic = useCallback((type: keyof typeof vibrationPatterns.medium) => {
    if (!enabledRef.current || !isSupported()) {
      return false;
    }

    const pattern = vibrationPatterns[intensity][type];
    
    try {
      // Try modern vibration API first
      if ('vibrate' in navigator) {
        navigator.vibrate(pattern);
        return true;
      }
      
      // Fallback for older devices
      if ((navigator as any).vibrate) {
        (navigator as any).vibrate(pattern);
        return true;
      }

      // Try iOS specific haptic feedback
      if ((window as any).AudioContext && (window as any).DeviceMotionEvent) {
        // Simulate haptic through audio context (very subtle)
        const audioContext = new ((window as any).AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(1, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.001, audioContext.currentTime);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.01);
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
      return false;
    }
  }, [intensity, isSupported]);

  // Specific haptic functions for common UI interactions
  const hapticTap = useCallback(() => triggerHaptic('tap'), [triggerHaptic]);
  const hapticHover = useCallback(() => triggerHaptic('hover'), [triggerHaptic]);
  const hapticSuccess = useCallback(() => triggerHaptic('success'), [triggerHaptic]);
  const hapticError = useCallback(() => triggerHaptic('error'), [triggerHaptic]);
  const hapticNotification = useCallback(() => triggerHaptic('notification'), [triggerHaptic]);
  const hapticHeartbeat = useCallback(() => triggerHaptic('heartbeat'), [triggerHaptic]);
  const hapticBubble = useCallback(() => triggerHaptic('bubble'), [triggerHaptic]);
  const hapticCanOpen = useCallback(() => triggerHaptic('canOpen'), [triggerHaptic]);

  // Control functions
  const enableHaptic = useCallback(() => {
    enabledRef.current = true;
  }, []);

  const disableHaptic = useCallback(() => {
    enabledRef.current = false;
  }, []);

  const toggleHaptic = useCallback(() => {
    enabledRef.current = !enabledRef.current;
    return enabledRef.current;
  }, []);

  // Get current state
  const isEnabled = useCallback(() => enabledRef.current, []);

  return {
    isSupported: isSupported(),
    isEnabled: isEnabled(),
    enableHaptic,
    disableHaptic,
    toggleHaptic,
    triggerHaptic,
    hapticTap,
    hapticHover,
    hapticSuccess,
    hapticError,
    hapticNotification,
    hapticHeartbeat,
    hapticBubble,
    hapticCanOpen
  };
}