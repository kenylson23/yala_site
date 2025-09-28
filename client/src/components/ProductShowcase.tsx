import { useState, useMemo, useEffect, useRef, memo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import ProductCard from './ProductCard';
import ProductFilter, { type ActiveFilters } from './ProductFilter';
import ProductComparator from './ProductComparator';
import Product360Preview from './Product360Preview';
import FlavorProfileRadar from './FlavorProfileRadar';
import MixingSimulator from './MixingSimulator';
import { ArrowLeftRight, Play, Pause } from 'lucide-react';
import { OptimizedImage } from '@/components/ui/optimized-image';
import productsImage from '@assets/yala_familia_completa_banner.jpg';
import TestimonialsCarousel from './TestimonialsCarousel';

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

const ProductShowcase = memo(function ProductShowcase() {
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

  // Hero Narrative Rotation state
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const manualTimeoutRef = useRef<number | null>(null);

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
      name: "Lima-Limão",
      description: "Combinação perfeita de lima e limão em harmonia cítrica. Refrescância intensa e sabor equilibrado.",
      color: "#059669",
      gradient: "linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)",
      accentColor: "#047857",
      isNew: true,
      category: "Cítricos",
      intensity: 4,
      sweetness: 2,
      refreshment: 5,
      features: ["Refrescante", "Natural", "Cítrico"]
    },
    {
      name: "Piña-Colada",
      description: "Sabor tropical exótico de coco e abacaxi. Uma experiência paradisíaca em cada gole.",
      color: "#92400E",
      gradient: "linear-gradient(135deg, #92400E 0%, #B45309 50%, #D97706 100%)",
      accentColor: "#78350F",
      isNew: false,
      category: "Tropicais",
      intensity: 2,
      sweetness: 4,
      refreshment: 4,
      features: ["Natural", "Doce", "Tropical"]
    }
  ];

  // Hero rotation effect with proper cleanup
  useEffect(() => {
    if (!isAutoRotating) return;

    let intervalId: number;
    let timeoutId: number;

    const startRotation = () => {
      intervalId = window.setInterval(() => {
        setIsTransitioning(true);
        timeoutId = window.setTimeout(() => {
          setCurrentHeroIndex((prev) => (prev + 1) % allProducts.length);
          setIsTransitioning(false);
        }, 300); // Half of transition duration
      }, 4000); // Change every 4 seconds
    };

    startRotation();

    return () => {
      if (intervalId) window.clearInterval(intervalId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [isAutoRotating, allProducts.length]);

  // Get current hero product
  const currentHeroProduct = allProducts[currentHeroIndex];

  // Toggle auto rotation
  const toggleAutoRotation = () => {
    setIsAutoRotating(!isAutoRotating);
  };

  // Manual hero navigation with cleanup
  const goToHeroFlavor = (index: number) => {
    if (index === currentHeroIndex) return;
    
    // Clear any existing manual timeout
    if (manualTimeoutRef.current) {
      clearTimeout(manualTimeoutRef.current);
    }

    setIsTransitioning(true);
    manualTimeoutRef.current = window.setTimeout(() => {
      setCurrentHeroIndex(index);
      setIsTransitioning(false);
      manualTimeoutRef.current = null;
    }, 300);
  };

  // Cleanup effect for manual timeouts
  useEffect(() => {
    return () => {
      if (manualTimeoutRef.current) {
        window.clearTimeout(manualTimeoutRef.current);
      }
    };
  }, []);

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
    <section id="produtos" className="relative overflow-hidden">
      {/* Hero Narrative Section */}
      <div 
        className="relative min-h-[50vh] sm:min-h-[60vh] lg:min-h-[70vh] flex items-center justify-center transition-all duration-700 ease-in-out px-3 sm:px-0"
        style={{
          background: `linear-gradient(135deg, ${currentHeroProduct.color}15 0%, ${currentHeroProduct.color}08 50%, transparent 100%), linear-gradient(135deg, ${currentHeroProduct.color}20 0%, transparent 100%)`,
        }}
        data-testid="hero-narrative"
      >
        {/* Background gradient overlay */}
        <div 
          className="absolute inset-0 opacity-20 transition-opacity duration-700"
          style={{
            background: currentHeroProduct.gradient,
          }}
        />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full opacity-10 animate-pulse transition-all duration-700 ${
                isTransitioning ? 'scale-0' : 'scale-100'
              }`}
              style={{
                backgroundColor: currentHeroProduct.color,
                width: `${Math.random() * 100 + 50}px`,
                height: `${Math.random() * 100 + 50}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-2 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className={`transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-3 sm:mb-4 leading-tight" data-testid="hero-title">
              <span className="text-foreground">Yala</span>{' '}
              <span 
                className="transition-colors duration-700"
                style={{ color: currentHeroProduct.color }}
              >
                {currentHeroProduct.name}
              </span>
            </h1>
            
            <p className="text-sm sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              {currentHeroProduct.description}
            </p>

            {/* Flavor characteristics */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8 px-2">
              {currentHeroProduct.features.map((feature, index) => (
                <div
                  key={index}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-500 backdrop-blur-sm"
                  style={{
                    backgroundColor: `${currentHeroProduct.color}20`,
                    color: currentHeroProduct.color,
                    border: `1px solid ${currentHeroProduct.color}30`,
                  }}
                  data-testid={`hero-feature-${index}`}
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-2 sm:gap-4">
          {/* Flavor dots */}
          <div className="flex gap-1 sm:gap-2">
            {allProducts.map((product, index) => (
              <button
                key={index}
                onClick={() => goToHeroFlavor(index)}
                className={`p-2 sm:p-1 rounded-full transition-all duration-300 ${
                  index === currentHeroIndex 
                    ? 'scale-110' 
                    : 'scale-100 opacity-70 hover:opacity-90'
                }`}
                data-testid={`hero-nav-${index}`}
                aria-label={`Ir para sabor ${product.name}`}
                aria-current={index === currentHeroIndex ? 'true' : 'false'}
              >
                <div 
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    index === currentHeroIndex 
                      ? 'ring-1 sm:ring-2 ring-white ring-offset-1 sm:ring-offset-2' 
                      : ''
                  }`}
                  style={{
                    backgroundColor: product.color,
                  }}
                />
              </button>
            ))}
          </div>

          {/* Play/Pause button */}
          <div className="flex">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleAutoRotation}
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white sm:hidden"
              data-testid="hero-auto-rotation-toggle"
            >
              {isAutoRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleAutoRotation}
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hidden sm:flex"
              data-testid="hero-auto-rotation-toggle-desktop"
            >
              {isAutoRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="py-12 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-3 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4" data-testid="title-products">
              Nossos <span className="text-primary">Sabores</span>
            </h2>
            <p className="text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-4 sm:mb-6 px-4" data-testid="description-products">
              Descubra a variedade de sabores Yala. Cada um criado para momentos especiais e energia jovem.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3 justify-center px-4">
              <Button 
                variant="outline" 
                size="sm"
                className="gap-1.5 sm:gap-2 border-accent text-accent text-xs sm:text-sm"
                onClick={handleOpenComparator}
                data-testid="button-open-comparator"
              >
                <ArrowLeftRight className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Comparar Sabores</span>
                <span className="sm:hidden">Comparar</span>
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
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 product-grid">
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

        {/* Testimonials Section */}
        <TestimonialsCarousel className="mb-12" />

        {/* Product Lineup Image */}
        <div className="relative rounded-lg overflow-hidden shadow-lg aspect-[16/9] sm:aspect-[21/9]">
          <img 
            src={productsImage}
            alt="Linha completa de produtos Yala"
            className="w-full h-full object-cover object-center"
            data-testid="img-product-lineup"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
          <div className="absolute bottom-2 left-2 sm:bottom-6 sm:left-6 text-white">
            <div className="bg-black/35 backdrop-blur-sm rounded-lg px-2 py-1.5 sm:px-4 sm:py-3">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2" data-testid="text-lineup-title">
                Família Yala Completa
              </h3>
              <p className="text-white/90 text-xs sm:text-sm md:text-base" data-testid="text-lineup-description">
                Quatro sabores únicos para cada momento do seu dia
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
      </div>
    </section>
  );
});

export default ProductShowcase;