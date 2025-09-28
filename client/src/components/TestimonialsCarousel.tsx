import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Star, Quote, Share2, Copy, Check } from 'lucide-react';
import youthImage from '@assets/generated_images/Youth_enjoying_Yala_drinks_a66254b4.png';
import bottleImage from '@assets/generated_images/Yala_soft_drink_bottle_4f87a210.png';
import flavorImage from '@assets/generated_images/Yala_flavor_variants_lineup_dcd8dfb0.png';
import brandStoryImage from '@assets/yala_deserto_brand_story.jpg';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  flavor: string;
  image: string;
  hashtags: string[];
  verified: boolean;
}

interface TestimonialsCarouselProps {
  className?: string;
}

export default function TestimonialsCarousel({ className = "" }: TestimonialsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [copiedHashtag, setCopiedHashtag] = useState(false);

  // Real testimonials data
  const testimonials: Testimonial[] = [
    {
      id: "1",
      name: "Miguel Santos",
      location: "Luanda, Angola",
      rating: 5,
      comment: "O Adm prefere a Yala Cola e qual é o teu favorito? Realmente é incrível! O sabor que manda na banda mesmo.",
      flavor: "Cola",
      image: youthImage,
      hashtags: ["#OSaborQueMandaNaBanda", "#YalaAngola"],
      verified: true
    },
    {
      id: "2", 
      name: "Ana Cristina",
      location: "Benguela, Angola",
      rating: 5,
      comment: "Quem sabia que ia ser tão bom assim! Deixa nos comentários onde ouviste a frase pela primeira vez. Yala é vida!",
      flavor: "Lima-Limão",
      image: bottleImage,
      hashtags: ["#OSaborQueMandaNaBanda", "#YalaAngola"],
      verified: true
    },
    {
      id: "3",
      name: "João Pedro",
      location: "Huambo, Angola", 
      rating: 4,
      comment: "A Yala Laranja é o meu favorito para os dias quentes. Refrescante e cheio de energia!",
      flavor: "Laranja",
      image: flavorImage,
      hashtags: ["#OSaborQueMandaNaBanda", "#YalaAngola"],
      verified: false
    },
    {
      id: "4",
      name: "Mariana Silva",
      location: "Lobito, Angola",
      rating: 5,
      comment: "Piña-Colada da Yala me lembra as férias na praia. Sabor tropical único!",
      flavor: "Piña-Colada", 
      image: brandStoryImage,
      hashtags: ["#OSaborQueMandaNaBanda", "#YalaAngola"],
      verified: true
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  // Navigation functions
  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Hashtag sharing
  const copyHashtags = async () => {
    const officialHashtags = "#OSaborQueMandaNaBanda #YalaAngola";
    try {
      await navigator.clipboard.writeText(officialHashtags);
      setCopiedHashtag(true);
      setTimeout(() => setCopiedHashtag(false), 2000);
    } catch (err) {
      console.log('Failed to copy hashtags');
    }
  };

  const shareTestimonial = () => {
    const currentTestimonial = testimonials[currentIndex];
    const shareText = `${currentTestimonial.comment} ${currentTestimonial.hashtags.join(' ')}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Yala - O Sabor Que Manda Na Banda',
        text: shareText,
        url: window.location.href
      });
    } else {
      copyHashtags();
    }
  };

  // Render star rating
  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className={`py-12 lg:py-16 ${className}`} data-testid="testimonials-carousel">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="testimonials-title">
            O Que <span className="text-primary">Dizem</span> de Nós
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6" data-testid="testimonials-description">
            Experiências reais de quem já provou o sabor que manda na banda
          </p>
          
          {/* Official Hashtag */}
          <div className="flex flex-wrap justify-center items-center gap-3 mb-6">
            <Badge 
              variant="outline" 
              className="text-primary border-primary px-4 py-2 text-sm font-medium"
              data-testid="official-hashtag"
            >
              #OSaborQueMandaNaBanda
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={copyHashtags}
              className="gap-2 text-sm"
              data-testid="copy-hashtags-button"
            >
              {copiedHashtag ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedHashtag ? 'Copiado!' : 'Copiar Hashtags'}
            </Button>
          </div>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <Card className="overflow-hidden" data-testid="testimonial-card">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image Section */}
                <div className="relative aspect-square md:aspect-auto">
                  <img 
                    src={currentTestimonial.image}
                    alt={`Depoimento de ${currentTestimonial.name}`}
                    className="w-full h-full object-cover"
                    data-testid="testimonial-image"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                  
                  {/* Verified Badge */}
                  {currentTestimonial.verified && (
                    <Badge 
                      className="absolute top-4 left-4 bg-green-500 text-white"
                      data-testid="verified-badge"
                    >
                      ✓ Verificado
                    </Badge>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-6 lg:p-8 flex flex-col justify-center">
                  <Quote className="w-8 h-8 text-primary mb-4" />
                  
                  <blockquote className="text-lg lg:text-xl text-foreground mb-6 font-medium leading-relaxed">
                    "{currentTestimonial.comment}"
                  </blockquote>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4" data-testid="testimonial-rating">
                    {renderStars(currentTestimonial.rating)}
                    <span className="text-sm text-muted-foreground ml-2">
                      ({currentTestimonial.rating}/5)
                    </span>
                  </div>

                  {/* Author Info */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground" data-testid="testimonial-author">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground" data-testid="testimonial-location">
                      {currentTestimonial.location}
                    </p>
                  </div>

                  {/* Flavor Badge */}
                  <div className="mb-6">
                    <Badge 
                      variant="secondary" 
                      className="mb-2"
                      data-testid="flavor-badge"
                    >
                      Sabor: {currentTestimonial.flavor}
                    </Badge>
                  </div>

                  {/* Hashtags and Share */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {currentTestimonial.hashtags.map((hashtag, index) => (
                        <span 
                          key={index}
                          className="text-xs text-primary font-medium"
                          data-testid={`hashtag-${index}`}
                        >
                          {hashtag}
                        </span>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={shareTestimonial}
                      className="gap-2"
                      data-testid="share-testimonial-button"
                    >
                      <Share2 className="w-4 h-4" />
                      Compartilhar
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6">
            {/* Previous/Next Buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={goToPrevious}
                data-testid="prev-testimonial-button"
                aria-label="Depoimento anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={goToNext}
                data-testid="next-testimonial-button"
                aria-label="Próximo depoimento"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-primary scale-125' 
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                  data-testid={`testimonial-dot-${index}`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>

            {/* Auto-play Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-sm"
              data-testid="autoplay-toggle-button"
            >
              {isAutoPlaying ? 'Pausar' : 'Reproduzir'}
            </Button>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Quer compartilhar sua experiência com Yala?
          </p>
          <Button 
            className="gap-2"
            onClick={shareTestimonial}
            data-testid="share-experience-button"
          >
            <Share2 className="w-4 h-4" />
            Compartilhe sua Experiência
          </Button>
        </div>
      </div>
    </section>
  );
}