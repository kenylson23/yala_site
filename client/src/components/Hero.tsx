import { Button } from '@/components/ui/button';
import heroVideo from '@assets/PixVerse_V5_Image_Text_360P_Smooth_camera_zoom (1)_1758977067658.mp4';

export default function Hero() {
  const handleCTAClick = () => {
    console.log('CTA button clicked');
    document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video with Enhanced Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          src={heroVideo} 
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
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
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6" data-testid="hero-title">
          O Refrigerante Favorito de Angola
        </h1>
        
        <p className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="hero-description">
          Refrescância que conquista em cada gole.
        </p>

        <div className="flex justify-center">
          <Button 
            size="lg"
            className="relative overflow-hidden bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg font-semibold border-0 transition-all duration-300"
            onClick={handleCTAClick}
            data-testid="button-hero-cta"
          >
            Descubra os Sabores
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}