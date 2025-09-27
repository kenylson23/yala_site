import { useRef, useEffect, useState } from 'react';
import { useSectionObserver } from './useSectionObserver';

export interface VideoSegment {
  start: number; // seconds
  end: number;   // seconds
  loop?: boolean; // whether to loop within this segment
}

export interface VideoSectionMapping {
  [sectionName: string]: VideoSegment;
}

interface UseVideoSectionsOptions {
  enabled?: boolean;
  crossfadeDuration?: number; // milliseconds
  defaultSection?: string;
}

export function useVideoSections(
  videoRef: React.RefObject<HTMLVideoElement>,
  mapping: VideoSectionMapping,
  options: UseVideoSectionsOptions = {}
) {
  const {
    enabled = true,
    crossfadeDuration = 200,
    defaultSection = 'home'
  } = options;

  const [currentSegment, setCurrentSegment] = useState<VideoSegment | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionTimeoutRef = useRef<NodeJS.Timeout>();
  const loopTimeoutRef = useRef<NodeJS.Timeout>();

  // Observe sections
  const { currentSection } = useSectionObserver(['home', 'produtos', 'sobre', 'contato'], {
    enabled,
    rootMargin: '-10% 0px -60% 0px' // More sensitive to section changes
  });

  // Handle section change and video segment switching
  useEffect(() => {
    if (!enabled || !videoRef.current) return;

    const video = videoRef.current;
    const sectionKey = currentSection || defaultSection;
    const segment = mapping[sectionKey];

    if (!segment || segment === currentSegment) return;

    console.log(`Switching to section: ${sectionKey}, segment:`, segment);

    setIsTransitioning(true);
    setCurrentSegment(segment);

    // Clear any existing timeouts
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
    }
    if (loopTimeoutRef.current) {
      clearTimeout(loopTimeoutRef.current);
    }

    // Smooth transition to new segment
    const performTransition = () => {
      // Set video to start of new segment
      video.currentTime = segment.start;
      
      // If segment has loop enabled, set up looping
      if (segment.loop) {
        setupSegmentLoop(video, segment);
      }

      // End transition after crossfade duration
      transitionTimeoutRef.current = setTimeout(() => {
        setIsTransitioning(false);
      }, crossfadeDuration);
    };

    // Perform transition immediately
    performTransition();

  }, [currentSection, mapping, enabled, currentSegment, crossfadeDuration, defaultSection, videoRef]);

  // Set up looping within a segment
  const setupSegmentLoop = (video: HTMLVideoElement, segment: VideoSegment) => {
    const checkTime = () => {
      if (video.currentTime >= segment.end) {
        video.currentTime = segment.start;
      }
      
      // Continue checking while this segment is active and loop is enabled
      if (currentSegment === segment && segment.loop) {
        loopTimeoutRef.current = setTimeout(checkTime, 100);
      }
    };

    // Start the loop check
    loopTimeoutRef.current = setTimeout(checkTime, 100);
  };

  // Handle video time updates for segment boundaries
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !currentSegment || !enabled) return;

    const handleTimeUpdate = () => {
      // Ensure we stay within segment bounds
      if (video.currentTime < currentSegment.start) {
        video.currentTime = currentSegment.start;
      } else if (video.currentTime > currentSegment.end) {
        if (currentSegment.loop) {
          video.currentTime = currentSegment.start;
        } else {
          video.currentTime = currentSegment.end;
          video.pause();
        }
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [currentSegment, enabled, videoRef]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
      if (loopTimeoutRef.current) {
        clearTimeout(loopTimeoutRef.current);
      }
    };
  }, []);

  return {
    currentSection,
    currentSegment,
    isTransitioning
  };
}