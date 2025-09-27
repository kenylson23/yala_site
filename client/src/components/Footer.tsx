import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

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
      {/* Contact Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-6" data-testid="title-contact">
              Entre em <span className="text-primary">Contato</span>
            </h2>
            <p className="text-gray-300 mb-8" data-testid="description-contact">
              Tem dúvidas sobre nossos produtos ou quer saber onde encontrar Yala? 
              Entre em contato conosco!
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3" data-testid="contact-address">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-300">
                  Luanda, Angola - Noble Group Future Division
                </span>
              </div>
              <div className="flex items-center gap-3" data-testid="contact-phone">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-300">+244 xxx xxx xxx</span>
              </div>
              <div className="flex items-center gap-3" data-testid="contact-email">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-300">contato@yala.ao</span>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="font-semibold mb-4" data-testid="title-social">
                Siga-nos nas Redes Sociais
              </h3>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-600 text-gray-300 hover:bg-primary hover:border-primary hover:text-white"
                  onClick={() => handleSocialClick('Facebook')}
                  data-testid="button-social-facebook"
                >
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-600 text-gray-300 hover:bg-primary hover:border-primary hover:text-white"
                  onClick={() => handleSocialClick('Instagram')}
                  data-testid="button-social-instagram"
                >
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-600 text-gray-300 hover:bg-primary hover:border-primary hover:text-white"
                  onClick={() => handleSocialClick('Twitter')}
                  data-testid="button-social-twitter"
                >
                  <Twitter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-white/10 backdrop-blur-sm border-gray-600">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-white mb-4" data-testid="title-contact-form">
                Envie uma Mensagem
              </h3>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Seu Nome"
                    className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Seu Email"
                    className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Sua Mensagem"
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                    data-testid="input-message"
                  ></textarea>
                </div>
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

      {/* Footer Bottom */}
      <div className="border-t border-gray-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm" data-testid="text-copyright">
              © 2024 Yala - Noble Group. Todos os direitos reservados.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" data-testid="link-privacy">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" data-testid="link-terms">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}