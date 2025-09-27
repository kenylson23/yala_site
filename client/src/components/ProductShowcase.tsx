import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import ProductCard from './ProductCard';
import ProductFilter, { type ActiveFilters } from './ProductFilter';
import ProductComparator from './ProductComparator';
import Product360Preview from './Product360Preview';
import FlavorProfileRadar from './FlavorProfileRadar';
import MixingSimulator from './MixingSimulator';
import { ArrowLeftRight } from 'lucide-react';
import productsImage from '@assets/yala_familia_completa_banner.jpg';

interface Product {
  name: string;
  description: string;
  color: string;
  gradient: string;
  accentColor: string;
  isNew: boolean;
  category: string;
  intensity: number;
  sweetness: number;
  refreshment: number;
  features: string[];
}

export default function ProductShowcase() {
  const [showComparator, setShowComparator] = useState(false);
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({
    category: null,
    intensity: null,
    features: []
  });
  
  // New interactive modals state
  const [show360Preview, setShow360Preview] = useState(false);
  const [selectedProduct360, setSelectedProduct360] = useState<Product | null>(null);
  const [showFlavorProfile, setShowFlavorProfile] = useState(false);
  const [selectedProductProfile, setSelectedProductProfile] = useState<Product | null>(null);
  const [showMixingSimulator, setShowMixingSimulator] = useState(false);

  // todo: remove mock data
  const allProducts: Product[] = [
    {
      name: "Cola",
      description: "O sabor clássico que conquista gerações. Refrescante e vibrante com o toque especial da Yala.",
      color: "#B91C1C",
      gradient: "linear-gradient(135deg, #B91C1C 0%, #DC2626 50%, #EF4444 100%)",
      accentColor: "#7F1D1D",
      isNew: false,
      category: "Clássicos",
      intensity: 4,
      sweetness: 3,
      refreshment: 4,
      features: ["Refrescante", "Tradicional"]
    },
    {
      name: "Laranja", 
      description: "Explosão cítrica de sabor laranja natural. Perfeito para momentos de energia e alegria.",
      color: "#EA580C",
      gradient: "linear-gradient(135deg, #EA580C 0%, #FB923C 50%, #FDBA74 100%)",
      accentColor: "#C2410C",
      isNew: false,
      category: "Cítricos",
      intensity: 3,
      sweetness: 4,
      refreshment: 5,
      features: ["Natural", "Vitaminas", "Doce"]
    },
    {
      name: "Lima",
      description: "Refrescância tropical com sabor lima autêntico. Ideal para os dias quentes de Angola.",
      color: "#059669",
      gradient: "linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)",
      accentColor: "#047857",
      isNew: true,
      category: "Tropicais",
      intensity: 3,
      sweetness: 2,
      refreshment: 5,
      features: ["Refrescante", "Natural"]
    },
    {
      name: "Coco",
      description: "Sabor tropical exótico de coco fresco. Uma experiência única e refrescante.",
      color: "#92400E",
      gradient: "linear-gradient(135deg, #92400E 0%, #B45309 50%, #D97706 100%)",
      accentColor: "#78350F",
      isNew: false,
      category: "Tropicais",
      intensity: 2,
      sweetness: 3,
      refreshment: 4,
      features: ["Natural", "Doce"]
    },
    {
      name: "Limão",
      description: "Acidez perfeita do limão natural. Revitalizante e cheio de energia jovem.",
      color: "#EAB308",
      gradient: "linear-gradient(135deg, #EAB308 0%, #FDE047 50%, #FEF08A 100%)",
      accentColor: "#CA8A04",
      isNew: false,
      category: "Cítricos",
      intensity: 4,
      sweetness: 1,
      refreshment: 5,
      features: ["Refrescante", "Natural"]
    }
  ];

  // Filter products based on active filters
  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      // Category filter
      if (activeFilters.category && product.category !== activeFilters.category) {
        return false;
      }

      // Intensity filter
      if (activeFilters.intensity) {
        const intensityMap = { 'Suave': [1, 2], 'Médio': [3], 'Intenso': [4, 5] };
        const allowedIntensities = intensityMap[activeFilters.intensity as keyof typeof intensityMap];
        if (!allowedIntensities.includes(product.intensity)) {
          return false;
        }
      }

      // Features filter
      if (activeFilters.features.length > 0) {
        const hasAllFeatures = activeFilters.features.every(feature => 
          product.features.includes(feature)
        );
        if (!hasAllFeatures) {
          return false;
        }
      }

      return true;
    });
  }, [allProducts, activeFilters]);

  const handleOpenComparator = () => {
    setShowComparator(true);
    console.log('Product comparator opened');
  };

  // New interactive handlers
  const handleView360 = (product: Product) => {
    setSelectedProduct360(product);
    setShow360Preview(true);
    console.log(`360° preview opened for: ${product.name}`);
  };

  const handleViewProfile = (product: Product) => {
    setSelectedProductProfile(product);
    setShowFlavorProfile(true);
    console.log(`Flavor profile opened for: ${product.name}`);
  };

  return (
    <section id="produtos" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="title-products">
            Nossos <span className="text-primary">Sabores</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6" data-testid="description-products">
            Descubra a variedade de sabores Yala. Cada um criado para momentos especiais e energia jovem.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 justify-center">
            <Button 
              variant="outline" 
              className="gap-2 border-accent text-accent"
              onClick={handleOpenComparator}
              data-testid="button-open-comparator"
            >
              <ArrowLeftRight className="w-4 h-4" />
              Comparar Sabores
            </Button>
          </div>
        </div>

        {/* Product Filters */}
        <ProductFilter 
          activeFilters={activeFilters}
          onFilterChange={setActiveFilters}
        />

        {/* Products Grid */}
        <div className="mb-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg" data-testid="text-no-products">
                Nenhum produto encontrado com os filtros selecionados.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => setActiveFilters({ category: null, intensity: null, features: [] })}
                data-testid="button-clear-all-filters"
              >
                Limpar Filtros
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground" data-testid="text-results-count">
                  {filteredProducts.length} sabor{filteredProducts.length !== 1 ? 'es' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 product-grid">
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={index}
                    name={product.name}
                    description={product.description}
                    color={product.color}
                    gradient={product.gradient}
                    accentColor={product.accentColor}
                    isNew={product.isNew}
                    intensity={product.intensity}
                    sweetness={product.sweetness}
                    refreshment={product.refreshment}
                    category={product.category}
                    onView360={() => handleView360(product)}
                    onViewProfile={() => handleViewProfile(product)}
                    onOpenMixer={() => setShowMixingSimulator(true)}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Product Lineup Image */}
        <div className="relative rounded-lg overflow-hidden shadow-lg aspect-[21/9]">
          <img 
            src={productsImage}
            alt="Linha completa de produtos Yala"
            className="w-full h-full object-cover object-center"
            data-testid="img-product-lineup"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
          <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 text-white">
            <div className="bg-black/35 backdrop-blur-sm rounded-lg px-3 py-2 sm:px-4 sm:py-3">
              <h3 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2" data-testid="text-lineup-title">
                Família Yala Completa
              </h3>
              <p className="text-white/90 text-sm sm:text-base" data-testid="text-lineup-description">
                Cinco sabores únicos para cada momento do seu dia
              </p>
            </div>
          </div>
        </div>

        {/* Product Comparator Modal */}
        <ProductComparator 
          products={allProducts}
          isOpen={showComparator}
          onClose={() => setShowComparator(false)}
        />

        {/* 360° Preview Modal */}
        {selectedProduct360 && (
          <Product360Preview
            productName={selectedProduct360.name}
            gradient={selectedProduct360.gradient}
            accentColor={selectedProduct360.accentColor}
            color={selectedProduct360.color}
            isOpen={show360Preview}
            onClose={() => {
              setShow360Preview(false);
              setSelectedProduct360(null);
            }}
          />
        )}

        {/* Flavor Profile Radar Modal */}
        {selectedProductProfile && (
          <FlavorProfileRadar
            flavor={{
              name: selectedProductProfile.name,
              color: selectedProductProfile.color,
              gradient: selectedProductProfile.gradient,
              accentColor: selectedProductProfile.accentColor,
              intensity: selectedProductProfile.intensity,
              sweetness: selectedProductProfile.sweetness,
              refreshment: selectedProductProfile.refreshment,
              category: selectedProductProfile.category
            }}
            isOpen={showFlavorProfile}
            onClose={() => {
              setShowFlavorProfile(false);
              setSelectedProductProfile(null);
            }}
          />
        )}

        {/* Mixing Simulator Modal */}
        <MixingSimulator
          flavors={allProducts.map(product => ({
            name: product.name,
            color: product.color,
            gradient: product.gradient,
            accentColor: product.accentColor,
            intensity: product.intensity,
            sweetness: product.sweetness,
            refreshment: product.refreshment,
            category: product.category
          }))}
          isOpen={showMixingSimulator}
          onClose={() => setShowMixingSimulator(false)}
        />
      </div>
    </section>
  );
}