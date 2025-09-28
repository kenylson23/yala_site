import { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { XR, ARButton, Controllers, Hands } from '@react-three/xr';
import { OrbitControls, Text, Box } from '@react-three/drei';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Smartphone, AlertTriangle } from 'lucide-react';
import MobileFallback from '@/components/ui/mobile-fallback';
import type { ArProduct } from '@shared/schema';
import { getStaticArProducts } from '@/lib/staticData';

// Simple 3D product component
function Product3D({ product, position }: { product: ArProduct; position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Placeholder box - in production, load actual 3D model from product.modelUrl */}
      <Box args={[0.2 * (product.scale || 1), 0.2 * (product.scale || 1), 0.2 * (product.scale || 1)]}>
        <meshStandardMaterial color="#4F46E5" />
      </Box>
      <Text
        position={[0, 0.15 * (product.scale || 1), 0]}
        fontSize={0.05}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {product.name}
      </Text>
    </group>
  );
}

// AR Scene component
function ARScene({ selectedProduct }: { selectedProduct: ArProduct | null }) {
  const [placedProducts, setPlacedProducts] = useState<{ product: ArProduct; position: [number, number, number] }[]>([]);

  const handlePlacement = (event: any) => {
    if (selectedProduct) {
      const position: [number, number, number] = [
        event.point.x,
        event.point.y,
        event.point.z
      ];
      
      setPlacedProducts(prev => [...prev, { product: selectedProduct, position }]);
    }
  };

  return (
    <>
      {/* Basic lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      
      {/* Hit test plane - simplified for demo */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.5, 0]}
        onClick={handlePlacement}
        visible={false}
      >
        <planeGeometry args={[5, 5]} />
        <meshBasicMaterial color="#00ff00" transparent opacity={0.3} />
      </mesh>
      
      {/* Reticle indicator */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.49, 0]}>
        <ringGeometry args={[0.05, 0.1, 16]} />
        <meshBasicMaterial color="#00ff00" transparent opacity={0.7} />
      </mesh>
      
      {/* Placed products */}
      {placedProducts.map((item, index) => (
        <Product3D key={index} product={item.product} position={item.position} />
      ))}
      
      {/* Controllers and hands */}
      <Controllers />
      <Hands />
    </>
  );
}

export default function ARTablePlacement() {
  const [isARSupported, setIsARSupported] = useState<boolean | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isARActive, setIsARActive] = useState(false);

  // Check WebXR AR support with better mobile detection
  useEffect(() => {
    const checkARSupport = async () => {
      try {
        // Check if WebXR is available
        if (!('xr' in navigator) || !navigator.xr) {
          setIsARSupported(false);
          return;
        }

        // Check if we're on a mobile device
        const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        if (!isMobile) {
          setIsARSupported(false);
          return;
        }

        // Check WebXR AR session support
        const supported = await navigator.xr.isSessionSupported('immersive-ar');
        setIsARSupported(supported);
      } catch (error) {
        console.error('Error checking AR support:', error);
        setIsARSupported(false);
      }
    };
    
    checkARSupport();
  }, []);

  const [products, setProducts] = useState<ArProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load static AR products data
  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      try {
        const productsData = await getStaticArProducts();
        setProducts(productsData);
      } catch (error) {
        console.error('Failed to load AR products:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadProducts();
  }, []);

  const selectedProduct = products?.find(p => p.id === selectedProductId) || null;

  const startARSession = async () => {
    if (!isARSupported) return;
    setIsARActive(true);
  };

  const stopARSession = () => {
    setIsARActive(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin mr-2" />
        <span>Carregando produtos AR...</span>
      </div>
    );
  }

  if (isARSupported === false) {
    return (
      <MobileFallback
        title="AR não disponível"
        description="Realidade Aumentada não é suportada neste dispositivo ou navegador."
        onRetry={() => window.location.reload()}
        showBrowserHelp={true}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Product Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Selecione um Produto</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products?.map((product) => (
            <Card 
              key={product.id}
              className={`cursor-pointer transition-all hover-elevate ${
                selectedProductId === product.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedProductId(product.id)}
              data-testid={`product-card-${product.id}`}
            >
              <CardContent className="p-4">
                {product.thumbnailUrl && (
                  <img 
                    src={product.thumbnailUrl} 
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-md mb-3"
                  />
                )}
                <h4 className="font-medium text-sm mb-2" data-testid={`product-name-${product.id}`}>
                  {product.name}
                </h4>
                {product.description && (
                  <p className="text-xs text-muted-foreground mb-2">
                    {product.description}
                  </p>
                )}
                <div className="flex justify-between items-center">
                  <Badge variant="secondary" className="text-xs">
                    {product.category || 'Produto'}
                  </Badge>
                  {selectedProductId === product.id && (
                    <Badge variant="default" className="text-xs">
                      Selecionado
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* AR Controls */}
      <div className="flex flex-col items-center space-y-4">
        {!isARActive ? (
          <Button
            onClick={startARSession}
            disabled={!selectedProduct || !isARSupported}
            size="lg"
            className="w-full max-w-md"
            data-testid="button-start-ar"
          >
            <Smartphone className="w-5 h-5 mr-2" />
            Ver na Mesa (AR)
          </Button>
        ) : (
          <Button
            onClick={stopARSession}
            variant="outline"
            size="lg"
            className="w-full max-w-md"
            data-testid="button-stop-ar"
          >
            Sair do AR
          </Button>
        )}
        
        {!selectedProduct && (
          <p className="text-sm text-muted-foreground text-center">
            Selecione um produto para visualizar em AR
          </p>
        )}
      </div>

      {/* AR Canvas - Real WebXR Implementation */}
      <div className="w-full h-96 bg-black rounded-lg overflow-hidden relative">
        <Canvas>
          <XR>
            <Suspense fallback={null}>
              <ARScene selectedProduct={selectedProduct} />
            </Suspense>
          </XR>
        </Canvas>
        {isARActive && (
          <div className="absolute top-4 left-4 right-4">
            <div className="bg-black bg-opacity-50 text-white p-2 rounded text-sm">
              {selectedProduct ? `Produto: ${selectedProduct.name}` : 'Selecione um produto para visualizar'}
            </div>
          </div>
        )}
        {!isARActive && (
          <div className="absolute inset-0 flex items-center justify-center">
            <ARButton 
              sessionInit={{ 
                requiredFeatures: ['hit-test', 'dom-overlay'],
                domOverlay: { root: document.body }
              }}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium"
              data-testid="webxr-ar-button"
            >
              Iniciar AR Real
            </ARButton>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="bg-muted p-4 rounded-lg">
        <h4 className="font-medium mb-2">Como usar:</h4>
        <ol className="text-sm space-y-1 list-decimal list-inside text-muted-foreground">
          <li>Selecione um produto da lista acima</li>
          <li>Toque em "Ver na Mesa (AR)" para iniciar a câmera</li>
          <li>Permita o acesso à câmera quando solicitado</li>
          <li>Aponte a câmera para uma superfície plana (mesa, chão)</li>
          <li>Toque no círculo verde para posicionar o produto</li>
        </ol>
      </div>
    </div>
  );
}