import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { api } from '../api';
import { ArrowLeft, Loader2 } from 'lucide-react';

export function CategoryPage() {
  const { categoryName } = useParams<{ categoryName: string }>();
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchCategoryProducts = async () => {
      if (!categoryName) return;
      try {
        setLoading(true);
        // Using pageSize 50 to get a good chunk of products for the category
        const data = await api.getProducts({ category: categoryName, pageSize: 50 });
        setProducts(data.products || []);
      } catch (error) {
        console.error('Error fetching category products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryProducts();
  }, [categoryName]);

  const fallback = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop';

  return (
    <div className="pt-24 pb-16 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-sm font-medium text-gray-500 hover:text-black mb-8 transition-colors uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-12 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-serif mb-4 capitalize" style={{ fontFamily: 'Playfair Display, serif' }}>
            {categoryName} Collection
          </h1>
          <p className="text-gray-500 tracking-widest text-sm uppercase">Explore our exclusive {categoryName} pieces</p>
        </motion.div>

        {loading ? (
          <div className="min-h-[40vh] flex items-center justify-center">
            <div className="flex flex-col items-center">
              <Loader2 className="w-8 h-8 text-[#C9A14A] animate-spin" />
              <p className="mt-4 text-sm tracking-widest text-gray-400">CURATING COLLECTION...</p>
            </div>
          </div>
        ) : products.length === 0 ? (
           <div className="text-center py-20 min-h-[40vh]">
             <h2 className="text-2xl font-serif mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>No Products Found</h2>
             <p className="text-gray-500 mb-8">We couldn't find any products in the {categoryName} collection at this time.</p>
             <button 
               onClick={() => navigate('/')}
               className="text-sm font-medium tracking-widest border-b border-black pb-1 hover:text-[#C9A14A] hover:border-[#C9A14A] transition-colors"
             >
               RETURN TO BOUTIQUE
             </button>
           </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {products.map((p, index) => (
              <motion.div
                key={p._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigate(`/product/${p._id}`)}
                className="group cursor-pointer flex flex-col h-full"
              >
                <div className="aspect-[3/4] overflow-hidden bg-gray-50 mb-4 relative rounded-md flex-shrink-0">
                  <img
                    src={p.images?.[0] || fallback}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="text-center mt-auto">
                  <h4 className="text-sm font-medium tracking-wide text-gray-900 mb-1 group-hover:text-[#C9A14A] transition-colors line-clamp-1">{p.name}</h4>
                  <p className="text-[#C9A14A] font-medium text-sm">₹{p.price?.toLocaleString()}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
