import { Heart, X, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlist, WishlistItem } from '../context/WishlistContext';
import { useCart, CartItem } from '../context/CartContext';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle,
} from './ui/sheet';
import { motion, AnimatePresence } from 'motion/react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WishlistDrawer({ isOpen, onClose }: WishlistDrawerProps) {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (item: any) => {
    addToCart({ ...item, quantity: 1 });
    removeFromWishlist(item.id);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full bg-white border-l border-black/5">
        <SheetHeader className="px-1 border-b border-black/5 pb-4">
          <SheetTitle className="text-xl font-medium tracking-tight flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-400 fill-red-400" />
            MY WISHLIST ({wishlist.length})
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-6 space-y-6">
          <AnimatePresence initial={false}>
            {wishlist.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center px-4"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">Your wishlist is empty</h3>
                <p className="text-sm text-gray-500 max-w-[200px]">
                  Save items you love to find them easily later.
                </p>
                <button 
                  onClick={onClose}
                  className="mt-6 text-sm font-medium text-[#C9A14A] hover:text-[#B08A3D] underline underline-offset-4"
                >
                  Explore Collections
                </button>
              </motion.div>
            ) : (
              wishlist.map((item: WishlistItem) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex gap-4 px-1 group"
                >
                  <div className="w-24 h-32 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-black/5 relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-sm font-medium tracking-tight text-gray-900 uppercase">
                          {item.name}
                        </h4>
                        <button 
                          onClick={() => removeFromWishlist(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-[#C9A14A] font-medium">
                        ${item.price.toLocaleString()}
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => handleMoveToCart(item)}
                      className="w-full mt-4 flex items-center justify-center gap-2 border border-black py-2.5 text-[10px] tracking-widest hover:bg-black hover:text-white transition-all duration-300 uppercase font-medium"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add to Bag
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </SheetContent>
    </Sheet>
  );
}
