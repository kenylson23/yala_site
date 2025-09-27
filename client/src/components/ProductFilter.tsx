import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Filter, X, SlidersHorizontal } from 'lucide-react';

interface FilterOptions {
  categories: string[];
  intensities: string[];
  features: string[];
}

interface ProductFilterProps {
  onFilterChange: (filters: ActiveFilters) => void;
  activeFilters: ActiveFilters;
}

export interface ActiveFilters {
  category: string | null;
  intensity: string | null;
  features: string[];
}

export default function ProductFilter({ onFilterChange, activeFilters }: ProductFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const filterOptions: FilterOptions = {
    categories: ['Todos', 'Clássicos', 'Cítricos', 'Tropicais'],
    intensities: ['Suave', 'Médio', 'Intenso'],
    features: ['Refrescante', 'Doce', 'Natural', 'Zero Açúcar', 'Vitaminas']
  };

  const handleCategoryChange = (category: string) => {
    const newCategory = category === 'Todos' ? null : category;
    onFilterChange({
      ...activeFilters,
      category: activeFilters.category === newCategory ? null : newCategory
    });
    console.log(`Category filter changed: ${newCategory}`);
  };

  const handleIntensityChange = (intensity: string) => {
    onFilterChange({
      ...activeFilters,
      intensity: activeFilters.intensity === intensity ? null : intensity
    });
    console.log(`Intensity filter changed: ${intensity}`);
  };

  const handleFeatureToggle = (feature: string) => {
    const newFeatures = activeFilters.features.includes(feature)
      ? activeFilters.features.filter(f => f !== feature)
      : [...activeFilters.features, feature];
    
    onFilterChange({
      ...activeFilters,
      features: newFeatures
    });
    console.log(`Feature filter toggled: ${feature}`);
  };

  const clearAllFilters = () => {
    onFilterChange({
      category: null,
      intensity: null,
      features: []
    });
    console.log('All filters cleared');
  };

  const hasActiveFilters = activeFilters.category || activeFilters.intensity || activeFilters.features.length > 0;

  return (
    <Card className="mb-8">
      <CardContent className="p-6">
        {/* Filter Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground" data-testid="title-filters">
              Filtros
            </h3>
            {hasActiveFilters && (
              <Badge variant="secondary" className="ml-2" data-testid="badge-active-filters">
                {(activeFilters.category ? 1 : 0) + 
                 (activeFilters.intensity ? 1 : 0) + 
                 activeFilters.features.length} ativo(s)
              </Badge>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={clearAllFilters}
                data-testid="button-clear-filters"
              >
                <X className="w-4 h-4 mr-1" />
                Limpar
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              data-testid="button-toggle-filters"
            >
              <Filter className="w-4 h-4 mr-1" />
              {isExpanded ? 'Menos' : 'Mais'} filtros
            </Button>
          </div>
        </div>

        {/* Quick Filters - Always Visible */}
        <div className="space-y-4">
          {/* Categories */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Categoria
            </label>
            <div className="flex flex-wrap gap-2">
              {filterOptions.categories.map((category) => (
                <Button
                  key={category}
                  variant={activeFilters.category === category || (category === 'Todos' && !activeFilters.category) ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryChange(category)}
                  className="transition-all duration-200"
                  data-testid={`button-category-${category.toLowerCase().replace(' ', '-')}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Expanded Filters */}
          {isExpanded && (
            <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
              {/* Intensity */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Intensidade
                </label>
                <div className="flex flex-wrap gap-2">
                  {filterOptions.intensities.map((intensity) => (
                    <Button
                      key={intensity}
                      variant={activeFilters.intensity === intensity ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleIntensityChange(intensity)}
                      className="transition-all duration-200"
                      data-testid={`button-intensity-${intensity.toLowerCase()}`}
                    >
                      {intensity}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Características
                </label>
                <div className="flex flex-wrap gap-2">
                  {filterOptions.features.map((feature) => (
                    <Badge
                      key={feature}
                      variant={activeFilters.features.includes(feature) ? "default" : "outline"}
                      className="cursor-pointer hover-elevate transition-all duration-200"
                      onClick={() => handleFeatureToggle(feature)}
                      data-testid={`badge-feature-${feature.toLowerCase().replace(' ', '-')}`}
                    >
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Active Filters Summary */}
        {hasActiveFilters && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Filtros ativos:</span>
              
              {activeFilters.category && (
                <Badge variant="secondary" className="gap-1" data-testid={`active-filter-category-${activeFilters.category.toLowerCase()}`}>
                  {activeFilters.category}
                  <X 
                    className="w-3 h-3 cursor-pointer hover:text-destructive" 
                    onClick={() => handleCategoryChange(activeFilters.category!)}
                  />
                </Badge>
              )}
              
              {activeFilters.intensity && (
                <Badge variant="secondary" className="gap-1" data-testid={`active-filter-intensity-${activeFilters.intensity.toLowerCase()}`}>
                  {activeFilters.intensity}
                  <X 
                    className="w-3 h-3 cursor-pointer hover:text-destructive" 
                    onClick={() => handleIntensityChange(activeFilters.intensity!)}
                  />
                </Badge>
              )}
              
              {activeFilters.features.map((feature) => (
                <Badge key={feature} variant="secondary" className="gap-1" data-testid={`active-filter-feature-${feature.toLowerCase().replace(' ', '-')}`}>
                  {feature}
                  <X 
                    className="w-3 h-3 cursor-pointer hover:text-destructive" 
                    onClick={() => handleFeatureToggle(feature)}
                  />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}