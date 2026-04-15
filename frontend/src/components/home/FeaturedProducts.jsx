import ProductCard from '../ProductCard';
import { useQuery } from '@tanstack/react-query';

const FeaturedProducts = () => {
  const { data: allProducts = [] } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetch('http://localhost:5000/api/products');
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      return data.map(p => ({ ...p, id: p._id }));
    }
  });

  const products = allProducts.filter(p => p.category === 'Featured').slice(0, 4);

  return (
    <section id="featured" className="py-24 bg-coffee-radial">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-lg text-primary-dark mb-2">Featured Products</h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-16 bg-accent"></div>
            <div className="w-2 h-2 rotate-45 bg-accent"></div>
            <div className="h-px w-16 bg-accent"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {products.length > 0 ? products.map(product => (
            <ProductCard key={product.id} {...product} />
          )) : (
            <div className="col-span-4 text-center py-10">
              <p className="text-text-secondary">Explore our shop to see featured items!</p>
            </div>
          )}
        </div>

        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xl text-text-secondary">
            These are the coffee categories which we have in our Shop you can taste the coffee and give best feedback
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
