import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { X, Shuffle, Save, Share2, FlaskConical } from 'lucide-react';

interface Flavor {
  name: string;
  color: string;
  gradient: string;
  accentColor: string;
  intensity: number;
  sweetness: number;
  refreshment: number;
  category: string;
}

interface MixingSimulatorProps {
  flavors: Flavor[];
  isOpen: boolean;
  onClose: () => void;
}

interface FlavorMix {
  flavor: Flavor;
  percentage: number;
}

export default function MixingSimulator({ flavors, isOpen, onClose }: MixingSimulatorProps) {
  const [selectedMix, setSelectedMix] = useState<FlavorMix[]>([]);
  const [mixName, setMixName] = useState('');

  // Calculate combined properties of the mix
  const mixedProperties = useMemo(() => {
    if (selectedMix.length === 0) return { intensity: 0, sweetness: 0, refreshment: 0 };
    
    const totalPercentage = selectedMix.reduce((sum, mix) => sum + mix.percentage, 0);
    if (totalPercentage === 0) return { intensity: 0, sweetness: 0, refreshment: 0 };
    
    return selectedMix.reduce((acc, mix) => {
      const weight = mix.percentage / totalPercentage;
      return {
        intensity: acc.intensity + (mix.flavor.intensity * weight),
        sweetness: acc.sweetness + (mix.flavor.sweetness * weight),
        refreshment: acc.refreshment + (mix.flavor.refreshment * weight)
      };
    }, { intensity: 0, sweetness: 0, refreshment: 0 });
  }, [selectedMix]);

  // Generate mixed gradient
  const mixedGradient = useMemo(() => {
    if (selectedMix.length === 0) return 'linear-gradient(135deg, #E5E7EB 0%, #9CA3AF 100%)';
    
    const totalPercentage = selectedMix.reduce((sum, mix) => sum + mix.percentage, 0);
    if (totalPercentage === 0) return 'linear-gradient(135deg, #E5E7EB 0%, #9CA3AF 100%)';
    
    const colorStops = selectedMix
      .sort((a, b) => b.percentage - a.percentage)
      .map((mix, index) => {
        const weight = (mix.percentage / totalPercentage) * 100;
        const position = index === 0 ? 0 : (index / selectedMix.length) * 100;
        return `${mix.flavor.color} ${position}%, ${mix.flavor.color} ${position + weight}%`;
      })
      .join(', ');
    
    return `linear-gradient(135deg, ${colorStops})`;
  }, [selectedMix]);

  const addFlavorToMix = (flavor: Flavor) => {
    const existing = selectedMix.find(mix => mix.flavor.name === flavor.name);
    if (existing) return;
    
    if (selectedMix.length < 3) {
      const basePercentage = selectedMix.length === 0 ? 100 : Math.max(10, 100 - selectedMix.reduce((sum, mix) => sum + mix.percentage, 0));
      setSelectedMix([...selectedMix, { flavor, percentage: Math.min(basePercentage, 50) }]);
    }
  };

  const removeFlavor = (flavorName: string) => {
    setSelectedMix(selectedMix.filter(mix => mix.flavor.name !== flavorName));
  };

  const updatePercentage = (flavorName: string, percentage: number) => {
    setSelectedMix(selectedMix.map(mix => 
      mix.flavor.name === flavorName 
        ? { ...mix, percentage: percentage }
        : mix
    ));
  };

  const randomMix = () => {
    const shuffledFlavors = [...flavors].sort(() => Math.random() - 0.5);
    const numberOfFlavors = Math.floor(Math.random() * 3) + 1;
    const selectedFlavors = shuffledFlavors.slice(0, numberOfFlavors);
    
    const percentages = selectedFlavors.map(() => Math.floor(Math.random() * 60) + 20);
    const total = percentages.reduce((sum, p) => sum + p, 0);
    const normalized = percentages.map(p => Math.round((p / total) * 100));
    
    setSelectedMix(selectedFlavors.map((flavor, index) => ({
      flavor,
      percentage: normalized[index]
    })));
    
    const randomNames = ['Explosão Tropical', 'Mix Refrescante', 'Sabor Único', 'Combinação Perfeita', 'Sua Criação'];
    setMixName(randomNames[Math.floor(Math.random() * randomNames.length)]);
  };

  const clearMix = () => {
    setSelectedMix([]);
    setMixName('');
  };

  const totalPercentage = selectedMix.reduce((sum, mix) => sum + mix.percentage, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 modal-backdrop">
      <Card className="w-full max-w-4xl mx-auto max-h-[90vh] overflow-y-auto modal-content">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold flex items-center gap-3" data-testid="title-mixing-simulator">
                <FlaskConical className="w-7 h-7 text-primary" />
                Mixing Simulator
              </CardTitle>
              <p className="text-muted-foreground">Crie sua combinação perfeita de sabores Yala</p>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              data-testid="button-close-mixer"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Flavor Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Escolha os Sabores</h3>
              <div className="grid grid-cols-2 gap-3">
                {flavors.map((flavor) => {
                  const isSelected = selectedMix.some(mix => mix.flavor.name === flavor.name);
                  const canAdd = selectedMix.length < 3;
                  
                  return (
                    <Button
                      key={flavor.name}
                      variant={isSelected ? "default" : "outline"}
                      className="h-auto p-3 flex flex-col gap-2 transition-all duration-200"
                      onClick={() => addFlavorToMix(flavor)}
                      disabled={isSelected || !canAdd}
                      data-testid={`button-add-flavor-${flavor.name.toLowerCase()}`}
                      style={{
                        background: isSelected ? flavor.gradient : undefined,
                        opacity: (!canAdd && !isSelected) ? 0.5 : 1
                      }}
                    >
                      <div 
                        className="w-6 h-6 rounded-full border-2"
                        style={{ 
                          background: flavor.gradient,
                          borderColor: isSelected ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.2)'
                        }}
                      />
                      <span className={isSelected ? 'text-white font-semibold' : ''}>
                        {flavor.name}
                      </span>
                    </Button>
                  );
                })}
              </div>
              
              {selectedMix.length >= 3 && (
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  ✨ Máximo de 3 sabores por mistura
                </p>
              )}
            </div>

            {/* Mix Configuration */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Sua Mistura</h3>
              
              {selectedMix.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <div className="text-4xl mb-4">🥤</div>
                  <p>Selecione sabores para começar sua mistura</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Mix Visualization */}
                  <div className="relative">
                    <div 
                      className="w-full h-32 rounded-lg border-2 border-card-border flex items-center justify-center text-white font-bold text-xl relative overflow-hidden mixing-bottle"
                      style={{ background: mixedGradient }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                      <span className="relative z-10 drop-shadow-lg">
                        {mixName || 'Sua Mistura'}
                      </span>
                      
                      {/* Percentage indicator */}
                      <div className="absolute top-2 right-2 bg-black/20 backdrop-blur-sm rounded px-2 py-1 text-xs">
                        {totalPercentage.toFixed(0)}%
                      </div>
                    </div>
                  </div>

                  {/* Mix name input */}
                  <div>
                    <input
                      type="text"
                      placeholder="Nome da sua mistura..."
                      value={mixName}
                      onChange={(e) => setMixName(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      data-testid="input-mix-name"
                    />
                  </div>

                  {/* Flavor percentages */}
                  <div className="space-y-3">
                    {selectedMix.map((mix) => (
                      <div key={mix.flavor.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-4 h-4 rounded-full"
                              style={{ background: mix.flavor.gradient }}
                            />
                            <span className="font-medium">{mix.flavor.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground min-w-[3rem]">
                              {mix.percentage}%
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => removeFlavor(mix.flavor.name)}
                              data-testid={`button-remove-${mix.flavor.name.toLowerCase()}`}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        <Slider
                          value={[mix.percentage]}
                          onValueChange={([value]) => updatePercentage(mix.flavor.name, value)}
                          max={100}
                          min={1}
                          step={1}
                          className="w-full"
                          data-testid={`slider-${mix.flavor.name.toLowerCase()}`}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Mix properties */}
                  <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                    <h4 className="font-semibold text-sm">Características da Mistura</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center">
                        <div className="font-semibold text-primary">{mixedProperties.intensity.toFixed(1)}/5</div>
                        <div className="text-muted-foreground">Intensidade</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-primary">{mixedProperties.sweetness.toFixed(1)}/5</div>
                        <div className="text-muted-foreground">Doçura</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-primary">{mixedProperties.refreshment.toFixed(1)}/5</div>
                        <div className="text-muted-foreground">Refrescância</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t">
            <Button 
              variant="outline" 
              onClick={randomMix}
              className="gap-2"
              data-testid="button-random-mix"
            >
              <Shuffle className="w-4 h-4" />
              Mistura Aleatória
            </Button>
            
            <Button 
              variant="outline" 
              onClick={clearMix}
              disabled={selectedMix.length === 0}
              className="gap-2"
              data-testid="button-clear-mix"
            >
              <X className="w-4 h-4" />
              Limpar
            </Button>

            {selectedMix.length > 0 && (
              <>
                <Button 
                  variant="default"
                  className="gap-2"
                  data-testid="button-save-mix"
                  onClick={() => {
                    // Here we could save to localStorage or send to backend
                    alert(`Mistura "${mixName || 'Sua Criação'}" salva com sucesso! 🎉`);
                  }}
                >
                  <Save className="w-4 h-4" />
                  Salvar Mistura
                </Button>
                
                <Button 
                  variant="outline"
                  className="gap-2"
                  data-testid="button-share-mix"
                  onClick={() => {
                    const mixData = {
                      name: mixName || 'Mistura Yala',
                      flavors: selectedMix.map(m => ({ name: m.flavor.name, percentage: m.percentage })),
                      properties: mixedProperties
                    };
                    navigator.clipboard?.writeText(JSON.stringify(mixData, null, 2));
                    alert('Mistura copiada para área de transferência! 📋');
                  }}
                >
                  <Share2 className="w-4 h-4" />
                  Compartilhar
                </Button>
              </>
            )}
          </div>

          {/* Tips */}
          <div className="mt-4 p-4 bg-muted/20 rounded-lg">
            <p className="text-sm text-muted-foreground">
              💡 <strong>Dicas:</strong> Misturas equilibradas ficam entre 80-120% no total. 
              Experimente diferentes proporções para descobrir seu sabor ideal!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}