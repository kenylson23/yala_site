import { useRef, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import heroVideo from '@assets/hero-video.mp4';
import { useScrollVideo } from '@/hooks/useScrollVideo';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentSection, setCurrentSection] = useState('home');
  
  // Define video segments for each section (assuming 30-second video)
  const videoMapping = {
    'home': { start: 0, end: 7, loop: true },      // First 7 seconds - intro/brand
    'produtos': { start: 7, end: 15, loop: true }, // 7-15 seconds - products focus  
    'sobre': { start: 15, end: 23, loop: true },   // 15-23 seconds - brand story
    'contato': { start: 23, end: 30, loop: true }  // 23-30 seconds - contact/call to action
  };

  // Simple section observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const sectionId = entry.target.id;
            setCurrentSection(prev => {
              if (sectionId && sectionId !== prev) {
                console.log(`Section changed to: ${sectionId}`);
                return sectionId;
              }
              return prev;
            });
          }
        });
      },
      { 
        threshold: [0.5],
        rootMargin: '-20% 0px -20% 0px'
      }
    );

    // Observe all sections
    const sections = ['home', 'produtos', 'sobre', 'contato'];
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []); // Remove currentSection from dependency array

  // Handle video segment switching based on current section
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !currentSection) return;

    const segment = videoMapping[currentSection as keyof typeof videoMapping];
    if (!segment) return;

    console.log(`Switching video to section: ${currentSection}`, segment);

    // Add crossfade effect
    const videoContainer = video.parentElement;
    if (videoContainer) {
      videoContainer.style.transition = 'opacity 200ms ease-out';
      videoContainer.style.opacity = '0.7';
      
      setTimeout(() => {
        videoContainer.style.opacity = '1';
      }, 200);
    }

    // Set video to start of segment
    video.currentTime = segment.start;

    // Start playing if not on home section (home is controlled by scroll)
    if (currentSection !== 'home') {
      video.play().catch(() => {
        // Ignore autoplay restrictions
        console.log('Autoplay blocked for section:', currentSection);
      });
    }

    // Set up looping within segment if enabled (but not for home section during scroll control)
    if (segment.loop && currentSection !== 'home') {
      const handleTimeUpdate = () => {
        if (video.currentTime >= segment.end) {
          video.currentTime = segment.start;
        }
      };

      video.addEventListener('timeupdate', handleTimeUpdate);
      return () => video.removeEventListener('timeupdate', handleTimeUpdate);
    }
  }, [currentSection]);

  // Enable scroll video control only when on home section
  const { scrollProgress, prefersReducedMotion } = useScrollVideo(videoRef, {
    scrollRange: 2, // 2 viewport heights to control video
    enabled: currentSection === 'home', // Only on home section
    pauseOnIntersection: true
  });

  const handleCTAClick = () => {
    console.log('CTA button clicked');
    document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[calc(100vh-theme(spacing.14))] sm:min-h-[calc(100vh-theme(spacing.16))] flex items-center justify-center overflow-hidden">
      {/* Background Video with Enhanced Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          ref={videoRef}
          src={heroVideo} 
          muted
          playsInline
          preload="auto"
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Crect width='100%25' height='100%25' fill='%23000'/%3E%3C/svg%3E"
          className="w-full h-full object-cover pointer-events-none"
          style={{ willChange: 'transform' }}
          aria-hidden="true"
          role="presentation"
          tabIndex={-1}
          onLoadedData={() => {
            const video = videoRef.current;
            if (video) {
              video.playbackRate = 1;
              // Pre-load video for smoother playback
              video.currentTime = 0;
            }
          }}
          onCanPlayThrough={() => {
            // Video is fully loaded and ready to play
            console.log('Video ready for playback');
          }}
          onError={(e) => {
            console.error('Video loading error:', e);
          }}
        />
        {/* Light overlay for text readability */}
        <div 
          className="absolute inset-0"
          style={{
            background: `rgba(0, 0, 0, 0.3)`
          }}
        />
      </div>

      {/* Content */}
      <div 
        className="relative z-10 text-center px-3 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        style={{
          transform: prefersReducedMotion ? 'none' : `translateY(${scrollProgress * 20}px)`,
          opacity: prefersReducedMotion ? 1 : Math.max(0.8, 1 - scrollProgress * 0.3)
        }}
      >
        <h1 
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight" 
          data-testid="hero-title"
          style={{
            transform: prefersReducedMotion ? 'none' : `scale(${1 - scrollProgress * 0.1})`
          }}
        >
          O Refrigerante Favorito de Angola
        </h1>
        
        <p 
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-2" 
          data-testid="hero-description"
          style={{
            opacity: prefersReducedMotion ? 1 : Math.max(0.6, 1 - scrollProgress * 0.4)
          }}
        >
          Refrescância que conquista em cada gole.
        </p>

        <div 
          className="flex justify-center px-4"
          style={{
            transform: prefersReducedMotion ? 'none' : `translateY(${scrollProgress * 10}px)`,
            opacity: prefersReducedMotion ? 1 : Math.max(0.7, 1 - scrollProgress * 0.2)
          }}
        >
          <Button 
            size="lg"
            className="relative overflow-hidden bg-accent text-accent-foreground border border-accent-border font-semibold transition-all duration-300 text-sm sm:text-base lg:text-lg"
            onClick={handleCTAClick}
            data-testid="button-hero-cta"
          >
            Descubra os Sabores
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden sm:block">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/60 rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}