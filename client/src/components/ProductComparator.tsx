import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Plus, ArrowLeftRight } from 'lucide-react';

interface Product {
  name: string;
  description: string;
  color: string;
  features: string[];
  intensity: number;
  sweetness: number;
  refreshment: number;
}

interface ProductComparatorProps {
  products: Product[];
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductComparator({ products, isOpen, onClose }: ProductComparatorProps) {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);

  const addProduct = (product: Product) => {
    if (selectedProducts.length < 2 && !selectedProducts.find(p => p.name === product.name)) {
      setSelectedProducts([...selectedProducts, product]);
      console.log(`Product added to comparison: ${product.name}`);
    }
  };

  const removeProduct = (productName: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.name !== productName));
    console.log(`Product removed from comparison: ${productName}`);
  };

  const clearComparison = () => {
    setSelectedProducts([]);
    console.log('Comparison cleared');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <ArrowLeftRight className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground" data-testid="title-comparator">
              Comparar Sabores
            </h2>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            data-testid="button-close-comparator"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Product Selection */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4" data-testid="title-select-products">
              Selecione até 2 sabores para comparar
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {products.map((product, index) => (
                <Button
                  key={index}
                  variant={selectedProducts.find(p => p.name === product.name) ? "default" : "outline"}
                  className="h-auto p-3 flex flex-col gap-2"
                  onClick={() => addProduct(product)}
                  disabled={selectedProducts.length >= 2 && !selectedProducts.find(p => p.name === product.name)}
                  data-testid={`button-select-${product.name.toLowerCase()}`}
                >
                  <div 
                    className="w-8 h-8 rounded-full border-2 border-white"
                    style={{ backgroundColor: product.color }}
                  ></div>
                  <span className="text-xs font-medium">{product.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Comparison */}
          {selectedProducts.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold" data-testid="title-comparison">
                  Comparação
                </h3>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearComparison}
                  data-testid="button-clear-comparison"
                >
                  Limpar
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedProducts.map((product, index) => (
                  <Card key={index} className="relative">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 z-10"
                      onClick={() => removeProduct(product.name)}
                      data-testid={`button-remove-${product.name.toLowerCase()}`}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                    
                    <CardContent className="p-6">
                      {/* Product Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <div 
                          className="w-12 h-12 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white font-bold"
                          style={{ backgroundColor: product.color }}
                        >
                          Y
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-foreground" data-testid={`text-product-name-${product.name.toLowerCase()}`}>
                            Yala {product.name}
                          </h4>
                          <p className="text-sm text-muted-foreground" data-testid={`text-product-desc-${product.name.toLowerCase()}`}>
                            {product.description}
                          </p>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="space-y-3 mb-4">
                        <h5 className="font-semibold text-sm text-foreground">Características:</h5>
                        <div className="flex flex-wrap gap-2">
                          {product.features.map((feature, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Ratings */}
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Intensidade</span>
                            <span>{product.intensity}/5</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div 
                              className="h-2 rounded-full bg-primary transition-all"
                              style={{ width: `${(product.intensity / 5) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Doçura</span>
                            <span>{product.sweetness}/5</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div 
                              className="h-2 rounded-full bg-primary transition-all"
                              style={{ width: `${(product.sweetness / 5) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Refrescância</span>
                            <span>{product.refreshment}/5</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div 
                              className="h-2 rounded-full bg-primary transition-all"
                              style={{ width: `${(product.refreshment / 5) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Add placeholder if only one product selected */}
                {selectedProducts.length === 1 && (
                  <Card className="border-dashed border-2 border-muted">
                    <CardContent className="p-6 flex flex-col items-center justify-center h-full min-h-[300px] text-center">
                      <Plus className="w-12 h-12 text-muted-foreground mb-3" />
                      <p className="text-muted-foreground">
                        Selecione outro sabor para comparar
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}

          {selectedProducts.length === 0 && (
            <div className="text-center py-12">
              <ArrowLeftRight className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                Selecione os sabores acima para começar a comparação
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}