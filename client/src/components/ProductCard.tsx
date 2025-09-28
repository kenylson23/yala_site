import { memo } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RotateCw, BarChart3, Palette, Zap, Droplets, Snowflake } from 'lucide-react';
import { OptimizedImage } from '@/components/ui/optimized-image';

interface ProductCardProps {
  name: string;
  description: string;
  color: string;
  gradient?: string;
  accentColor?: string;
  image?: string;
  isNew?: boolean;
  intensity: number;
  sweetness: number;
  refreshment: number;
  category: string;
  onView360?: () => void;
  onViewProfile?: () => void;
  onOpenMixer?: () => void;
}

const ProductCard = memo(function ProductCard({ 
  name, 
  description, 
  color, 
  gradient, 
  accentColor, 
  image, 
  isNew = false,
  intensity,
  sweetness,
  refreshment,
  category,
  onView360,
  onViewProfile,
  onOpenMixer
}: ProductCardProps) {
  const handleCardClick = useCallback((e: React.MouseEvent) => {
    // Only handle click if not clicking on buttons
    if ((e.target as HTMLElement).closest('button')) return;
    console.log(`Product card clicked: ${name}`);
  }, [name]);

  return (
    <Card 
      className="group hover-elevate cursor-pointer transition-all duration-300 product-card interactive-transition h-full"
      onClick={handleCardClick}
      data-testid={`card-product-${name.toLowerCase().replace(' ', '-')}`}
      data-cursor-color={name.toLowerCase()}
      data-product-name={name.toLowerCase()}
    >
      <CardContent className="p-4 sm:p-6">
        {/* Product Image */}
        <div className="relative mb-4">
          <div 
            className="w-full h-40 sm:h-48 rounded-md flex items-center justify-center text-white font-bold text-xl sm:text-2xl relative overflow-hidden"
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
              <OptimizedImage 
                src={image} 
                alt={name} 
                className="relative z-10 w-full h-full object-cover rounded-md" 
                width={200}
                height={192}
                loading="lazy"
                data-testid={`img-product-${name.toLowerCase().replace(' ', '-')}`}
              />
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
            className="font-semibold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors"
            data-testid={`text-product-name-${name.toLowerCase().replace(' ', '-')}`}
          >
            Yala {name}
          </h3>
          <p 
            className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-2"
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

        {/* Quick Stats */}
        <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-card-border/50">
          <div className="flex gap-2 sm:gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3" />
              <span className="hidden sm:inline">{intensity}/5</span>
              <span className="sm:hidden">{intensity}</span>
            </span>
            <span className="flex items-center gap-1">
              <Droplets className="w-3 h-3" />
              <span className="hidden sm:inline">{sweetness}/5</span>
              <span className="sm:hidden">{sweetness}</span>
            </span>
            <span className="flex items-center gap-1">
              <Snowflake className="w-3 h-3" />
              <span className="hidden sm:inline">{refreshment}/5</span>
              <span className="sm:hidden">{refreshment}</span>
            </span>
          </div>
          <Badge 
            variant="secondary" 
            className="text-xs px-2 py-0.5 flex-shrink-0"
            style={{ 
              backgroundColor: `${accentColor || color}20`,
              color: accentColor || color 
            }}
          >
            {category}
          </Badge>
        </div>
      </CardContent>

      {/* Interactive Actions */}
      <CardFooter className="pt-0 pb-4 px-4 sm:px-6 mt-auto">
        <div className="flex gap-1.5 sm:gap-2 w-full">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 text-xs"
            onClick={() => onView360?.()}
            data-testid={`button-360-${name.toLowerCase().replace(' ', '-')}`}
            data-cursor-color="button"
          >
            <RotateCw className="w-3 h-3 mr-1" />
            <span className="hidden sm:inline">360°</span>
            <span className="sm:hidden">360</span>
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 text-xs"
            onClick={() => onViewProfile?.()}
            data-testid={`button-profile-${name.toLowerCase().replace(' ', '-')}`}
            data-cursor-color="button"
          >
            <BarChart3 className="w-3 h-3 mr-1" />
            <span className="hidden sm:inline">Perfil</span>
            <span className="sm:hidden">Stats</span>
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 text-xs"
            onClick={() => onOpenMixer?.()}
            data-testid={`button-mix-${name.toLowerCase().replace(' ', '-')}`}
            data-cursor-color="button"
          >
            <Palette className="w-3 h-3 mr-1" />
            Mix
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
});

export default ProductCard;