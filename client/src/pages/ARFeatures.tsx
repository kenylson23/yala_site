import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, Box, Scan, Sparkles, ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import ARTablePlacement from '@/components/ar/ARTablePlacement';
import ARFilters from '@/components/ar/ARFilters';
import LabelScanner from '@/components/ar/LabelScanner';

export default function ARFeatures() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back to Home Button */}
      <div className="mb-6">
        <Link href="/">
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            data-testid="button-back-home"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar à página inicial
          </Button>
        </Link>
      </div>

      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Realidade Aumentada
        </h1>
        <p className="text-lg text-muted-foreground">
          Experimente nossos produtos de forma interativa com tecnologia AR
        </p>
      </div>

      <Tabs defaultValue="placement" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="placement" data-testid="tab-placement">
            <Box className="w-4 h-4 mr-2" />
            Ver na Mesa
          </TabsTrigger>
          <TabsTrigger value="filters" data-testid="tab-filters">
            <Sparkles className="w-4 h-4 mr-2" />
            Filtros AR
          </TabsTrigger>
          <TabsTrigger value="scanner" data-testid="tab-scanner">
            <Scan className="w-4 h-4 mr-2" />
            Scanner
          </TabsTrigger>
        </TabsList>

        <TabsContent value="placement">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Box className="w-5 h-5" />
                Ver na Sua Mesa
              </CardTitle>
              <CardDescription>
                Visualize produtos em 3D na sua mesa usando a câmera do celular
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ARTablePlacement />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="filters">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Filtros da Marca
              </CardTitle>
              <CardDescription>
                Aplique filtros exclusivos da nossa marca nas suas fotos e vídeos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ARFilters />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scanner">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scan className="w-5 h-5" />
                Scanner de Rótulos
              </CardTitle>
              <CardDescription>
                Escaneie códigos QR ou códigos de barras para informações detalhadas do produto
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LabelScanner />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}