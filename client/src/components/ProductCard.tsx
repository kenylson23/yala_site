import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  name: string;
  description: string;
  color: string;
  image?: string;
  isNew?: boolean;
}

export default function ProductCard({ name, description, color, image, isNew = false }: ProductCardProps) {
  const handleCardClick = () => {
    console.log(`Product card clicked: ${name}`);
  };

  return (
    <Card 
      className="group hover-elevate cursor-pointer transition-all duration-300 hover:scale-105"
      onClick={handleCardClick}
      data-testid={`card-product-${name.toLowerCase().replace(' ', '-')}`}
    >
      <CardContent className="p-6">
        {/* Product Image */}
        <div className="relative mb-4">
          <div 
            className="w-full h-48 rounded-md flex items-center justify-center text-white font-bold text-2xl"
            style={{ backgroundColor: color }}
          >
            {image ? (
              <img src={image} alt={name} className="w-full h-full object-cover rounded-md" />
            ) : (
              <span className="text-white">YALA</span>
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
            className="w-4 h-4 rounded-full border-2 border-gray-200"
            style={{ backgroundColor: color }}
          ></div>
          <span className="text-xs text-muted-foreground">Sabor {name}</span>
        </div>
      </CardContent>
    </Card>
  );
}