import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Camera } from 'lucide-react';
import { Link } from 'wouter';
import ThemeToggle from './ThemeToggle';
import yalaLogo from '@assets/yala-logo.jpg';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log('Menu toggled');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-background/95 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-14 sm:h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="block" data-testid="logo-yala">
              <img 
                src={yalaLogo} 
                alt="YALA - O sabor que manda na banda" 
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <a 
              href="#home" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              data-testid="link-home"
            >
              Início
            </a>
            <a 
              href="#produtos" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              data-testid="link-products"
            >
              Produtos
            </a>
            <Link 
              href="/ar"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
              data-testid="link-ar"
            >
              <Camera className="w-4 h-4" />
              AR
            </Link>
            <a 
              href="#sobre" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              data-testid="link-about"
            >
              Sobre
            </a>
            <a 
              href="#contato" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              data-testid="link-contact"
            >
              Contato
            </a>
          </nav>

          {/* CTA Button & Theme Toggle */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            <ThemeToggle />
            <Button 
              size="sm"
              variant="default" 
              data-testid="button-cta-header"
            >
              Onde Comprar
            </Button>
          </div>

          {/* Tablet/Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border/50 bg-white/98 dark:bg-background/98 backdrop-blur-md">
            <nav id="mobile-navigation" role="navigation" className="px-2 pt-3 pb-4 space-y-1" data-testid="mobile-navigation">
              <a
                href="#home"
                className="block px-4 py-3 rounded-lg text-foreground hover:text-primary hover:bg-muted/50 transition-all duration-200 font-medium"
                onClick={toggleMenu}
                data-testid="mobile-link-home"
              >
                Início
              </a>
              <a
                href="#produtos"
                className="block px-4 py-3 rounded-lg text-foreground hover:text-primary hover:bg-muted/50 transition-all duration-200 font-medium"
                onClick={toggleMenu}
                data-testid="mobile-link-products"
              >
                Produtos
              </a>
              <Link
                href="/ar"
                className="block px-4 py-3 rounded-lg text-foreground hover:text-primary hover:bg-muted/50 transition-all duration-200 flex items-center gap-2 font-medium"
                onClick={toggleMenu}
                data-testid="mobile-link-ar"
              >
                <Camera className="w-4 h-4" />
                <span className="hidden sm:inline">Realidade Aumentada</span>
                <span className="sm:hidden">AR</span>
              </Link>
              <a
                href="#sobre"
                className="block px-4 py-3 rounded-lg text-foreground hover:text-primary hover:bg-muted/50 transition-all duration-200 font-medium"
                onClick={toggleMenu}
                data-testid="mobile-link-about"
              >
                Sobre
              </a>
              <a
                href="#contato"
                className="block px-4 py-3 rounded-lg text-foreground hover:text-primary hover:bg-muted/50 transition-all duration-200 font-medium"
                onClick={toggleMenu}
                data-testid="mobile-link-contact"
              >
                Contato
              </a>
              <div className="px-4 pt-2">
                <Button 
                  variant="default" 
                  size="lg"
                  className="w-full"
                  data-testid="button-cta-mobile"
                >
                  Onde Comprar
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}