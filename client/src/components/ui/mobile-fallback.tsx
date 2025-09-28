import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smartphone, AlertTriangle, ExternalLink } from 'lucide-react';

interface MobileFallbackProps {
  title: string;
  description: string;
  onRetry?: () => void;
  showBrowserHelp?: boolean;
}

export default function MobileFallback({ 
  title, 
  description, 
  onRetry, 
  showBrowserHelp = false 
}: MobileFallbackProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Smartphone className="w-5 h-5" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Esta funcionalidade requer um dispositivo móvel com suporte a tecnologias avançadas.
          </AlertDescription>
        </Alert>

        {showBrowserHelp && (
          <div className="space-y-3">
            <h4 className="font-medium">Para melhor experiência:</h4>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Use Chrome no Android para melhor suporte AR</li>
              <li>• Permita acesso à câmera quando solicitado</li>
              <li>• Certifique-se de estar numa boa iluminação</li>
              <li>• Use uma superfície plana para melhor rastreamento</li>
            </ul>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2">
          {onRetry && (
            <Button onClick={onRetry} variant="outline" className="flex-1">
              Tentar Novamente
            </Button>
          )}
          <Button 
            variant="default"
            className="flex-1"
            onClick={() => window.location.href = '#produtos'}
          >
            Ver Produtos
          </Button>
        </div>

        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground text-center">
            Visite-nos numa loja física para experimentar nossos produtos!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}