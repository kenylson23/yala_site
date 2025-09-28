import { useEffect, useRef, useState } from 'react';

interface UseScrollVideoOptions {
  scrollRange?: number; // viewport heights to control video (default: 2)
  enabled?: boolean; // enable/disable scroll control
  pauseOnIntersection?: boolean; // pause when video is not visible
}

export function useScrollVideo(
  videoRef: React.RefObject<HTMLVideoElement>,
  options: UseScrollVideoOptions = {}
) {
  const {
    scrollRange = 2,
    enabled = true,
    pauseOnIntersection = true
  } = options;

  const [isIntersecting, setIsIntersecting] = useState(true);
  const [videoDuration, setVideoDuration] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const animationFrameRef = useRef<number>();
  const intersectionObserverRef = useRef<IntersectionObserver>();

  // Check if user prefers reduced motion
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Set up intersection observer
  useEffect(() => {
    if (!pauseOnIntersection || !videoRef.current) return;

    intersectionObserverRef.current = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting && entry.intersectionRatio > 0.25);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    intersectionObserverRef.current.observe(videoRef.current);

    return () => {
      intersectionObserverRef.current?.disconnect();
    };
  }, [pauseOnIntersection, videoRef]);

  // Handle video metadata loaded
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setVideoDuration(video.duration);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [videoRef]);

  // Optimized scroll control logic with debouncing
  useEffect(() => {
    if (!enabled || prefersReducedMotion || !videoDuration) return;

    let isUpdating = false;
    let lastProgress = 0;
    let lastTargetTime = 0;

    const updateVideoTime = () => {
      if (isUpdating) return;
      
      const video = videoRef.current;
      if (!video || video.readyState < 2) return; // Wait for video to be ready

      isUpdating = true;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const maxScroll = viewportHeight * scrollRange;
      
      // Calculate progress (0 to 1)
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
      
      // Only update if progress changed significantly to reduce computations
      if (Math.abs(progress - lastProgress) > 0.01) {
        setScrollProgress(progress);
        lastProgress = progress;
      }

      // Map progress to video time (constrain to home segment: 0-7s)
      const targetTime = progress * Math.min(videoDuration, 7); // Clamp to home segment

      // Always pause for true scrubbing behavior
      if (!video.paused) {
        video.pause();
      }

      // Only update video time if there's a significant difference
      if (Math.abs(targetTime - lastTargetTime) > 0.1 && Math.abs(video.currentTime - targetTime) > 0.1) {
        video.currentTime = targetTime;
        lastTargetTime = targetTime;
      }

      // Pause when not visible
      if (!isIntersecting || document.hidden) {
        if (!video.paused) {
          video.pause();
        }
      }

      isUpdating = false;
    };

    // Throttled scroll handler for better performance
    let scrollTimeout: number | undefined;
    const handleScroll = () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      
      // Clear previous timeout
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      
      // Immediate update for smooth scrubbing
      animationFrameRef.current = requestAnimationFrame(updateVideoTime);
      
      // Debounced update for final position
      scrollTimeout = setTimeout(() => {
        updateVideoTime();
      }, 16) as unknown as number; // ~60fps
    };

    // Handle visibility change - optimized for scrubbing mode
    const handleVisibilityChange = () => {
      const video = videoRef.current;
      if (!video) return;

      if (document.hidden) {
        video.pause();
      } else if (isIntersecting && enabled) {
        // In scrubbing mode, don't auto-play, just ensure proper time
        updateVideoTime();
      }
    };

    // Initial setup
    handleScroll();

    // Add event listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
    };
  }, [enabled, prefersReducedMotion, videoDuration, isIntersecting, scrollRange, videoRef]);

  // Handle reduced motion users - show static first frame
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.autoplay = false;
      video.loop = false;
      // Show first frame and pause
      video.currentTime = 0;
      video.pause();
    } else {
      video.autoplay = false;
      video.loop = false;
    }
  }, [prefersReducedMotion, videoRef]);

  return {
    scrollProgress,
    isIntersecting,
    videoDuration,
    prefersReducedMotion
  };
}