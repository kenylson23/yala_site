import { useState, useRef, useCallback, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RotateCcw, Play, Pause, X } from 'lucide-react';

interface Product360PreviewProps {
  productName: string;
  gradient: string;
  accentColor: string;
  color: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function Product360Preview({ 
  productName, 
  gradient, 
  accentColor, 
  color, 
  isOpen, 
  onClose 
}: Product360PreviewProps) {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startRotation, setStartRotation] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();

  // Auto rotation animation
  useEffect(() => {
    if (isAutoRotating) {
      const animate = () => {
        setRotation(prev => (prev + 1) % 360);
        animationRef.current = requestAnimationFrame(animate);
      };
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isAutoRotating]);

  // Mouse/Touch event handlers
  const handleStart = useCallback((clientX: number) => {
    setIsDragging(true);
    setIsAutoRotating(false);
    setStartX(clientX);
    setStartRotation(rotation);
  }, [rotation]);

  const handleMove = useCallback((clientX: number) => {
    if (!isDragging) return;
    
    const deltaX = clientX - startX;
    const newRotation = startRotation + (deltaX * 0.5); // Sensitivity factor
    setRotation(newRotation);
  }, [isDragging, startX, startRotation]);

  const handleEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    handleStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    handleEnd();
  };

  // Touch events  
  const handleTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleEnd();
  };

  // Control functions
  const resetRotation = () => {
    setRotation(0);
    setIsAutoRotating(false);
  };

  const toggleAutoRotate = () => {
    setIsAutoRotating(!isAutoRotating);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 modal-backdrop">
      <Card className="w-full max-w-2xl mx-auto modal-content">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground" data-testid="title-360-preview">
                Preview 360° - Yala {productName}
              </h2>
              <p className="text-muted-foreground">Arraste para rotacionar ou use a rotação automática</p>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              data-testid="button-close-360"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* 360° Preview Container */}
          <div className="relative">
            <div
              ref={containerRef}
              className={`relative w-full h-96 mx-auto cursor-grab ${isDragging ? 'cursor-grabbing' : ''}`}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleEnd}
              onTouchStart={handleTouchStart}
              onTouchMove={(e) => { e.preventDefault(); handleTouchMove(e); }}
              onTouchEnd={handleTouchEnd}
              data-testid="container-360-preview"
              style={{ userSelect: 'none' }}
            >
              {/* Bottle representation with 3D effect */}
              <div 
                className="absolute inset-0 flex items-center justify-center transition-transform duration-75"
                style={{ 
                  transform: `perspective(1000px) rotateY(${rotation}deg)`,
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Main bottle */}
                <div
                  className="relative w-32 h-80 rounded-t-full rounded-b-lg flex items-center justify-center text-white font-bold text-xl shadow-2xl"
                  style={{
                    background: gradient,
                    boxShadow: `
                      0 20px 40px ${accentColor}30,
                      inset 0 2px 0 rgba(255,255,255,0.3),
                      inset 0 -2px 0 rgba(0,0,0,0.2)
                    `
                  }}
                >
                  {/* Bottle highlights and shadows for 3D effect */}
                  <div 
                    className="absolute inset-0 rounded-t-full rounded-b-lg"
                    style={{
                      background: `linear-gradient(${90 + rotation}deg, 
                        rgba(255,255,255,0.4) 0%, 
                        transparent 30%, 
                        transparent 70%, 
                        rgba(0,0,0,0.3) 100%)`
                    }}
                  />
                  
                  {/* Bottle cap */}
                  <div 
                    className="absolute -top-4 w-16 h-8 rounded-full border-4 border-gray-300"
                    style={{ 
                      background: 'linear-gradient(45deg, #E5E7EB, #9CA3AF)',
                      transform: `rotateX(${Math.sin(rotation * Math.PI / 180) * 20}deg)`
                    }}
                  />
                  
                  {/* YALA label */}
                  <span 
                    className="relative z-10 drop-shadow-lg transform"
                    style={{ 
                      transform: `rotateY(${-rotation * 0.1}deg) scale(${1 + Math.sin(rotation * Math.PI / 180) * 0.1})`
                    }}
                  >
                    YALA
                  </span>
                  
                  {/* Reflection effect */}
                  <div 
                    className="absolute left-0 top-0 w-full h-full rounded-t-full rounded-b-lg opacity-20"
                    style={{
                      background: `linear-gradient(${45 + rotation}deg, 
                        rgba(255,255,255,0.6) 0%, 
                        transparent 50%)`
                    }}
                  />
                </div>

                {/* Shadow under bottle */}
                <div 
                  className="absolute bottom-0 left-1/2 w-40 h-8 bg-black/20 rounded-full blur-sm"
                  style={{ 
                    transform: `translateX(-50%) scale(${1 + Math.cos(rotation * Math.PI / 180) * 0.2}, 1)`
                  }}
                />
              </div>

              {/* Rotation indicator */}
              <div className="absolute top-4 left-4 text-sm text-muted-foreground font-mono">
                {Math.round(rotation % 360)}°
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <Button
              variant="outline"
              size="sm"
              onClick={resetRotation}
              className="gap-2"
              data-testid="button-reset-rotation"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
            
            <Button
              variant={isAutoRotating ? "default" : "outline"}
              size="sm"
              onClick={toggleAutoRotate}
              className="gap-2"
              data-testid="button-auto-rotate"
            >
              {isAutoRotating ? (
                <>
                  <Pause className="w-4 h-4" />
                  Parar
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Auto Rotação
                </>
              )}
            </Button>
          </div>

          {/* Instructions */}
          <div className="mt-4 p-4 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground text-center">
              💡 <strong>Dica:</strong> Arraste horizontalmente para rotacionar manualmente ou use a rotação automática
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}