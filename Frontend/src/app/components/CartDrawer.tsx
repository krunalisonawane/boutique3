import { ShoppingBag, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart, CartItem } from '../context/CartContext';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetFooter 
} from './ui/sheet';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cart, removeFromCart, updateQuantity, totalPrice, cartCount } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full bg-white border-l border-black/5">
        <SheetHeader className="px-1 border-b border-black/5 pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl font-medium tracking-tight flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C9A14A]" />
              SHOPPING BAG ({cartCount})
            </SheetTitle>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-6 space-y-6">
          <AnimatePresence initial={false}>
            {cart.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center px-4"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">Your bag is empty</h3>
                <p className="text-sm text-gray-500 max-w-[200px]">
                  Looks like you haven't added anything to your bag yet.
                </p>
                <button 
                  onClick={onClose}
                  className="mt-6 text-sm font-medium text-[#C9A14A] hover:text-[#B08A3D] underline underline-offset-4"
                >
                  Continue Shopping
                </button>
              </motion.div>
            ) : (
              cart.map((item: CartItem) => (
                <motion.div
                  key={item.cartItemId}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-4 px-1"
                >
                  <div className="w-24 h-32 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-black/5">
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
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        {item.size && (
                          <span className="text-[10px] font-semibold text-gray-500 uppercase bg-gray-100 px-2 py-0.5 rounded-sm">
                            Size: {item.size}
                          </span>
                        )}
                        {item.color && (
                          <span className="text-[10px] font-semibold text-gray-500 uppercase bg-gray-100 px-2 py-0.5 rounded-sm">
                            Color: {item.color}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#C9A14A] font-medium">
                        ${item.price.toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-black/5 rounded-full px-2 py-1 bg-gray-50/50">
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-1 hover:text-[#C9A14A] transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-1 hover:text-[#C9A14A] transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-gray-900">
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {cart.length > 0 && (
          <SheetFooter className="border-t border-black/5 pt-6 pb-2 space-y-4">
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-base font-medium text-gray-900">
                <span className="tracking-tight uppercase">Subtotal</span>
                <span className="text-[#C9A14A]">${totalPrice.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-500 text-center italic">
                Shipping and taxes calculated at checkout
              </p>
              <button 
                className="w-full bg-black text-white py-4 text-sm tracking-widest hover:bg-black/90 transition-all duration-300 transform active:scale-[0.98] uppercase font-medium"
              >
                Proceed to Checkout
              </button>
              <button 
                onClick={onClose}
                className="w-full text-center text-xs text-gray-500 hover:text-black transition-colors uppercase tracking-widest pt-2"
              >
                Or Continue Shopping
              </button>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
