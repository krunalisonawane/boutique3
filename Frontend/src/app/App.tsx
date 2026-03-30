import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { CollectionPage } from './pages/CollectionPage';
import { SellerDashboardPage } from './pages/SellerDashboardPage';

export default function App() {
  const location = useLocation();

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="min-h-screen bg-white">
      {/* Loading Animation */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="fixed inset-0 z-50 bg-white flex items-center justify-center pointer-events-none"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ fontFamily: 'Playfair Display, serif' }}
          className="text-4xl tracking-wider"
        >
          <span className="text-[#C9A14A]">VELORA</span> BOUTIQUE
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Home />
            </motion.div>
          } />
          <Route path="/product/:id" element={
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <ProductDetailPage />
            </motion.div>
          } />
          <Route path="/category/:categoryName" element={
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <CategoryPage />
            </motion.div>
          } />
          <Route path="/collection" element={
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <CollectionPage />
            </motion.div>
          } />
          <Route path="/seller/dashboard" element={
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <SellerDashboardPage />
            </motion.div>
          } />
        </Routes>
      </AnimatePresence>
      <Footer />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}
