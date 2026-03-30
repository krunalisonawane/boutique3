import { ShoppingBag, Menu, X, Search, Heart, User, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { CartDrawer } from './CartDrawer';
import { WishlistDrawer } from './WishlistDrawer';
import { SearchDialog } from './SearchDialog';
import { AuthDialog } from './AuthDialog';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [userInfo, setUserInfo] = useState<any>(null);
  const { wishlist, loadWishlist } = useWishlist();
  const { cartCount, loadCart } = useCart();

  useEffect(() => {
    const handleStorageChange = () => {
      const info = localStorage.getItem('userInfo');
      setUserInfo(info ? JSON.parse(info) : null);
      // Reload cart & wishlist from backend after auth change
      loadCart();
      loadWishlist();
    };

    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [loadCart, loadWishlist]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    setUserInfo(null);
    window.dispatchEvent(new Event('storage'));
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-black/5"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div 
              className="flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <a href="#" className="text-2xl tracking-wider" style={{ fontFamily: 'Playfair Display, serif' }}>
                <span className="text-[#C9A14A]">VELORA</span> BOUTIQUE
              </a>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-12" style={{ fontFamily: 'Inter, sans-serif' }}>
              <a href="#collections" onClick={(e) => handleScroll(e, 'collections')} className="text-sm tracking-wider hover:text-[#C9A14A] transition-colors duration-300">COLLECTIONS</a>
              <a href="#bestsellers" onClick={(e) => handleScroll(e, 'bestsellers')} className="text-sm tracking-wider hover:text-[#C9A14A] transition-colors duration-300">BEST SELLERS</a>
              <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="text-sm tracking-wider hover:text-[#C9A14A] transition-colors duration-300">ABOUT</a>
              <a href="#lookbook" onClick={(e) => handleScroll(e, 'lookbook')} className="text-sm tracking-wider hover:text-[#C9A14A] transition-colors duration-300">LOOKBOOK</a>
            </div>

            {/* Icons */}
            <div className="hidden md:flex items-center space-x-6">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="hover:text-[#C9A14A] transition-colors duration-300"
                onClick={() => setIsSearchOpen(true)}
              >
                <Search className="w-5 h-5" />
              </motion.button>
              <div className="relative group flex items-center h-full">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className={`hover:text-[#C9A14A] transition-colors duration-300 py-4 ${userInfo ? 'text-[#C9A14A]' : ''}`}
                  onClick={() => !userInfo && setIsAuthOpen(true)}
                >
                  <User className="w-5 h-5" />
                </motion.button>

                {userInfo && (
                  <div className="absolute top-full right-0 w-64 bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden text-[#282c3f]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <div className="px-5 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                      <p className="text-[15px] font-bold text-gray-900">Hello {userInfo.name?.split(' ')[0]}</p>
                      <p className="text-[13px] text-gray-500 mt-0.5">{userInfo.phone || userInfo.email || '7984723040'}</p>
                    </div>

                    <div className="py-2 border-b border-gray-100">
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Orders
                      </button>
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Wishlist
                      </button>
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Gift Cards
                      </button>
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Contact Us
                      </button>
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal flex items-center gap-2">
                        Velora Insider <span className="bg-[#ff3f6c] text-white text-[10px] font-bold px-1.5 py-0.5 rounded italic">New</span>
                      </button>
                    </div>

                    <div className="py-2 border-b border-gray-100">
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Velora Credit
                      </button>
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Coupons
                      </button>
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Saved Cards
                      </button>
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Saved VPA
                      </button>
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Saved Addresses
                      </button>
                    </div>

                    <div className="py-2">
                      <button className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal">
                        Edit Profile
                      </button>
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-5 py-1.5 text-[14px] hover:font-bold transition-all font-normal"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="hover:text-[#C9A14A] transition-colors duration-300 relative"
                onClick={() => setIsWishlistOpen(true)}
              >
                <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-red-400 text-red-400' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-400 text-white text-[8px] w-3 h-3 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="relative hover:text-[#C9A14A] transition-colors duration-300"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-[#C9A14A] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-black/5"
            >
              <div className="px-6 py-6 space-y-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                {userInfo && (
                  <div className="pb-4 mb-4 border-b border-black/5">
                    <p className="text-xs uppercase tracking-widest text-[#C9A14A] font-semibold mb-1">Welcome,</p>
                    <p className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>{userInfo.name}</p>
                  </div>
                )}
                <a href="#collections" onClick={(e) => handleScroll(e, 'collections')} className="block text-sm tracking-wider hover:text-[#C9A14A] transition-colors duration-300">COLLECTIONS</a>
                <a href="#bestsellers" onClick={(e) => handleScroll(e, 'bestsellers')} className="block text-sm tracking-wider hover:text-[#C9A14A] transition-colors duration-300">BEST SELLERS</a>
                <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="block text-sm tracking-wider hover:text-[#C9A14A] transition-colors duration-300">ABOUT</a>
                <a href="#lookbook" onClick={(e) => handleScroll(e, 'lookbook')} className="block text-sm tracking-wider hover:text-[#C9A14A] transition-colors duration-300">LOOKBOOK</a>
                {userInfo && (
                  <button onClick={handleLogout} className="block w-full text-left text-sm tracking-wider hover:text-red-500 transition-colors duration-300 pt-4 mt-4 border-t border-black/5">LOGOUT</button>
                )}
                <div className="flex items-center space-x-6 pt-4 border-t border-black/5">
                  <button onClick={() => setIsSearchOpen(true)} className="hover:text-[#C9A14A] transition-colors duration-300">
                    <Search className="w-5 h-5" />
                  </button>
                  {!userInfo && (
                    <button onClick={() => setIsAuthOpen(true)} className="hover:text-[#C9A14A] transition-colors duration-300">
                      <User className="w-5 h-5" />
                    </button>
                  )}
                  <button onClick={() => setIsWishlistOpen(true)} className="hover:text-[#C9A14A] transition-colors duration-300 relative">
                    <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-red-400 text-red-400' : ''}`} />
                    {wishlist.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-400 text-white text-[8px] w-3 h-3 rounded-full flex items-center justify-center">
                        {wishlist.length}
                      </span>
                    )}
                  </button>
                  <button onClick={() => setIsCartOpen(true)} className="relative hover:text-[#C9A14A] transition-colors duration-300">
                    <ShoppingBag className="w-5 h-5" />
                    <span className="absolute -top-2 -right-2 bg-[#C9A14A] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AuthDialog 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)}
        onSuccess={() => window.dispatchEvent(new Event('storage'))}
      />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistDrawer isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <SearchDialog isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
