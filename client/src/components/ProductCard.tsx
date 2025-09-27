import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  name: string;
  description: string;
  color: string;
  gradient?: string;
  accentColor?: string;
  image?: string;
  isNew?: boolean;
}

export default function ProductCard({ name, description, color, gradient, accentColor, image, isNew = false }: ProductCardProps) {
  const handleCardClick = () => {
    console.log(`Product card clicked: ${name}`);
  };

  return (
    <Card 
      className="group hover-elevate cursor-pointer transition-all duration-300"
      onClick={handleCardClick}
      data-testid={`card-product-${name.toLowerCase().replace(' ', '-')}`}
    >
      <CardContent className="p-6">
        {/* Product Image */}
        <div className="relative mb-4">
          <div 
            className="w-full h-48 rounded-md flex items-center justify-center text-white font-bold text-2xl relative overflow-hidden"
            style={{ 
              background: gradient || `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)`,
              boxShadow: `0 8px 32px ${accentColor || color}40`
            }}
          >
            {/* Subtle overlay pattern for texture */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.1) 0%, transparent 50%),
                                 radial-gradient(circle at 70% 70%, rgba(255,255,255,0.08) 0%, transparent 50%)`
              }}
            />
            
            {image ? (
              <img src={image} alt={name} className="relative z-10 w-full h-full object-cover rounded-md" />
            ) : (
              <span className="relative z-10 text-white drop-shadow-lg">YALA</span>
            )}
          </div>
          {isNew && (
            <Badge 
              variant="destructive"
              className="absolute top-2 right-2 bg-primary"
              data-testid={`badge-new-${name.toLowerCase().replace(' ', '-')}`}
            >
              Novo
            </Badge>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 
            className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors"
            data-testid={`text-product-name-${name.toLowerCase().replace(' ', '-')}`}
          >
            Yala {name}
          </h3>
          <p 
            className="text-muted-foreground text-sm leading-relaxed"
            data-testid={`text-product-description-${name.toLowerCase().replace(' ', '-')}`}
          >
            {description}
          </p>
        </div>

        {/* Flavor Color Indicator */}
        <div className="flex items-center mt-4 gap-2">
          <div 
            className="w-4 h-4 rounded-full border-2 border-card-border relative"
            style={{ 
              background: gradient || color,
              boxShadow: `0 2px 8px ${accentColor || color}50`
            }}
          >
            <div 
              className="absolute inset-0 rounded-full opacity-30"
              style={{
                backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, transparent 70%)'
              }}
            />
          </div>
          <span className="text-xs text-muted-foreground">Sabor {name}</span>
        </div>
      </CardContent>
    </Card>
  );
}