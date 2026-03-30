import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, ChevronLeft, ChevronRight, AlertCircle, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { api } from '../api';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [similarProducts, setSimilarProducts] = useState<any[]>([]);
  const [addedToCart, setAddedToCart] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Embla setup
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProduct = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError('');
        const data = await api.getProduct(id);
        setProduct(data);
        
        // Reset selections
        setSelectedSize('');
        setSelectedColor('');
        setAddedToCart(false);
        setValidationError('');

        // Fetch similar
        if (data?.category) {
          const similar = await api.getProductsByCategory(data.category);
          if (similar && similar.products) {
            setSimilarProducts(similar.products.filter((p: any) => p._id !== data._id).slice(0, 4));
          }
        }
      } catch (err: any) {
        setError(err.message || 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]); // Removed emblaApi from dependencies to prevent fetch loop on re-renders

  // Clean scrolling when the carousel gets initialized for a product
  useEffect(() => {
    if (emblaApi && product) {
      emblaApi.scrollTo(0);
    }
  }, [emblaApi, product?._id]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center pt-20">
        <div className="flex flex-col items-center">
          <div className="w-8 h-8 border-4 border-[#C9A14A] border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-sm tracking-widest text-gray-400">LOADING COLLECTION...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center pt-20">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-serif mb-2">Product Not Found</h2>
          <p className="text-gray-500 mb-6">{error || "The item you're looking for doesn't exist."}</p>
          <button 
            onClick={() => navigate('/')}
            className="text-sm font-medium tracking-widest border-b border-black pb-1 hover:text-[#C9A14A] hover:border-[#C9A14A] transition-colors"
          >
            RETURN TO BOUTIQUE
          </button>
        </div>
      </div>
    );
  }

  const images: string[] = product.images?.length
    ? product.images
    : ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop'];

  const fallback = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop';

  const handleAddToCart = () => {
    // Validation
    const hasSizes = product.sizes && product.sizes.length > 0;
    const hasColors = product.colors && product.colors.length > 0;

    if (hasSizes && !selectedSize) {
      setValidationError('Please select a size before adding to bag.');
      return;
    }
    if (hasColors && !selectedColor) {
      setValidationError('Please select a color before adding to bag.');
      return;
    }

    setValidationError('');
    addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: images[0],
      quantity: 1,
      size: selectedSize,
      color: selectedColor,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleToggleWishlist = () => {
    toggleWishlist({
      id: product._id,
      name: product.name,
      price: product.price,
      image: images[0],
    });
  };

  const inWishlist = isInWishlist(product._id);

  return (
    <div className="pt-24 pb-16 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-sm font-medium text-gray-500 hover:text-black mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          BACK
        </button>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* ── Image Slider ── */}
          <div className="space-y-4">
            <div className="relative group overflow-hidden rounded-xl bg-gray-50 aspect-[3/4] sm:aspect-square">
              <div className="overflow-hidden w-full h-full" ref={emblaRef}>
                <div className="flex w-full h-full cursor-grab active:cursor-grabbing">
                  {images.map((img, idx) => (
                    <div key={idx} className="flex-[0_0_100%] min-w-0 h-full relative">
                      <img
                        src={img || fallback}
                        alt={`${product.name} ${idx + 1}`}
                        className="w-full h-full object-cover select-none"
                        onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={scrollPrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-white text-gray-800"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={scrollNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-white text-gray-800"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 justify-center">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => scrollTo(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      idx === selectedIndex ? 'border-[#C9A14A] ring-2 ring-[#C9A14A]/20' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img || fallback} alt="" className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product Info ── */}
          <div className="flex flex-col justify-start space-y-8 py-2 lg:py-8">
            <div>
              <span className="text-xs tracking-[0.3em] text-[#C9A14A] font-semibold uppercase block mb-3">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-serif leading-tight">{product.name}</h1>
            </div>

            <div className="flex items-center justify-between pb-6 border-b border-gray-100">
              <span className="text-3xl font-light tracking-wide">₹{product.price?.toLocaleString()}</span>
              {product.stock <= 5 ? (
                <span className="text-xs font-semibold text-red-500 bg-red-50 px-3 py-1 rounded-full uppercase tracking-wider">
                  ONLY {product.stock} LEFT
                </span>
              ) : (
                <span className="text-xs text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
                  IN STOCK
                </span>
              )}
            </div>

            <p className="text-gray-500 leading-relaxed max-w-xl">{product.description}</p>

            <div className="space-y-6">
              {/* Sizes */}
              {product.sizes?.length > 0 && (
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-xs font-semibold tracking-widest text-gray-900 uppercase">Size</p>
                    <button className="text-xs text-gray-400 hover:text-black hover:underline transition-all">Size Guide</button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {product.sizes.map((size: string) => (
                      <button
                        key={size}
                        onClick={() => { setSelectedSize(size); setValidationError(''); }}
                        className={`w-14 h-14 text-sm flex items-center justify-center border transition-all ${
                          selectedSize === size
                            ? 'bg-black text-white border-black shadow-md'
                            : 'border-gray-200 hover:border-black text-gray-700 bg-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Colors */}
              {product.colors?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold tracking-widest text-gray-900 uppercase mb-3">Color: <span className="text-gray-500 ml-1">{selectedColor || 'Select'}</span></p>
                  <div className="flex flex-wrap gap-4">
                    {product.colors.map((color: string) => (
                      <button
                        key={color}
                        title={color}
                        onClick={() => { setSelectedColor(color); setValidationError(''); }}
                        className={`group flex items-center gap-2 px-4 py-2 text-sm border transition-all ${
                          selectedColor === color
                            ? 'bg-gray-50 border-black shadow-sm'
                            : 'border-gray-200 hover:border-gray-400 bg-white'
                        }`}
                      >
                        {/* We use a dot mapping to render actual colors if we had a map, but since they are strings, we just show text. If it was mapping "Red" -> bg-red-500 we'd do it here. */}
                        <span className="font-medium text-gray-800">{color}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Validation Error Message */}
            <AnimatePresence>
              {validationError && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 text-sm py-3 px-4 rounded-md border border-red-100">
                    <AlertCircle className="w-4 h-4" />
                    {validationError}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4 sticky bottom-4 z-10 bg-white/80 backdrop-blur-md p-4 md:static md:bg-transparent md:p-0 rounded-xl shadow-2xl md:shadow-none border border-gray-100 md:border-none">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 text-white py-4 px-6 flex items-center justify-center space-x-3 transition-all duration-300 shadow-lg ${
                  addedToCart ? 'bg-green-600' : product.stock === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-black hover:bg-gray-900'
                }`}
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="font-semibold tracking-widest text-sm">
                  {product.stock === 0 ? 'OUT OF STOCK' : addedToCart ? 'ADDED TO BAG!' : 'ADD TO BAG'}
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleToggleWishlist}
                className={`w-14 h-14 md:w-16 md:h-16 flex items-center justify-center border-2 transition-all duration-300 ${
                  inWishlist
                    ? 'bg-[#C9A14A] border-[#C9A14A] text-white'
                    : 'bg-white border-gray-200 hover:border-[#C9A14A] hover:bg-gray-50 text-gray-600'
                }`}
              >
                <Heart className={`w-6 h-6 ${inWishlist ? 'fill-white' : ''}`} />
              </motion.button>
            </div>

            {/* Delivery & Returns Info */}
            <div className="pt-8 border-t border-gray-100 text-sm text-gray-500 space-y-3">
              <p>Complimentary standard shipping on all orders.</p>
              <p>Returns accepted within 14 days of delivery. <a href="#" className="underline text-black">Read More</a></p>
            </div>
          </div>
        </div>

        {/* ── Similar Products ── */}
        {similarProducts.length > 0 && (
          <div className="mt-24 pt-16 border-t border-gray-100">
            <h3 className="text-2xl font-serif text-center mb-10">You May Also Like</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {similarProducts.map((p) => (
                <div
                  key={p._id}
                  onClick={() => navigate(`/product/${p._id}`)}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-gray-50 mb-4 relative rounded-md">
                    <img
                      src={p.images?.[0] || fallback}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
                    />
                    {/* Dark overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>
                  <div className="text-center">
                    <h4 className="text-sm font-medium tracking-wide text-gray-900 mb-1 group-hover:text-[#C9A14A] transition-colors">{p.name}</h4>
                    <p className="text-[#C9A14A] font-medium text-sm">₹{p.price?.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
