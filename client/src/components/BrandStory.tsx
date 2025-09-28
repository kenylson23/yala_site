import { memo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Users, Trophy, Zap } from 'lucide-react';
import { OptimizedImage } from '@/components/ui/optimized-image';
import yalaBottleImage from '@assets/yala_deserto_brand_story.jpg';

const BrandStory = memo(function BrandStory() {
  const values = [
    {
      icon: Sparkles,
      title: "Diversão",
      description: "Cada gole traz alegria e momentos especiais"
    },
    {
      icon: Users,
      title: "Juventude", 
      description: "Energia vibrante para a nova geração angolana"
    },
    {
      icon: Trophy,
      title: "Triunfo",
      description: "Celebramos cada conquista com você"
    },
    {
      icon: Zap,
      title: "Energia",
      description: "Vitalidade para seus momentos mais intensos"
    }
  ];

  return (
    <section 
      id="sobre" 
      className="py-16 lg:py-24 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, 
          hsl(var(--background)) 0%, 
          hsl(var(--background-subtle)) 40%, 
          hsl(var(--muted)) 100%)`
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="title-brand-story">
              A História da <span className="text-primary">Yala</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="description-brand-story">
              Nascida em Angola, a Yala representa mais que um refrigerante. Somos um símbolo de 
              diversão, lazer e juventude vibrante com uma aura de triunfo. Criada pelo Noble Group, 
              a Yala conquistou o coração dos angolanos se tornando o refrigerante favorito do país.
            </p>
            
            {/* Brand Values */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => {
                const gradients = [
                  'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%)',
                  'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(52, 211, 153, 0.05) 100%)',
                  'linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(253, 186, 116, 0.05) 100%)',
                  'linear-gradient(135deg, rgba(234, 179, 8, 0.1) 0%, rgba(253, 224, 71, 0.05) 100%)'
                ];
                
                return (
                  <Card 
                    key={index} 
                    className="hover-elevate cursor-pointer relative overflow-hidden border border-card-border/50 backdrop-blur-sm transition-all duration-300 group"
                    style={{
                      background: gradients[index],
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
                    }}
                    data-testid={`card-value-${value.title.toLowerCase()}`}
                  >
                    <CardContent className="p-4 text-center relative z-10">
                      <div 
                        className="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.2) 0%, rgba(220, 38, 38, 0.1) 100%)',
                          boxShadow: '0 4px 16px rgba(220, 38, 38, 0.2)'
                        }}
                      >
                        <value.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-1" data-testid={`text-value-title-${value.title.toLowerCase()}`}>
                        {value.title}
                      </h3>
                      <p className="text-xs text-muted-foreground" data-testid={`text-value-description-${value.title.toLowerCase()}`}>
                        {value.description}
                      </p>
                    </CardContent>
                    {/* Subtle shine effect */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%)'
                      }}
                    />
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Multiple gradient background layers for depth */}
              <div className="absolute inset-0 -inset-4">
                <div 
                  className="absolute inset-0 rounded-full blur-3xl opacity-60"
                  style={{
                    background: 'radial-gradient(circle, rgba(220, 38, 38, 0.3) 0%, rgba(220, 38, 38, 0.1) 50%, transparent 100%)'
                  }}
                />
                <div 
                  className="absolute inset-0 rounded-full blur-2xl opacity-40"
                  style={{
                    background: 'radial-gradient(circle at 30% 70%, rgba(239, 68, 68, 0.4) 0%, transparent 60%)'
                  }}
                />
              </div>
              
              {/* Subtle animated glow */}
              <div 
                className="absolute inset-0 -inset-2 rounded-full opacity-30 animate-pulse"
                style={{
                  background: 'conic-gradient(from 0deg, rgba(220, 38, 38, 0.1), rgba(239, 68, 68, 0.2), rgba(220, 38, 38, 0.1))',
                  filter: 'blur(20px)'
                }}
              />
              
              <OptimizedImage 
                src={yalaBottleImage}
                alt="Yala no deserto - História da marca"
                className="relative z-10 w-80 h-60 object-cover rounded-lg drop-shadow-2xl"
                width={320}
                height={240}
                loading="lazy"
                data-testid="img-yala-bottle"
              />
              
              {/* Shine effect */}
              <div 
                className="absolute top-0 left-0 w-full h-full z-20 opacity-20 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, transparent 30%, rgba(255, 255, 255, 0.3) 50%, transparent 70%)',
                  transform: 'translateX(-100%)',
                  animation: 'shine 3s infinite'
                }}
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-border">
          <div className="text-center" data-testid="stat-favorite">
            <div className="text-3xl font-bold text-primary mb-2">#1</div>
            <div className="text-sm text-muted-foreground">Favorito em Angola</div>
          </div>
          <div className="text-center" data-testid="stat-flavors">
            <div className="text-3xl font-bold text-primary mb-2">5</div>
            <div className="text-sm text-muted-foreground">Sabores Únicos</div>
          </div>
          <div className="text-center" data-testid="stat-years">
            <div className="text-3xl font-bold text-primary mb-2">10+</div>
            <div className="text-sm text-muted-foreground">Anos no Mercado</div>
          </div>
          <div className="text-center" data-testid="stat-satisfaction">
            <div className="text-3xl font-bold text-primary mb-2">99%</div>
            <div className="text-sm text-muted-foreground">Satisfação</div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default BrandStory;