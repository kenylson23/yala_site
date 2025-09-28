import { useState, useCallback, useRef, useEffect } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Loader2, Scan, Package, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import MobileFallback from '@/components/ui/mobile-fallback';
import type { LabelScan, ArProduct } from '@shared/schema';
import { getStaticLabelScan, getStaticArProduct } from '@/lib/staticData';

interface ScanResult {
  text: string;
}

export default function LabelScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [lastScanResult, setLastScanResult] = useState<string | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [cameraSupported, setCameraSupported] = useState<boolean | null>(null);
  const [scanData, setScanData] = useState<LabelScan | null>(null);
  const [productData, setProductData] = useState<ArProduct | null>(null);
  const [isScanLoading, setIsScanLoading] = useState(false);
  const [isCreatingRecord, setIsCreatingRecord] = useState(false);

  // Load scan data when lastScanResult changes
  useEffect(() => {
    const loadScanData = async () => {
      if (!lastScanResult) {
        setScanData(null);
        setProductData(null);
        return;
      }

      setIsScanLoading(true);
      try {
        const scan = await getStaticLabelScan(lastScanResult);
        setScanData(scan);

        // Load associated product if available
        if (scan?.productId) {
          const product = await getStaticArProduct(scan.productId);
          setProductData(product);
        } else {
          setProductData(null);
        }
      } catch (error) {
        console.error('Failed to load scan data:', error);
        setScanData(null);
        setProductData(null);
      } finally {
        setIsScanLoading(false);
      }
    };

    loadScanData();
  }, [lastScanResult]);

  // Static simulation of creating scan record
  const createScanRecord = async (scanCode: string) => {
    setIsCreatingRecord(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      console.log('Scan record created (static mode):', { qrCode: scanCode, productName: 'Produto Escaneado' });
    } catch (error) {
      console.error('Failed to create scan record:', error);
    } finally {
      setIsCreatingRecord(false);
    }
  };

  const throttleRef = useRef<number | null>(null);

  const handleScan = useCallback((result: any) => {
    if (throttleRef.current) return; // Throttle to prevent excessive scans
    
    throttleRef.current = window.setTimeout(() => {
      throttleRef.current = null;
    }, 500);
    
    if (result && Array.isArray(result) && result.length > 0) {
      const scannedCode = result[0].text || result[0].rawValue;
      setLastScanResult(scannedCode);
      setIsScanning(false);
      setScanError(null);
      
      // Create a scan record (static mode)
      createScanRecord(scannedCode);
    }
  }, [createScanRecord]);

  const handleError = useCallback((error: unknown) => {
    console.error('Scanner error:', error);
    
    // Check if it's a camera permission error
    if (error instanceof Error) {
      if (error.name === 'NotAllowedError') {
        setScanError('Permissão de câmera negada. Por favor, permita o acesso à câmera e tente novamente.');
      } else if (error.name === 'NotFoundError') {
        setScanError('Câmera não encontrada. Verifique se seu dispositivo possui câmera.');
      } else if (error.name === 'NotSupportedError') {
        setScanError('Câmera não suportada neste navegador. Tente usar Chrome.');
      } else {
        setScanError('Erro ao acessar a câmera. Verifique as permissões e tente novamente.');
      }
    } else {
      setScanError('Erro desconhecido ao acessar a câmera.');
    }
    
    setCameraSupported(false);
  }, []);

  const startScanning = useCallback(async () => {
    try {
      // Check camera support before starting
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setScanError('Câmera não suportada neste navegador.');
        setCameraSupported(false);
        return;
      }
      
      setIsScanning(true);
      setScanError(null);
      setLastScanResult(null);
      setCameraSupported(true);
    } catch (error) {
      handleError(error);
    }
  }, [handleError]);

  const stopScanning = useCallback(() => {
    setIsScanning(false);
    if (throttleRef.current) {
      window.clearTimeout(throttleRef.current);
      throttleRef.current = null;
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (throttleRef.current) {
        window.clearTimeout(throttleRef.current);
      }
    };
  }, []);

  const resetScan = () => {
    setLastScanResult(null);
    setScanError(null);
  };

  return (
    <div className="space-y-6">
      {/* Scanner Controls */}
      <div className="flex flex-col items-center space-y-4">
        {!isScanning ? (
          <Button
            onClick={startScanning}
            size="lg"
            className="w-full max-w-md"
            data-testid="button-start-scanner"
          >
            <Scan className="w-5 h-5 mr-2" />
            Iniciar Scanner
          </Button>
        ) : (
          <Button
            onClick={stopScanning}
            variant="outline"
            size="lg"
            className="w-full max-w-md"
            data-testid="button-stop-scanner"
          >
            Parar Scanner
          </Button>
        )}
      </div>

      {/* Scanner Interface */}
      {isScanning && (
        <div className="w-full max-w-md mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Aponte a câmera para o código</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Scanner
                  onScan={handleScan}
                  onError={handleError}
                  constraints={{
                    facingMode: 'environment' // Use back camera
                  }}
                  formats={['qr_code', 'code_128', 'ean_13', 'ean_8']}
                  data-testid="qr-scanner"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Error Display */}
      {scanError && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{scanError}</AlertDescription>
        </Alert>
      )}

      {/* Scan Results */}
      {lastScanResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              Código Escaneado
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Raw scan result */}
            <div>
              <h4 className="font-medium mb-2">Código:</h4>
              <Badge variant="outline" className="font-mono">
                {lastScanResult}
              </Badge>
            </div>

            <Separator />

            {/* Loading scan details */}
            {isScanLoading && (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                <span className="text-sm">Buscando informações do produto...</span>
              </div>
            )}

            {/* Product Information */}
            {scanData && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    Informações do Produto
                  </h4>
                  
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm font-medium">Nome:</span>
                      <p className="text-sm text-muted-foreground" data-testid="product-name">
                        {scanData.productName}
                      </p>
                    </div>

                    {scanData.description && (
                      <div>
                        <span className="text-sm font-medium">Descrição:</span>
                        <p className="text-sm text-muted-foreground">
                          {scanData.description}
                        </p>
                      </div>
                    )}

                    {scanData.additionalInfo && (
                      <div>
                        <span className="text-sm font-medium">Informações Extras:</span>
                        <div className="text-sm text-muted-foreground bg-muted p-2 rounded">
                          <pre className="whitespace-pre-wrap">
                            {typeof scanData.additionalInfo === 'object' && scanData.additionalInfo !== null
                              ? JSON.stringify(scanData.additionalInfo, null, 2)
                              : String(scanData.additionalInfo || 'Nenhuma informação adicional')
                            }
                          </pre>
                        </div>
                      </div>
                    )}

                    {scanData.imageUrl && (
                      <div>
                        <span className="text-sm font-medium">Imagem:</span>
                        <img 
                          src={scanData.imageUrl} 
                          alt={scanData.productName}
                          className="w-full max-w-xs h-auto rounded-md mt-2"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Associated AR Product */}
                {productData && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <Info className="w-4 h-4" />
                        Visualizar em AR
                      </h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Este produto está disponível para visualização em AR!
                      </p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          // Navigate to AR placement with this product
                          window.location.hash = `#placement?product=${productData.id}`;
                        }}
                        data-testid="button-view-ar"
                      >
                        Ver na Mesa (AR)
                      </Button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* No product found */}
            {!isScanLoading && !scanData && lastScanResult && (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <strong>Código Reconhecido:</strong> {lastScanResult}<br/>
                  Nenhuma informação adicional foi encontrada no banco de dados. 
                  Este código foi registrado para análise futura.
                </AlertDescription>
              </Alert>
            )}

            {/* Reset button */}
            <div className="pt-4">
              <Button 
                onClick={resetScan} 
                variant="outline" 
                size="sm"
                data-testid="button-reset-scan"
              >
                Escanear Novamente
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Instructions */}
      <div className="bg-muted p-4 rounded-lg">
        <h4 className="font-medium mb-2">Como usar:</h4>
        <ol className="text-sm space-y-1 list-decimal list-inside text-muted-foreground">
          <li>Toque em "Iniciar Scanner" para ativar a câmera</li>
          <li>Permita o acesso à câmera quando solicitado</li>
          <li>Aponte a câmera para um código QR ou código de barras</li>
          <li>O código será lido automaticamente</li>
          <li>Visualize as informações do produto encontradas</li>
          <li>Se disponível, visualize o produto em AR</li>
        </ol>
      </div>
    </div>
  );
}