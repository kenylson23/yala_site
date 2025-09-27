import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <ProductCard 
        name="Cola"
        description="O sabor clássico que conquista gerações. Refrescante e vibrante com o toque especial da Yala."
        color="#DC2626"
        isNew={false}
      />
      <ProductCard 
        name="Laranja"
        description="Explosion cítrica de sabor laranja natural. Perfeito para momentos de energia e alegria."
        color="#EA580C"
        isNew={false}
      />
      <ProductCard 
        name="Lima"
        description="Refrescância tropical com sabor lima autêntico. Ideal para os dias quentes de Angola."
        color="#16A34A"
        isNew={true}
      />
    </div>
  );
}