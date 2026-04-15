import ProductCard from '../ProductCard';
import { useQuery } from '@tanstack/react-query';

const BestSellers = () => {
  const { data: allProducts = [] } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetch('http://localhost:5000/api/products');
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      return data.map(p => ({ ...p, id: p._id }));
    }
  });

  const products = allProducts.filter(p => p.category === 'BestSeller').slice(0, 4);

  return (
    <section id="bestseller" className="py-24 bg-coffee-radial relative overflow-hidden">
      {/* Decorative Beans */}
      <img src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=150" alt="Beans" className="absolute bottom-10 left-10 w-24 h-24 object-cover rounded-full mix-blend-multiply opacity-80" />
      <img src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=150" alt="Beans" className="absolute bottom-10 right-10 w-24 h-24 object-cover rounded-full mix-blend-multiply opacity-80" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="heading-lg text-primary-dark mb-5">Best Seller</h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-16 bg-accent"></div>
            <div className="w-2 h-2 rotate-45 bg-accent"></div>
            <div className="h-px w-16 bg-accent"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {products.length > 0 ? products.map(product => (
            <ProductCard key={product.id} {...product} />
          )) : (
            <div className="col-span-1 sm:col-span-2 lg:col-span-4 text-center py-10">
              <p className="text-text-secondary">Explore our shop to see best selling items!</p>
            </div>
          )}
        </div>

        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xl text-text-primary font-medium mb-8">
            Blended for the Arabica Purists with meagre percent of Chicory.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
