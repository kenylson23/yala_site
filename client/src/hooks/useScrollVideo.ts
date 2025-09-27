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

  // Scroll control logic
  useEffect(() => {
    if (!enabled || prefersReducedMotion || !videoDuration) return;

    const updateVideoTime = () => {
      const video = videoRef.current;
      if (!video) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const maxScroll = viewportHeight * scrollRange;
      
      // Calculate progress (0 to 1)
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
      setScrollProgress(progress);

      // Map progress to video time
      const targetTime = progress * videoDuration;

      // Always pause for true scrubbing behavior
      if (!video.paused) {
        video.pause();
      }

      // Only update if there's a significant difference to avoid thrashing
      if (Math.abs(video.currentTime - targetTime) > 0.1) {
        video.currentTime = targetTime;
      }

      // Pause when not visible
      if (!isIntersecting || document.hidden) {
        if (!video.paused) {
          video.pause();
        }
      }
    };

    const handleScroll = () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      animationFrameRef.current = requestAnimationFrame(updateVideoTime);
    };

    // Handle visibility change
    const handleVisibilityChange = () => {
      const video = videoRef.current;
      if (!video) return;

      if (document.hidden) {
        video.pause();
      } else if (isIntersecting) {
        video.play().catch(() => {
          // Ignore play failures
        });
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