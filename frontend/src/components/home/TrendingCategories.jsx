import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

const TrendingCategories = () => {
  const { data: allProducts = [] } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetch('http://localhost:5000/api/products');
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      return data.map(p => ({ ...p, id: p._id }));
    }
  });

  const products = allProducts.filter(p => p.category === 'Trending').slice(0, 4);

  return (
    <section id="categories" className="py-24 bg-coffee-radial">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-lg text-primary-dark mb-2">Trending Products</h2>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-px w-16 bg-accent"></div>
            <div className="w-2 h-2 rotate-45 bg-accent"></div>
            <div className="h-px w-16 bg-accent"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.length > 0 ? products.map((item, idx) => (
            <div key={item.id} className="bg-[#1F1F1F] border border-[#2A2A2A] rounded-[2rem] p-4 text-center hover:shadow-[0_10px_25px_rgba(0,0,0,0.5)] transition-all group flex flex-col justify-between">
              <Link to={`/products/${item.id}`} className="block flex-1 flex flex-col justify-between">
                <div className="h-56 mb-6 flex items-center justify-center overflow-hidden rounded-2xl shadow-inner bg-[#111111]">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1 uppercase text-sm line-clamp-1">{item.name}</h3>
                  <p className="font-bold text-gray-300 mb-2">Dark Roast</p>
                  <p className="text-xs text-gray-400 mb-4 flex-1 line-clamp-2">{item.description}</p>
                </div>
              </Link>
              <Link to="/cart" className="w-full mt-auto shrink-0 block">
                <button className="w-full bg-white text-black font-bold h-10 rounded-lg shadow hover:bg-black hover:text-white border border-white transition-colors">
                  SHOP
                </button>
              </Link>
            </div>
          )) : (
            <div className="col-span-4 text-center py-10">
              <p className="text-text-secondary">Check the Shop page for trending items!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TrendingCategories;
