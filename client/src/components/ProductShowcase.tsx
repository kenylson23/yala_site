import ProductCard from './ProductCard';
import productsImage from '@assets/generated_images/Yala_flavor_variants_lineup_dcd8dfb0.png';

export default function ProductShowcase() {
  // todo: remove mock data
  const products = [
    {
      name: "Cola",
      description: "O sabor clássico que conquista gerações. Refrescante e vibrante com o toque especial da Yala.",
      color: "#DC2626",
      isNew: false
    },
    {
      name: "Laranja", 
      description: "Explosão cítrica de sabor laranja natural. Perfeito para momentos de energia e alegria.",
      color: "#EA580C",
      isNew: false
    },
    {
      name: "Lima",
      description: "Refrescância tropical com sabor lima autêntico. Ideal para os dias quentes de Angola.",
      color: "#16A34A", 
      isNew: true
    },
    {
      name: "Coco",
      description: "Sabor tropical exótico de coco fresco. Uma experiência única e refrescante.",
      color: "#FFFFFF",
      isNew: false
    },
    {
      name: "Limão",
      description: "Acidez perfeita do limão natural. Revitalizante e cheio de energia jovem.",
      color: "#FDE047",
      isNew: false
    }
  ];

  return (
    <section id="produtos" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="title-products">
            Nossos <span className="text-primary">Sabores</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="description-products">
            Descubra a variedade de sabores Yala. Cada um criado para momentos especiais e energia jovem.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              name={product.name}
              description={product.description}
              color={product.color}
              isNew={product.isNew}
            />
          ))}
        </div>

        {/* Product Lineup Image */}
        <div className="relative rounded-lg overflow-hidden shadow-lg">
          <img 
            src={productsImage}
            alt="Linha completa de produtos Yala"
            className="w-full h-64 sm:h-80 lg:h-96 object-cover"
            data-testid="img-product-lineup"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <h3 className="text-2xl font-bold mb-2" data-testid="text-lineup-title">
              Família Yala Completa
            </h3>
            <p className="text-white/90" data-testid="text-lineup-description">
              Cinco sabores únicos para cada momento do seu dia
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}