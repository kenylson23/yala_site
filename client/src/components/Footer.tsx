import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  MapPin, Phone, Mail, Facebook, Instagram, Twitter, 
  Camera, Box, Scan, Sparkles, Home, Package, 
  HelpCircle, FileText, Shield, Leaf
} from 'lucide-react';
import { Link } from 'wouter';
import yalaLogo from '@assets/yala-logo.jpg';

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
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          
          {/* Column 1: Navegação & Marca */}
          <div className="space-y-6">
            <div>
              <div className="mb-3 sm:mb-4" data-testid="footer-brand">
                <img 
                  src={yalaLogo} 
                  alt="YALA - O sabor que manda na banda" 
                  className="h-12 sm:h-16 w-auto object-contain"
                />
              </div>
              <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-6">
                O sabor que manda na banda! Refrigerante 100% angolano com sabores únicos.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3 sm:mb-4 text-white text-sm sm:text-base" data-testid="title-navigation">
                Navegação
              </h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li>
                  <a href="#home" className="text-gray-300 hover:text-primary transition-colors text-xs sm:text-sm flex items-center" data-testid="footer-link-home">
                    <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                    Início
                  </a>
                </li>
                <li>
                  <a href="#produtos" className="text-gray-300 hover:text-primary transition-colors text-xs sm:text-sm flex items-center" data-testid="footer-link-products">
                    <Package className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                    Produtos
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="text-gray-300 hover:text-primary transition-colors text-xs sm:text-sm" data-testid="footer-link-about">
                    História da Marca
                  </a>
                </li>
                <li className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary text-xs sm:text-sm"
                    data-testid="footer-button-find-store"
                  >
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5" />
                    <span className="hidden sm:inline">Onde Encontrar</span>
                    <span className="sm:hidden">Lojas</span>
                  </Button>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2: Experiências AR */}
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3 sm:mb-4 text-white flex items-center gap-2 text-sm sm:text-base" data-testid="title-ar-experiences">
                <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                <span className="hidden sm:inline">Experiências AR</span>
                <span className="sm:hidden">AR</span>
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm mb-3 sm:mb-4">
                <span className="hidden sm:inline">Experimente nossos produtos em realidade aumentada</span>
                <span className="sm:hidden">Produtos em AR</span>
              </p>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <Link href="/ar" className="block w-full">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-300 text-xs sm:text-sm justify-start w-full"
                      data-testid="footer-link-ar-scanner"
                    >
                      <Scan className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                      Scanner QR
                    </Button>
                  </Link>
                </li>
                <li>
                  <Link href="/ar" className="block w-full">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-300 text-xs sm:text-sm justify-start w-full"
                      data-testid="footer-link-ar-table"
                    >
                      <Box className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                      Ver na Mesa
                    </Button>
                  </Link>
                </li>
                <li>
                  <Link href="/ar" className="block w-full">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-300 text-xs sm:text-sm justify-start w-full"
                      data-testid="footer-link-ar-filters"
                    >
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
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
              <h3 className="font-semibold mb-3 sm:mb-4 text-white text-sm sm:text-base" data-testid="title-social">
                Redes Sociais
              </h3>
              <div className="flex gap-2 sm:gap-3 mb-3 sm:mb-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-600 text-gray-300"
                  onClick={() => handleSocialClick('Facebook')}
                  data-testid="button-social-facebook"
                  aria-label="Seguir no Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-600 text-gray-300"
                  onClick={() => handleSocialClick('Instagram')}
                  data-testid="button-social-instagram"
                  aria-label="Seguir no Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-600 text-gray-300"
                  onClick={() => handleSocialClick('Twitter')}
                  data-testid="button-social-twitter"
                  aria-label="Seguir no Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-1 sm:space-y-2">
                <p className="text-primary font-semibold text-xs sm:text-sm">#OSaborQueMandaNaBanda</p>
                <p className="text-primary font-semibold text-xs sm:text-sm">#YalaAngola</p>
              </div>
            </div>

            {/* Newsletter Placeholder */}
            <div>
              <h3 className="font-semibold mb-2 text-white text-sm sm:text-base" data-testid="title-newsletter">
                Newsletter
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm mb-2 sm:mb-3">
                <span className="hidden sm:inline">Novos sabores e eventos exclusivos</span>
                <span className="sm:hidden">Novos sabores</span>
              </p>
              <div className="space-y-2">
                <input
                  type="email"
                  placeholder="Seu email"
                  className="w-full px-3 py-2 bg-white/10 border border-gray-600 rounded text-white placeholder-gray-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  data-testid="input-newsletter"
                />
                <Button
                  size="sm"
                  className="w-full text-xs sm:text-sm"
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
              <h3 className="font-semibold mb-3 sm:mb-4 text-white text-sm sm:text-base" data-testid="title-support">
                <span className="hidden sm:inline">Suporte & Contato</span>
                <span className="sm:hidden">Contato</span>
              </h3>
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <div className="flex items-center gap-2 text-gray-300 text-xs sm:text-sm">
                  <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                  <span className="break-all">contato@yala.ao</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300 text-xs sm:text-sm">
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                  +244 xxx xxx xxx
                </div>
                <div className="flex items-center gap-2 text-gray-300 text-xs sm:text-sm">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                  Luanda, Angola
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3 sm:mb-4 text-white text-sm sm:text-base" data-testid="title-legal">
                <span className="hidden sm:inline">Legal & Informações</span>
                <span className="sm:hidden">Legal</span>
              </h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary transition-colors text-xs sm:text-sm flex items-center gap-2" data-testid="footer-link-faq">
                    <HelpCircle className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary transition-colors text-xs sm:text-sm flex items-center gap-2" data-testid="footer-link-privacy">
                    <Shield className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span className="hidden sm:inline">Política de Privacidade</span>
                    <span className="sm:hidden">Privacidade</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary transition-colors text-xs sm:text-sm flex items-center gap-2" data-testid="footer-link-terms">
                    <FileText className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span className="hidden sm:inline">Termos de Uso</span>
                    <span className="sm:hidden">Termos</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary transition-colors text-xs sm:text-sm flex items-center gap-2" data-testid="footer-link-sustainability">
                    <Leaf className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                    Sustentabilidade
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Form - Now in a separate section */}
        <div className="mt-8 sm:mt-12 lg:mt-16 pt-6 sm:pt-8 border-t border-gray-600">
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-gray-600">
              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 text-center" data-testid="title-contact-form">
                  Entre em Contato
                </h3>
                <p className="text-gray-300 mb-4 sm:mb-6 text-center text-xs sm:text-sm">
                  <span className="hidden sm:inline">Tem dúvidas sobre nossos produtos? Envie uma mensagem!</span>
                  <span className="sm:hidden">Envie uma mensagem!</span>
                </p>
                <form onSubmit={handleContactSubmit} className="space-y-3 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <input
                      type="text"
                      placeholder="Seu Nome"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      data-testid="input-name"
                    />
                    <input
                      type="email"
                      placeholder="Seu Email"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      data-testid="input-email"
                    />
                  </div>
                  <textarea
                    placeholder="Sua Mensagem"
                    rows={3}
                    className="w-full px-3 py-2.5 sm:px-4 sm:py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                    data-testid="input-message"
                  ></textarea>
                  <Button
                    type="submit"
                    className="w-full text-sm sm:text-base"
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
        <div className="container mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <div className="text-gray-400 text-xs sm:text-sm text-center sm:text-left" data-testid="text-copyright">
              © 2025 Yala - Noble Group. Todos os direitos reservados.
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 lg:gap-6 text-xs sm:text-sm items-center">
              <div className="flex gap-4 sm:gap-6">
                <a href="#" className="text-gray-400 hover:text-accent transition-colors" data-testid="link-privacy">
                  <span className="hidden sm:inline">Política de Privacidade</span>
                  <span className="sm:hidden">Privacidade</span>
                </a>
                <a href="#" className="text-gray-400 hover:text-accent transition-colors" data-testid="link-terms">
                  Termos de Uso
                </a>
              </div>
              <div className="text-gray-400 text-xs sm:text-sm text-center">
                <span className="hidden sm:inline">Desenvolvido por </span>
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