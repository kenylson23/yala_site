import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Users, Trophy, Zap } from 'lucide-react';
import yalaBottleImage from '@assets/generated_images/Yala_soft_drink_bottle_4f87a210.png';

export default function BrandStory() {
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
    <section id="sobre" className="py-16 lg:py-24 bg-muted/30">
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
              {values.map((value, index) => (
                <Card key={index} className="hover-elevate cursor-pointer" data-testid={`card-value-${value.title.toLowerCase()}`}>
                  <CardContent className="p-4 text-center">
                    <value.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold text-foreground mb-1" data-testid={`text-value-title-${value.title.toLowerCase()}`}>
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground" data-testid={`text-value-description-${value.title.toLowerCase()}`}>
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
              <img 
                src={yalaBottleImage}
                alt="Garrafa Yala premium"
                className="relative z-10 w-80 h-auto object-contain"
                data-testid="img-yala-bottle"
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
}