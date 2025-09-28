import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Camera, Download, Share2, AlertTriangle } from 'lucide-react';
import type { ArFilter } from '@shared/schema';
import { getStaticArFilters } from '@/lib/staticData';

export default function ARFilters() {
  const [selectedFilterId, setSelectedFilterId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [filters, setFilters] = useState<ArFilter[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load static AR filters data
  useEffect(() => {
    const loadFilters = async () => {
      setIsLoading(true);
      try {
        const filtersData = await getStaticArFilters();
        setFilters(filtersData);
      } catch (error) {
        console.error('Failed to load AR filters:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadFilters();
  }, []);

  const selectedFilter = filters?.find(f => f.id === selectedFilterId) || null;

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' }, // Front camera for selfies
        audio: false
      });
      setCameraStream(stream);
    } catch (error) {
      console.error('Failed to access camera:', error);
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
  };

  const toggleRecording = () => {
    if (!cameraStream) {
      startCamera();
      return;
    }
    
    setIsRecording(!isRecording);
    // In a real implementation, you would integrate with a filter SDK
    // like DeepAR, 8th Wall, or custom WebGL shaders
  };

  const shareContent = () => {
    // Placeholder for sharing functionality
    if (navigator.share) {
      navigator.share({
        title: 'Filtro AR',
        text: 'Confira este filtro incrível!',
        url: window.location.href
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin mr-2" />
        <span>Carregando filtros AR...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Filtros Disponíveis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filters?.map((filter) => (
            <Card 
              key={filter.id}
              className={`cursor-pointer transition-all hover-elevate ${
                selectedFilterId === filter.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedFilterId(filter.id)}
              data-testid={`filter-card-${filter.id}`}
            >
              <CardContent className="p-4">
                {filter.thumbnailUrl && (
                  <img 
                    src={filter.thumbnailUrl} 
                    alt={filter.name}
                    className="w-full h-32 object-cover rounded-md mb-3"
                  />
                )}
                <h4 className="font-medium text-sm mb-2" data-testid={`filter-name-${filter.id}`}>
                  {filter.name}
                </h4>
                {filter.description && (
                  <p className="text-xs text-muted-foreground mb-2">
                    {filter.description}
                  </p>
                )}
                <div className="flex flex-wrap gap-1 mb-2">
                  {filter.platform.map((platform) => (
                    <Badge key={platform} variant="outline" className="text-xs">
                      {platform}
                    </Badge>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <Badge variant="secondary" className="text-xs">
                    {filter.effectType}
                  </Badge>
                  {selectedFilterId === filter.id && (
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

      {/* Camera Preview */}
      <div className="flex flex-col items-center space-y-4">
        <div className="w-full max-w-md bg-black rounded-lg overflow-hidden">
          {cameraStream ? (
            <video
              ref={(video) => {
                if (video && cameraStream) {
                  video.srcObject = cameraStream;
                  video.play();
                }
              }}
              className="w-full h-64 object-cover"
              playsInline
              muted
              data-testid="camera-preview"
            />
          ) : (
            <div className="w-full h-64 flex items-center justify-center text-white">
              <Camera className="w-12 h-12 opacity-50" />
            </div>
          )}
        </div>

        {/* Filter Controls */}
        <div className="flex gap-2">
          <Button
            onClick={toggleRecording}
            disabled={!selectedFilter}
            size="lg"
            variant={cameraStream ? "default" : "outline"}
            data-testid="button-toggle-camera"
          >
            <Camera className="w-5 h-5 mr-2" />
            {cameraStream ? (isRecording ? 'Parar' : 'Gravar') : 'Iniciar Câmera'}
          </Button>

          {cameraStream && (
            <>
              <Button
                onClick={shareContent}
                variant="outline"
                size="lg"
                data-testid="button-share"
              >
                <Share2 className="w-5 h-5 mr-2" />
                Compartilhar
              </Button>
              
              <Button
                onClick={stopCamera}
                variant="outline"
                size="lg"
                data-testid="button-stop-camera"
              >
                Parar Câmera
              </Button>
            </>
          )}
        </div>

        {!selectedFilter && (
          <p className="text-sm text-muted-foreground text-center">
            Selecione um filtro para começar
          </p>
        )}
      </div>

      {/* Filter Implementation Notes */}
      {selectedFilter && (
        <div className="space-y-4">
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Implementação de Filtros AR:</strong><br/>
              Para produção, integre com bibliotecas especializadas:
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><strong>DeepAR:</strong> Filtros faciais avançados com rastreamento 3D</li>
                <li><strong>8th Wall:</strong> Filtros para Instagram/Facebook/Snapchat</li>
                <li><strong>MediaPipe:</strong> Detecção facial/corporal em tempo real</li>
                <li><strong>TensorFlow.js:</strong> Filtros personalizados com ML</li>
              </ul>
            </AlertDescription>
          </Alert>
          
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-medium mb-2">Filtro Selecionado: {selectedFilter.name}</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Tipo:</span> {selectedFilter.effectType}
              </div>
              <div>
                <span className="font-medium">Plataformas:</span> {selectedFilter.platform.join(', ')}
              </div>
              <div>
                <span className="font-medium">Asset URL:</span> 
                <a href={selectedFilter.assetUrl} className="text-blue-600 ml-1 break-all">
                  {selectedFilter.assetUrl}
                </a>
              </div>
              <div>
                <span className="font-medium">Marca:</span> {selectedFilter.brandName}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="bg-muted p-4 rounded-lg">
        <h4 className="font-medium mb-2">Como usar:</h4>
        <ol className="text-sm space-y-1 list-decimal list-inside text-muted-foreground">
          <li>Selecione um filtro da lista acima</li>
          <li>Toque em "Iniciar Câmera" para ativar a câmera frontal</li>
          <li>Permita o acesso à câmera quando solicitado</li>
          <li>O filtro será aplicado em tempo real</li>
          <li>Use "Gravar" para capturar vídeos ou fotos</li>
          <li>Compartilhe nas suas redes sociais favoritas</li>
        </ol>
      </div>
    </div>
  );
}