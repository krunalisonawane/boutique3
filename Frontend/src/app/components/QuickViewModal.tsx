import React, { useState } from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { X, ShoppingBag, Heart, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: any;
  onViewDetails: () => void;
}

export function QuickViewModal({ isOpen, onClose, product, onViewDetails }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [validationError, setValidationError] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Reset selections when product changes
  React.useEffect(() => {
    if (isOpen) {
      setSelectedSize('');
      setSelectedColor('');
      setValidationError('');
      setCurrentImageIndex(0);
    }
  }, [isOpen, product]);

  if (!product) return null;

  const images = product.images?.length ? product.images : ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop'];
  const fallback = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop';

  const inWishlist = isInWishlist(product._id);

  const handleAddToCart = () => {
    const hasSizes = product.sizes && product.sizes.length > 0;
    const hasColors = product.colors && product.colors.length > 0;

    if (hasSizes && !selectedSize) {
      setValidationError('Please select a size');
      return;
    }
    if (hasColors && !selectedColor) {
      setValidationError('Please select a color');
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
    
    // Auto outline modal on add
    setTimeout(() => onClose(), 500);
  };

  const nextImage = () => setCurrentImageIndex((p) => (p + 1) % images.length);
  const prevImage = () => setCurrentImageIndex((p) => (p - 1 + images.length) % images.length);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-white border-none shadow-2xl rounded-xl">
        <button 
          onClick={onClose} 
          className="absolute right-4 top-4 z-50 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white hover:shadow-md transition-all text-gray-500 hover:text-black"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
          {/* Left: Image Carousel */}
          <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto bg-gray-50 flex-shrink-0 group">
            <img
              src={images[currentImageIndex] || fallback}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white text-black"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white text-black"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
            
            {product.stock <= 5 && product.stock > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                Almost Gone
              </span>
            )}
          </div>

          {/* Right: Product Setup */}
          <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto flex flex-col">
            <div className="mb-6">
              <span className="text-xs tracking-[0.2em] text-[#C9A14A] font-semibold uppercase block mb-2">
                {product.category || 'Clothing'}
              </span>
              <h2 className="text-3xl font-serif text-gray-900 leading-tight mb-2">
                {product.name}
              </h2>
              <p className="text-2xl font-light text-gray-900 tracking-wide">
                ₹{product.price?.toLocaleString()}
              </p>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed mb-8 line-clamp-3">
              {product.description}
            </p>

            <div className="space-y-6 flex-grow">
              {/* Sizes */}
              {product.sizes?.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold tracking-widest text-gray-900 uppercase mb-3">Select Size</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size: string) => (
                      <button
                        key={size}
                        onClick={() => { setSelectedSize(size); setValidationError(''); }}
                        className={`w-12 h-12 text-sm flex items-center justify-center border transition-all ${
                          selectedSize === size
                            ? 'bg-black text-white border-black font-semibold'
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
                  <p className="text-[11px] font-bold tracking-widest text-gray-900 uppercase mb-3">Select Color: <span className="font-normal text-gray-500 ml-1">{selectedColor || ''}</span></p>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map((color: string) => (
                      <button
                        key={color}
                        title={color}
                        onClick={() => { setSelectedColor(color); setValidationError(''); }}
                        className={`px-4 py-2 text-xs uppercase tracking-wider border transition-all ${
                          selectedColor === color
                            ? 'bg-gray-100 border-black font-semibold text-black shadow-inner'
                            : 'border-gray-200 hover:border-gray-400 bg-white text-gray-600'
                        }`}
                      >
                        {color}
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
                  className="overflow-hidden mt-4"
                >
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 text-xs py-2 px-3 rounded border border-red-100">
                    <AlertCircle className="w-3 h-3" />
                    {validationError}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions */}
            <div className="flex flex-col gap-3 mt-8">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 py-4 px-6 flex items-center justify-center space-x-2 transition-all duration-300 font-semibold tracking-widest text-xs uppercase ${
                    product.stock === 0 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800 shadow-md hover:shadow-lg'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}</span>
                </button>

                <button
                  onClick={() => toggleWishlist({
                    id: product._id, name: product.name, price: product.price, image: images[0]
                  })}
                  className={`w-14 h-14 flex items-center justify-center border transition-all duration-300 ${
                    inWishlist ? 'border-[#C9A14A] bg-[#C9A14A]/10 text-[#C9A14A]' : 'border-gray-200 text-gray-400 hover:border-gray-900 hover:text-gray-900'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-[#C9A14A]' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onViewDetails();
                }}
                className="w-full py-4 text-xs font-semibold tracking-widest uppercase border border-black text-black hover:bg-black hover:text-white transition-colors"
              >
                View Full Details
              </button>
            </div>
            
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
