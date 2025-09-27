import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

interface FlavorData {
  name: string;
  color: string;
  gradient: string;
  accentColor: string;
  intensity: number;
  sweetness: number;
  refreshment: number;
  category: string;
}

interface FlavorProfileRadarProps {
  flavor: FlavorData;
  isOpen: boolean;
  onClose: () => void;
}

// Radar chart component
const RadarChart = ({ flavor }: { flavor: FlavorData }) => {
  const size = 200;
  const center = size / 2;
  const maxRadius = 80;

  // Define properties and their values (0-5 scale)
  const properties = [
    { name: 'Intensidade', value: flavor.intensity, angle: 0 },
    { name: 'Doçura', value: flavor.sweetness, angle: 90 },
    { name: 'Refrescância', value: flavor.refreshment, angle: 180 },
    { name: 'Acidez', value: 5 - flavor.sweetness, angle: 270 }, // Inverse relationship
  ];

  // Calculate positions for radar points
  const radarPoints = properties.map(prop => {
    const radius = (prop.value / 5) * maxRadius;
    const angleRad = (prop.angle * Math.PI) / 180;
    return {
      x: center + radius * Math.cos(angleRad),
      y: center + radius * Math.sin(angleRad),
      ...prop
    };
  });

  // Create radar polygon path
  const radarPath = radarPoints
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ') + ' Z';

  // Grid circles for scale
  const gridCircles = [1, 2, 3, 4, 5].map(level => ({
    radius: (level / 5) * maxRadius,
    level
  }));

  return (
    <div className="relative">
      <svg width={size} height={size} className="drop-shadow-lg radar-chart">
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={maxRadius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="1"
          opacity="0.3"
        />
        
        {/* Grid circles */}
        {gridCircles.map(grid => (
          <circle
            key={grid.level}
            cx={center}
            cy={center}
            r={grid.radius}
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="0.5"
            opacity="0.2"
          />
        ))}
        
        {/* Grid lines to properties */}
        {properties.map((prop, index) => {
          const angleRad = (prop.angle * Math.PI) / 180;
          const endX = center + maxRadius * Math.cos(angleRad);
          const endY = center + maxRadius * Math.sin(angleRad);
          
          return (
            <line
              key={index}
              x1={center}
              y1={center}
              x2={endX}
              y2={endY}
              stroke="hsl(var(--border))"
              strokeWidth="0.5"
              opacity="0.3"
            />
          );
        })}
        
        {/* Radar area */}
        <path
          d={radarPath}
          fill={flavor.color}
          fillOpacity="0.2"
          stroke={flavor.color}
          strokeWidth="2"
        />
        
        {/* Data points */}
        {radarPoints.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="4"
            fill={flavor.color}
            stroke="white"
            strokeWidth="2"
          />
        ))}
        
        {/* Center point */}
        <circle
          cx={center}
          cy={center}
          r="2"
          fill="hsl(var(--foreground))"
        />
      </svg>
      
      {/* Property labels */}
      <div className="absolute inset-0 pointer-events-none">
        {properties.map((prop, index) => {
          const angleRad = (prop.angle * Math.PI) / 180;
          const labelRadius = maxRadius + 15;
          const labelX = center + labelRadius * Math.cos(angleRad);
          const labelY = center + labelRadius * Math.sin(angleRad);
          
          return (
            <div
              key={index}
              className="absolute text-xs font-semibold text-foreground bg-background/80 backdrop-blur-sm px-2 py-1 rounded border"
              style={{
                left: labelX - 25,
                top: labelY - 10,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {prop.name}
              <div className="text-primary font-bold">{prop.value.toFixed(1)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function FlavorProfileRadar({ flavor, isOpen, onClose }: FlavorProfileRadarProps) {
  // Calculate overall flavor profile
  const flavorProfile = useMemo(() => {
    const avg = (flavor.intensity + flavor.sweetness + flavor.refreshment) / 3;
    const acidLevel = 5 - flavor.sweetness;
    
    let profileType = '';
    let description = '';
    
    if (flavor.refreshment >= 4 && acidLevel >= 3) {
      profileType = 'Refrescante Ácido';
      description = 'Perfeito para dias quentes, com acidez refrescante que desperta os sentidos.';
    } else if (flavor.sweetness >= 4 && flavor.intensity >= 3) {
      profileType = 'Doce Intenso';
      description = 'Sabor marcante e doce, ideal para quem gosta de sabores pronunciados.';
    } else if (avg >= 4) {
      profileType = 'Equilibrado Premium';
      description = 'Combinação harmoniosa de todas as características, oferecendo uma experiência completa.';
    } else if (flavor.intensity <= 2) {
      profileType = 'Suave Delicado';
      description = 'Sabor sutil e delicado, perfeito para paladares que preferem suavidade.';
    } else {
      profileType = 'Clássico Balanceado';
      description = 'O equilíbrio perfeito entre todos os elementos, um verdadeiro clássico.';
    }
    
    return { type: profileType, description, averageScore: avg };
  }, [flavor]);

  // Food pairing suggestions based on flavor profile
  const pairingSuggestions = useMemo(() => {
    const suggestions = [];
    
    if (flavor.intensity >= 4) {
      suggestions.push('🍖 Churrascos', '🌶️ Comida Apimentada', '🧀 Queijos Fortes');
    }
    if (flavor.sweetness >= 4) {
      suggestions.push('🍰 Sobremesas', '🍓 Frutas Doces', '🍫 Chocolates');
    }
    if (flavor.refreshment >= 4) {
      suggestions.push('🥗 Saladas Frescas', '🐟 Peixes Grelhados', '🍋 Ceviche');
    }
    if (5 - flavor.sweetness >= 4) {
      suggestions.push('🍤 Frutos do Mar', '🥑 Guacamole', '🫒 Azeitonas');
    }
    
    // Default suggestions if none specific
    if (suggestions.length === 0) {
      suggestions.push('🍕 Pizza', '🥪 Sanduíches', '🍿 Petiscos');
    }
    
    return suggestions;
  }, [flavor]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 modal-backdrop">
      <Card className="w-full max-w-3xl mx-auto max-h-[90vh] overflow-y-auto modal-content">
        <CardHeader className="border-b" style={{ background: `${flavor.gradient}, rgba(255,255,255,0.95)` }}>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-white drop-shadow-lg" data-testid="title-flavor-profile">
                📊 Perfil do Sabor - Yala {flavor.name}
              </CardTitle>
              <p className="text-white/90 drop-shadow">Análise completa das características do sabor</p>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              className="text-white hover:bg-white/20"
              data-testid="button-close-radar"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Radar Chart */}
            <div className="flex flex-col items-center">
              <h3 className="text-lg font-semibold mb-4">Gráfico de Características</h3>
              <RadarChart flavor={flavor} />
              
              {/* Legend */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: flavor.color }} />
                  <span>Valores do sabor</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border" style={{ borderColor: 'hsl(var(--border))' }} />
                  <span>Escala (0-5)</span>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="space-y-6">
              
              {/* Profile Type */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Tipo de Perfil</h3>
                <div className="space-y-3">
                  <Badge 
                    variant="secondary" 
                    className="text-lg px-4 py-2"
                    style={{ 
                      background: `${flavor.gradient}20`,
                      color: flavor.color,
                      borderColor: flavor.color
                    }}
                  >
                    {flavorProfile.type}
                  </Badge>
                  <p className="text-muted-foreground leading-relaxed">
                    {flavorProfile.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Pontuação Geral:</span>
                    <div 
                      className="px-3 py-1 rounded-full text-sm font-bold text-white"
                      style={{ backgroundColor: flavor.color }}
                    >
                      {flavorProfile.averageScore.toFixed(1)}/5.0
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Characteristics */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Características Detalhadas</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded">
                    <span className="font-medium">⚡ Intensidade</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-border rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all duration-500"
                          style={{ 
                            width: `${(flavor.intensity / 5) * 100}%`,
                            backgroundColor: flavor.color 
                          }}
                        />
                      </div>
                      <span className="font-bold min-w-[2rem]">{flavor.intensity}/5</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded">
                    <span className="font-medium">🍯 Doçura</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-border rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all duration-500"
                          style={{ 
                            width: `${(flavor.sweetness / 5) * 100}%`,
                            backgroundColor: flavor.color 
                          }}
                        />
                      </div>
                      <span className="font-bold min-w-[2rem]">{flavor.sweetness}/5</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded">
                    <span className="font-medium">❄️ Refrescância</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-border rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all duration-500"
                          style={{ 
                            width: `${(flavor.refreshment / 5) * 100}%`,
                            backgroundColor: flavor.color 
                          }}
                        />
                      </div>
                      <span className="font-bold min-w-[2rem]">{flavor.refreshment}/5</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded">
                    <span className="font-medium">🍋 Acidez</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-border rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all duration-500"
                          style={{ 
                            width: `${((5 - flavor.sweetness) / 5) * 100}%`,
                            backgroundColor: flavor.color 
                          }}
                        />
                      </div>
                      <span className="font-bold min-w-[2rem]">{(5 - flavor.sweetness).toFixed(1)}/5</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pairing Suggestions */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Harmonizações Sugeridas</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Alimentos que combinam perfeitamente com Yala {flavor.name}:
                </p>
                <div className="flex flex-wrap gap-2">
                  {pairingSuggestions.map((suggestion, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="bg-background hover:bg-muted/50 transition-colors"
                    >
                      {suggestion}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Fun Facts */}
          <div className="mt-8 p-4 bg-muted/20 rounded-lg border">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              🧠 Curiosidades sobre o Perfil
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong>Categoria:</strong> {flavor.category}
              </div>
              <div>
                <strong>Momento Ideal:</strong> {
                  flavor.refreshment >= 4 ? 'Após exercícios' :
                  flavor.sweetness >= 4 ? 'Sobremesa' :
                  flavor.intensity >= 4 ? 'Refeições salgadas' :
                  'Qualquer hora do dia'
                }
              </div>
              <div>
                <strong>Temperatura Ideal:</strong> {
                  flavor.refreshment >= 4 ? 'Bem gelado (2-4°C)' :
                  'Gelado (4-6°C)'
                }
              </div>
              <div>
                <strong>Experiência:</strong> {
                  flavorProfile.averageScore >= 4 ? 'Premium' :
                  flavorProfile.averageScore >= 3 ? 'Balanceada' :
                  'Suave'
                }
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}