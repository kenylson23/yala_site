import { Button } from '@/components/ui/button';
import heroVideo from '@assets/PixVerse_V5_Image_Text_360P_Smooth_camera_zoom (1)_1758977067658.mp4';

export default function Hero() {
  const handleCTAClick = () => {
    console.log('CTA button clicked');
    document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreClick = () => {
    console.log('Explore button clicked');
    document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' });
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
        {/* Multi-layered gradient overlay for depth */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 20% 80%, rgba(220, 38, 38, 0.8) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(185, 28, 28, 0.7) 0%, transparent 50%),
              linear-gradient(135deg, rgba(220, 38, 38, 0.75) 0%, rgba(185, 28, 28, 0.65) 100%)
            `
          }}
        />
        {/* Subtle texture overlay */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(255,255,255,0.08) 0%, transparent 50%)
            `
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6" data-testid="hero-title">
          O Refrigerante
          <br />
          <span className="text-white">Favorito de Angola</span>
        </h1>
        
        <p className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="hero-description">
          Yala representa diversão, lazer e juventude vibrante com uma aura de triunfo. 
          Energia jovem em cada gole.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg"
            variant="outline"
            className="relative overflow-hidden backdrop-blur-md border-white/30 text-white px-8 py-3 text-lg font-semibold group transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%)`,
              boxShadow: `0 8px 32px rgba(220, 38, 38, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)`
            }}
            onClick={handleCTAClick}
            data-testid="button-hero-cta"
          >
            <span className="relative z-10">Descubra os Sabores</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="relative overflow-hidden backdrop-blur-md border-white/20 text-white px-8 py-3 text-lg group transition-all duration-300"
            style={{
              background: `rgba(255, 255, 255, 0.08)`,
              boxShadow: `0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)`
            }}
            onClick={handleExploreClick}
            data-testid="button-hero-explore"
          >
            <span className="relative z-10">Nossa História</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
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