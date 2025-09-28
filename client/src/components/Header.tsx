import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Camera } from 'lucide-react';
import { Link } from 'wouter';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log('Menu toggled');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-primary" data-testid="logo-yala">
              YALA
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="#home" 
              className="text-foreground hover:text-primary transition-colors duration-200"
              data-testid="link-home"
            >
              Início
            </a>
            <a 
              href="#produtos" 
              className="text-foreground hover:text-primary transition-colors duration-200"
              data-testid="link-products"
            >
              Produtos
            </a>
            <Link 
              href="/ar"
              className="text-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1"
              data-testid="link-ar"
            >
              <Camera className="w-4 h-4" />
              AR
            </Link>
            <a 
              href="#sobre" 
              className="text-foreground hover:text-primary transition-colors duration-200"
              data-testid="link-about"
            >
              Sobre
            </a>
            <a 
              href="#contato" 
              className="text-foreground hover:text-primary transition-colors duration-200"
              data-testid="link-contact"
            >
              Contato
            </a>
          </nav>

          {/* CTA Button & Theme Toggle */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Button 
              variant="default" 
              className="bg-primary hover:bg-primary/90"
              data-testid="button-cta-header"
            >
              Onde Comprar
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1" data-testid="mobile-navigation">
              <a
                href="#home"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
                onClick={toggleMenu}
                data-testid="mobile-link-home"
              >
                Início
              </a>
              <a
                href="#produtos"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
                onClick={toggleMenu}
                data-testid="mobile-link-products"
              >
                Produtos
              </a>
              <Link
                href="/ar"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200 flex items-center gap-2"
                onClick={toggleMenu}
                data-testid="mobile-link-ar"
              >
                <Camera className="w-4 h-4" />
                Realidade Aumentada
              </Link>
              <a
                href="#sobre"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
                onClick={toggleMenu}
                data-testid="mobile-link-about"
              >
                Sobre
              </a>
              <a
                href="#contato"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
                onClick={toggleMenu}
                data-testid="mobile-link-contact"
              >
                Contato
              </a>
              <div className="px-3 py-2">
                <Button 
                  variant="default" 
                  className="w-full bg-primary hover:bg-primary/90"
                  data-testid="button-cta-mobile"
                >
                  Onde Comprar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}