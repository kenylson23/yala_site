import { useEffect, useRef, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Volume2, VolumeX, Vibrate, Palette, Sparkles } from 'lucide-react';
import { useAudioSystem } from '@/hooks/useAudioSystem';
import { useHapticFeedback } from '@/hooks/useHapticFeedback';
import { useCustomCursor } from '@/hooks/useCustomCursor';
import { useSeasonalTheme } from '@/hooks/useSeasonalTheme';

// Floating particles component
function FloatingParticles({ theme }: { theme: any }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    life: number;
    type: string;
  }>>([]);

  const createParticle = useCallback(() => {
    const colors = theme.getSeasonalParticleConfig().colors;
    return {
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 20,
      vx: (Math.random() - 0.5) * 2,
      vy: -Math.random() * 3 - 1,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
      type: theme.getSeasonalParticleConfig().type
    };
  }, [theme]);

  const updateParticles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particlesRef.current = particlesRef.current.filter(particle => {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life -= 0.01;

      // Gravity and wind effects
      particle.vy += 0.1; // Gravity
      particle.vx += Math.sin(Date.now() * 0.001 + particle.x * 0.01) * 0.1; // Wind

      // Draw particle based on type
      ctx.save();
      ctx.globalAlpha = particle.life;
      
      switch (particle.type) {
        case 'bubbles':
          // Draw bubble
          const gradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size
          );
          gradient.addColorStop(0, particle.color + '40');
          gradient.addColorStop(0.7, particle.color + '20');
          gradient.addColorStop(1, 'transparent');
          
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          
          // Bubble highlight
          ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.beginPath();
          ctx.arc(particle.x - particle.size * 0.3, particle.y - particle.size * 0.3, particle.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
          break;
          
        case 'leaves':
          // Draw leaf shape
          ctx.fillStyle = particle.color;
          ctx.beginPath();
          ctx.ellipse(particle.x, particle.y, particle.size * 0.6, particle.size, particle.life * Math.PI, 0, Math.PI * 2);
          ctx.fill();
          break;
          
        case 'snow':
          // Draw snowflake
          ctx.strokeStyle = particle.color;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          
          for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.translate(particle.x, particle.y);
            ctx.rotate((i * Math.PI) / 3);
            ctx.beginPath();
            ctx.moveTo(0, -particle.size);
            ctx.lineTo(0, particle.size);
            ctx.moveTo(-particle.size * 0.5, -particle.size * 0.5);
            ctx.lineTo(particle.size * 0.5, particle.size * 0.5);
            ctx.stroke();
            ctx.restore();
          }
          break;
          
        case 'petals':
          // Draw flower petal
          ctx.fillStyle = particle.color;
          ctx.beginPath();
          ctx.ellipse(particle.x, particle.y, particle.size * 0.8, particle.size * 0.4, Math.PI / 4, 0, Math.PI * 2);
          ctx.fill();
          break;
      }
      
      ctx.restore();

      // Remove dead particles
      return particle.life > 0 && particle.y < window.innerHeight + 50;
    });

    // Add new particles
    const particleConfig = theme.getSeasonalParticleConfig();
    if (particlesRef.current.length < 30 * particleConfig.intensity && Math.random() < 0.3) {
      particlesRef.current.push(createParticle());
    }

    animationRef.current = requestAnimationFrame(updateParticles);
  }, [theme, createParticle]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    updateParticles();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [updateParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: 'multiply' }}
    />
  );
}

// Main sensory experience component
export default function SensoryExperience() {
  const [isVisible, setIsVisible] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize all sensory systems
  const audioSystem = useAudioSystem({
    enabledByDefault: false,
    defaultVolume: 0.3
  });

  const hapticSystem = useHapticFeedback({
    enabledByDefault: true,
    intensity: 'medium'
  });

  const cursorSystem = useCustomCursor({
    enabled: true,
    size: 20,
    trailLength: 12
  });

  const seasonalTheme = useSeasonalTheme();

  // Auto-initialize after first interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!isInitialized) {
        setIsInitialized(true);
        // Start with gentle bubble sounds after user interaction
        setTimeout(() => {
          if (audioSystem.audioState.isEnabled) {
            audioSystem.generateBubbleSounds();
          }
        }, 1000);
      }
    };

    document.addEventListener('click', handleFirstInteraction, { once: true });
    document.addEventListener('touchstart', handleFirstInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [isInitialized, audioSystem]);

  // Global interaction handlers
  useEffect(() => {
    const handleGlobalClick = (e: Event) => {
      const target = e.target;
      
      if (target && target instanceof Element) {
        // Trigger haptic feedback
        if (target.tagName === 'BUTTON' || target.closest('button')) {
          hapticSystem.hapticTap();
          audioSystem.playInteractionSound('click');
        } else {
          hapticSystem.hapticTap();
          audioSystem.playInteractionSound('hover');
        }

        // Special sounds for specific elements
        if (target.classList.contains('product-card') || target.closest('.product-card')) {
          audioSystem.generateBubbleSounds();
          hapticSystem.hapticBubble();
        }
      }
    };

    const handleGlobalHover = (e: Event) => {
      const target = e.target;
      
      if (target && target instanceof Element) {
        if (target.tagName === 'BUTTON' || target.closest('button') || target.tagName === 'A' || target.closest('a')) {
          hapticSystem.hapticHover();
          audioSystem.playInteractionSound('hover');
        }
      }
    };

    // Add global event listeners
    document.addEventListener('click', handleGlobalClick);
    document.addEventListener('mouseenter', handleGlobalHover, true);

    // Periodic ambient bubbles
    const bubbleInterval = setInterval(() => {
      if (audioSystem.audioState.isEnabled && Math.random() < 0.3) {
        audioSystem.generateBubbleSounds();
      }
    }, 3000);

    return () => {
      document.removeEventListener('click', handleGlobalClick);
      document.removeEventListener('mouseenter', handleGlobalHover, true);
      clearInterval(bubbleInterval);
    };
  }, [audioSystem, hapticSystem]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Cleanup haptic system AudioContext
      hapticSystem.cleanup();
    };
  }, [hapticSystem]);

  // Control panel handlers
  const handleAudioToggle = () => {
    audioSystem.toggleAudio();
    hapticSystem.hapticTap();
    
    if (!audioSystem.audioState.isEnabled) {
      // Play confirmation sound when enabling
      setTimeout(() => audioSystem.playCanOpenSound(), 200);
    }
  };

  const handleHapticToggle = () => {
    const newState = hapticSystem.toggleHaptic();
    audioSystem.playInteractionSound('click');
    
    if (newState) {
      hapticSystem.hapticSuccess();
    }
  };

  const handleSeasonToggle = () => {
    seasonalTheme.toggleSeason();
    hapticSystem.hapticTap();
    audioSystem.playInteractionSound('success');
  };

  const handleTestEffects = () => {
    // Play test sounds and effects
    audioSystem.playCanOpenSound();
    hapticSystem.hapticCanOpen();
    
    setTimeout(() => {
      audioSystem.generateBubbleSounds();
      hapticSystem.hapticBubble();
    }, 300);

    setTimeout(() => {
      audioSystem.playInteractionSound('success');
      hapticSystem.hapticSuccess();
    }, 600);
  };

  return (
    <>
      {/* Floating particles */}
      {seasonalTheme.currentTheme.effects.enableParticles && (
        <FloatingParticles theme={seasonalTheme} />
      )}

      {/* Sensory Control Panel */}
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          variant="ghost"
          size="icon"
          className="mb-2 bg-background/80 backdrop-blur-sm hover-elevate"
          onClick={() => setIsVisible(!isVisible)}
          data-testid="button-sensory-toggle"
          data-cursor-color="button"
        >
          <Sparkles className="w-4 h-4" />
        </Button>

        {isVisible && (
          <Card className="w-64 bg-background/95 backdrop-blur-md border-border/50">
            <CardContent className="p-4 space-y-3">
              <h3 className="font-semibold text-foreground mb-3">Experiência Sensorial</h3>
              
              {/* Audio Controls */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Áudio Ambiente</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleAudioToggle}
                  data-testid="button-audio-toggle"
                  data-cursor-color="button"
                >
                  {audioSystem.audioState.isEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </Button>
              </div>

              {/* Haptic Controls */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Vibração</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleHapticToggle}
                  data-testid="button-haptic-toggle"
                  data-cursor-color="button"
                  className={hapticSystem.isEnabled ? 'text-primary' : 'text-muted-foreground'}
                >
                  <Vibrate className="w-4 h-4" />
                </Button>
              </div>

              {/* Seasonal Theme */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Tema: {seasonalTheme.currentSeason}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSeasonToggle}
                  data-testid="button-season-toggle"
                  data-cursor-color="button"
                >
                  <Palette className="w-4 h-4" />
                </Button>
              </div>

              {/* Test Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleTestEffects}
                className="w-full text-xs"
                data-testid="button-test-effects"
                data-cursor-color="button"
              >
                Testar Efeitos
              </Button>

              {/* Info */}
              <p className="text-xs text-muted-foreground">
                Cursor interativo • Sons ambiente • Vibração tátil • Partículas sazonais
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}