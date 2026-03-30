import { motion } from 'motion/react';
import { Heart, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';
import { api } from '../api';

interface Product {
  _id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
}

export function BestSellers() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        if (data && data.products) {
          setProducts(data.products);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product: Product) => {
    addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1
    });
  };

  const handleToggleWishlist = (product: Product) => {
    toggleWishlist({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0]
    });
  };

  return (
    <section id="bestsellers" className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 
            className="mb-4"
            style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 400
            }}
          >
            Best Sellers
          </h2>
          <p 
            className="text-gray-600 tracking-wider"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', letterSpacing: '0.15em' }}
          >
            OUR MOST LOVED PIECES
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
            <div className="col-span-full text-center py-20 text-gray-500">Loading fine collections...</div>
          ) : products.length === 0 ? (
            <div className="col-span-full text-center py-20 text-gray-500">No products available at the moment.</div>
          ) : products.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="group cursor-pointer"
            >
              <div className="relative bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300">
                {/* Product Image */}
                <div 
                  className="relative overflow-hidden aspect-[3/4] bg-gray-100 rounded-t-lg cursor-pointer"
                  onClick={() => navigate(`/product/${product._id}`)}
                >
                  <ImageWithFallback
                    src={product.images[0] || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Wishlist Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleWishlist(product);
                    }}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors duration-300"
                  >
                    <Heart 
                      className={`w-5 h-5 transition-colors duration-300 ${
                        isInWishlist(product._id) ? 'fill-[#C9A14A] text-[#C9A14A]' : 'text-black'
                      }`}
                    />
                  </motion.button>

                  {/* Add to Cart Button (on hover) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                      className="w-full bg-black text-white py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-[#C9A14A] transition-colors duration-300"
                      style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', letterSpacing: '0.1em' }}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>ADD TO CART</span>
                    </motion.button>
                  </motion.div>
                </div>

                {/* Product Info */}
                <div 
                  className="p-6 cursor-pointer"
                  onClick={() => navigate(`/product/${product._id}`)}
                >
                  <h3 
                    className="mb-2 group-hover:text-[#C9A14A] transition-colors duration-300"
                    style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.125rem' }}
                  >
                    {product.name}
                  </h3>
                  <p 
                    className="text-[#C9A14A]"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', fontWeight: 500 }}
                  >
                    ₹{product.price.toLocaleString()}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
