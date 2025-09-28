import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  MapPin, Phone, Mail, Facebook, Instagram, Twitter, 
  Camera, Box, Scan, Sparkles, Home, Package, 
  HelpCircle, FileText, Shield, Leaf
} from 'lucide-react';
import { Link } from 'wouter';

export default function Footer() {
  const handleSocialClick = (platform: string) => {
    console.log(`${platform} social link clicked`);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted');
  };

  return (
    <footer id="contato" className="bg-foreground text-white">
      {/* Main Footer Content - 4 Columns */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: Navegação & Marca */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4" data-testid="footer-brand">
                YALA
              </h2>
              <p className="text-gray-300 text-sm mb-6">
                O sabor que manda na banda! Refrigerante 100% angolano com sabores únicos.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-white" data-testid="title-navigation">
                Navegação
              </h3>
              <ul className="space-y-2">
                <li>
                  <a href="#home" className="text-gray-300 hover:text-primary transition-colors text-sm" data-testid="footer-link-home">
                    <Home className="w-4 h-4 inline mr-2" />
                    Início
                  </a>
                </li>
                <li>
                  <a href="#produtos" className="text-gray-300 hover:text-primary transition-colors text-sm" data-testid="footer-link-products">
                    <Package className="w-4 h-4 inline mr-2" />
                    Produtos
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="text-gray-300 hover:text-primary transition-colors text-sm" data-testid="footer-link-about">
                    História da Marca
                  </a>
                </li>
                <li>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary hover:bg-primary hover:text-white text-sm px-3 py-1 h-auto"
                    data-testid="footer-button-find-store"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Onde Encontrar
                  </Button>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2: Experiências AR */}
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4 text-white flex items-center gap-2" data-testid="title-ar-experiences">
                <Camera className="w-5 h-5 text-primary" />
                Experiências AR
              </h3>
              <p className="text-gray-300 text-sm mb-4">
                Experimente nossos produtos em realidade aumentada
              </p>
              <ul className="space-y-3">
                <li>
                  <Link href="/ar">
                    <Button
                      variant="ghost"
                      className="text-gray-300 hover:text-primary hover:bg-primary/10 text-sm justify-start px-0"
                      data-testid="footer-link-ar-scanner"
                    >
                      <Scan className="w-4 h-4 mr-2" />
                      Scanner QR
                    </Button>
                  </Link>
                </li>
                <li>
                  <Link href="/ar">
                    <Button
                      variant="ghost"
                      className="text-gray-300 hover:text-primary hover:bg-primary/10 text-sm justify-start px-0"
                      data-testid="footer-link-ar-table"
                    >
                      <Box className="w-4 h-4 mr-2" />
                      Ver na Mesa
                    </Button>
                  </Link>
                </li>
                <li>
                  <Link href="/ar">
                    <Button
                      variant="ghost"
                      className="text-gray-300 hover:text-primary hover:bg-primary/10 text-sm justify-start px-0"
                      data-testid="footer-link-ar-filters"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Filtros AR
                    </Button>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Social & Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4 text-white" data-testid="title-social">
                Redes Sociais
              </h3>
              <div className="flex gap-3 mb-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-600 text-gray-300 hover:border-primary hover:text-primary"
                  onClick={() => handleSocialClick('Facebook')}
                  data-testid="button-social-facebook"
                >
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-600 text-gray-300 hover:border-primary hover:text-primary"
                  onClick={() => handleSocialClick('Instagram')}
                  data-testid="button-social-instagram"
                >
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-600 text-gray-300 hover:border-primary hover:text-primary"
                  onClick={() => handleSocialClick('Twitter')}
                  data-testid="button-social-twitter"
                >
                  <Twitter className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-2">
                <p className="text-primary font-semibold text-sm">#OSaborQueMandaNaBanda</p>
                <p className="text-primary font-semibold text-sm">#YalaAngola</p>
              </div>
            </div>

            {/* Newsletter Placeholder */}
            <div>
              <h3 className="font-semibold mb-2 text-white" data-testid="title-newsletter">
                Newsletter
              </h3>
              <p className="text-gray-300 text-sm mb-3">
                Novos sabores e eventos exclusivos
              </p>
              <div className="space-y-2">
                <input
                  type="email"
                  placeholder="Seu email"
                  className="w-full px-3 py-2 bg-white/10 border border-gray-600 rounded text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  data-testid="input-newsletter"
                />
                <Button
                  size="sm"
                  className="w-full bg-primary hover:bg-primary/90 text-white"
                  data-testid="button-newsletter"
                >
                  Assinar
                </Button>
              </div>
            </div>
          </div>

          {/* Column 4: Suporte & Legal */}
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4 text-white" data-testid="title-support">
                Suporte & Contato
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-gray-300 text-sm">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  contato@yala.ao
                </div>
                <div className="flex items-center gap-2 text-gray-300 text-sm">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  +244 xxx xxx xxx
                </div>
                <div className="flex items-center gap-2 text-gray-300 text-sm">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  Luanda, Angola
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-white" data-testid="title-legal">
                Legal & Informações
              </h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary transition-colors text-sm flex items-center gap-2" data-testid="footer-link-faq">
                    <HelpCircle className="w-4 h-4" />
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary transition-colors text-sm flex items-center gap-2" data-testid="footer-link-privacy">
                    <Shield className="w-4 h-4" />
                    Política de Privacidade
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary transition-colors text-sm flex items-center gap-2" data-testid="footer-link-terms">
                    <FileText className="w-4 h-4" />
                    Termos de Uso
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary transition-colors text-sm flex items-center gap-2" data-testid="footer-link-sustainability">
                    <Leaf className="w-4 h-4" />
                    Sustentabilidade
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Form - Now in a separate section */}
        <div className="mt-16 pt-8 border-t border-gray-600">
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-gray-600">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2 text-center" data-testid="title-contact-form">
                  Entre em Contato
                </h3>
                <p className="text-gray-300 mb-6 text-center text-sm">
                  Tem dúvidas sobre nossos produtos? Envie uma mensagem!
                </p>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Seu Nome"
                      className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      data-testid="input-name"
                    />
                    <input
                      type="email"
                      placeholder="Seu Email"
                      className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      data-testid="input-email"
                    />
                  </div>
                  <textarea
                    placeholder="Sua Mensagem"
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                    data-testid="input-message"
                  ></textarea>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                    data-testid="button-submit-contact"
                  >
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm" data-testid="text-copyright">
              © 2025 Yala - Noble Group. Todos os direitos reservados.
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-sm items-center">
              <div className="flex gap-6">
                <a href="#" className="text-gray-400 hover:text-accent transition-colors" data-testid="link-privacy">
                  Política de Privacidade
                </a>
                <a href="#" className="text-gray-400 hover:text-accent transition-colors" data-testid="link-terms">
                  Termos de Uso
                </a>
              </div>
              <div className="text-gray-400 text-sm">
                Desenvolvido por{' '}
                <a 
                  href="https://www.instagram.com/kenylson_lourenco/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors font-medium"
                  data-testid="link-developer-credit"
                >
                  Kenylson Lourenço
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}