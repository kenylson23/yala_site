import { useState } from 'react';
import { Button } from '@/components/ui/button';
import ProductComparator from '../ProductComparator';

export default function ProductComparatorExample() {
  const [isOpen, setIsOpen] = useState(false);

  // todo: remove mock data
  const mockProducts = [
    {
      name: "Cola",
      description: "O sabor clássico que conquista gerações",
      color: "#DC2626",
      features: ["Clássico", "Refrescante", "Tradicional"],
      intensity: 4,
      sweetness: 3,
      refreshment: 4
    },
    {
      name: "Laranja",
      description: "Explosão cítrica de sabor laranja natural",
      color: "#EA580C",
      features: ["Cítrico", "Natural", "Vitamina C"],
      intensity: 3,
      sweetness: 4,
      refreshment: 5
    },
    {
      name: "Lima",
      description: "Refrescância tropical com sabor lima autêntico",
      color: "#16A34A",
      features: ["Tropical", "Refrescante", "Natural"],
      intensity: 3,
      sweetness: 2,
      refreshment: 5
    }
  ];

  return (
    <div className="p-6">
      <Button onClick={() => setIsOpen(true)}>
        Abrir Comparador
      </Button>
      <ProductComparator 
        products={mockProducts}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}