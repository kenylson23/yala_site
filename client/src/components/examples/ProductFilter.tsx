import { useState } from 'react';
import ProductFilter, { type ActiveFilters } from '../ProductFilter';

export default function ProductFilterExample() {
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({
    category: null,
    intensity: null,
    features: []
  });

  return (
    <div className="p-6">
      <ProductFilter 
        activeFilters={activeFilters}
        onFilterChange={setActiveFilters}
      />
      
      <div className="mt-4 p-4 bg-muted rounded-lg">
        <h4 className="font-semibold mb-2">Filtros Ativos:</h4>
        <pre className="text-sm">{JSON.stringify(activeFilters, null, 2)}</pre>
      </div>
    </div>
  );
}