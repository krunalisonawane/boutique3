import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, ChevronRight, X, Heart, Eye, Filter } from 'lucide-react';
import { api } from '../api';
import { useWishlist } from '../context/WishlistContext';
import { QuickViewModal } from '../components/QuickViewModal';

export function CollectionPage() {
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Data State
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // UI State
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);

  // Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<string>('newest'); // 'newest', 'price_asc', 'price_desc', 'best_seller'

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchCollection = async () => {
      try {
        setLoading(true);
        // Fetch a large page size to handle client-side filtering effectively
        const data = await api.getProducts({ pageNumber: 1, pageSize: 200 });
        if (data && data.products) {
          // Normalize some mock sizes/colors if backend data doesn't provide them initially
          const normalized = data.products.map((p: any) => ({
            ...p,
            sizes: p.sizes?.length ? p.sizes : ['XS', 'S', 'M', 'L', 'XL'],
            colors: p.colors?.length ? p.colors : ['Black', 'Navy', 'White', 'Beige'],
          }));
          setAllProducts(normalized);

          // Dynamic Max Price
          const maxP = Math.max(...normalized.map((p: any) => p.price), 50000);
          setPriceRange([0, Math.ceil(maxP / 1000) * 1000]);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load collection');
      } finally {
        setLoading(false);
      }
    };
    fetchCollection();
  }, []);

  // Compute derived filter options from all products
  const availableCategories = useMemo(() => Array.from(new Set(allProducts.map(p => p.category).filter(Boolean))), [allProducts]);
  const availableColors = useMemo(() => Array.from(new Set(allProducts.flatMap(p => p.colors || []))), [allProducts]);
  const availableSizes = useMemo(() => Array.from(new Set(allProducts.flatMap(p => p.sizes || []))), [allProducts]);
  const globalMaxPrice = useMemo(() => Math.ceil(Math.max(...allProducts.map(p => p.price || 0), 10000) / 1000) * 1000, [allProducts]);

  // Apply filters and sorting
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q));
    }

    // Category
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    // Colors
    if (selectedColors.length > 0) {
      result = result.filter(p => p.colors?.some((c: string) => selectedColors.includes(c)));
    }

    // Sizes
    if (selectedSizes.length > 0) {
      result = result.filter(p => p.sizes?.some((s: string) => selectedSizes.includes(s)));
    }

    // Stock
    if (inStockOnly) {
      result = result.filter(p => p.stock > 0);
    }

    // Price
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sorting
    switch (sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'featured':
        // Mock featured sort: higher rating first
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
    }

    return result;
  }, [allProducts, searchQuery, selectedCategories, selectedColors, selectedSizes, inStockOnly, priceRange, sortBy]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev => prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]);
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedColors([]);
    setSelectedSizes([]);
    setSearchQuery('');
    setInStockOnly(false);
    setPriceRange([0, globalMaxPrice]);
  };

  const FilterSidebar = () => (
    <div className="space-y-8" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="flex items-center justify-between pb-4 border-b">
        <h3 className="text-lg font-semibold tracking-widest text-[#282c3f]">FILTERS</h3>
        <button onClick={clearFilters} className="text-xs text-[#ff3f6c] font-bold hover:underline">CLEAR ALL</button>
      </div>

      {availableCategories.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-semibold text-sm tracking-wider uppercase">Category</h4>
          <div className="space-y-2">
            {availableCategories.map(cat => (
              <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                  className="w-4 h-4 text-[#ff3f6c] bg-gray-100 border-gray-300 rounded focus:ring-[#ff3f6c] cursor-pointer" 
                />
                <span className="text-sm text-gray-700 group-hover:text-black transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h4 className="font-semibold text-sm tracking-wider uppercase">Price Range</h4>
        <div className="px-2">
          <input
            type="range"
            min={0}
            max={globalMaxPrice}
            step={500}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#ff3f6c]"
          />
          <div className="flex justify-between mt-3 text-xs text-gray-500 font-medium">
            <span>₹{priceRange[0]}</span>
            <span className="text-black font-bold">Up to ₹{priceRange[1]}</span>
          </div>
        </div>
      </div>

      {availableColors.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-semibold text-sm tracking-wider uppercase">Colors</h4>
          <div className="flex flex-wrap gap-2">
            {availableColors.map(color => (
              <button
                key={color}
                onClick={() => toggleColor(color)}
                className={`w-8 h-8 rounded-full border-2 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-black transition-transform hover:scale-110 ${selectedColors.includes(color) ? 'border-gray-900 shadow-md scale-110' : 'border-transparent shadow-sm'}`}
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
          </div>
        </div>
      )}

      {availableSizes.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-semibold text-sm tracking-wider uppercase">Sizes</h4>
          <div className="flex flex-wrap gap-2">
            {availableSizes.map(size => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={`w-10 h-10 text-xs font-semibold flex items-center justify-center border transition-all ${
                  selectedSizes.includes(size) ? 'bg-[#ff3f6c] text-white border-[#ff3f6c] shadow-sm' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="pt-4 border-t">
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-sm font-medium tracking-wider text-gray-800">Show In Stock Only</span>
          <div className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${inStockOnly ? 'bg-[#C9A14A]' : 'bg-gray-200'}`}>
            <input type="checkbox" className="sr-only" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${inStockOnly ? 'translate-x-6' : 'translate-x-1'}`} />
          </div>
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-[80px] bg-white">
      {/* Top Banner */}
      <div className="relative h-64 md:h-80 w-full flex items-center justify-center bg-gray-900 border-b overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1761637986331-39a8748dd84a?auto=format&fit=crop&q=80&w=2000" 
          alt="Spring Collection 2026" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 parallax" 
          style={{ objectPosition: 'center 30%' }}
        />
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-white text-4xl md:text-6xl mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Spring Collection 2026
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 tracking-[0.3em] text-sm md:text-base font-light uppercase"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            A Symphony of Elegance
          </motion.p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb & Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <nav className="flex items-center text-sm text-gray-500 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
            <Link to="/" className="hover:text-black transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4 mx-2 text-gray-300" />
            <span className="text-black font-bold">Spring Collection 2026</span>
          </nav>

          <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">
            <button 
              className="md:hidden flex items-center space-x-2 text-sm font-semibold border px-4 py-2 hover:bg-gray-50 uppercase tracking-widest"
              onClick={() => setIsMobileFiltersOpen(true)}
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>

            <div className="flex items-center space-x-3 text-sm">
              <span className="text-gray-500 font-semibold uppercase tracking-widest hidden md:inline">Sort By:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border-b border-gray-300 py-2 pl-2 pr-8 focus:outline-none focus:border-black bg-transparent font-medium cursor-pointer uppercase tracking-widest text-[#C9A14A]"
              >
                <option value="newest">New Arrivals</option>
                <option value="featured">Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-12 relative w-full">
          {/* Desktop Filters Sidebar */}
          <div className="hidden md:block w-64 flex-shrink-0 sticky top-28">
            <div className="relative mb-8 group">
              <Search className="absolute left-0 top-3 border-none w-5 h-5 text-gray-400 group-focus-within:text-[#C9A14A] transition-colors" />
              <input
                type="text"
                placeholder="Search collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border-b border-gray-200 py-3 pl-8 pr-4 focus:outline-none focus:border-[#C9A14A] bg-transparent text-sm placeholder-gray-400 font-medium tracking-wide transition-colors"
              />
            </div>
            {FilterSidebar()}
          </div>

          {/* Product Grid Area */}
          <div className="flex-1 w-full min-w-0">
            {/* Active Filters Display */}
            <div className="flex flex-wrap gap-2 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              {selectedCategories.map(cat => (
                <span key={cat} className="inline-flex items-center px-3 py-1 rounded bg-gray-100 text-xs font-semibold text-gray-700">
                  {cat} <X className="w-3 h-3 ml-2 cursor-pointer hover:text-red-500" onClick={() => toggleCategory(cat)} />
                </span>
              ))}
              {selectedColors.map(color => (
                <span key={color} className="inline-flex items-center px-3 py-1 rounded bg-gray-100 text-xs font-semibold text-gray-700">
                  {color} <X className="w-3 h-3 ml-2 cursor-pointer hover:text-red-500" onClick={() => toggleColor(color)} />
                </span>
              ))}
              {selectedSizes.map(size => (
                <span key={size} className="inline-flex items-center px-3 py-1 rounded bg-gray-100 text-xs font-semibold text-gray-700">
                  Size {size} <X className="w-3 h-3 ml-2 cursor-pointer hover:text-red-500" onClick={() => toggleSize(size)} />
                </span>
              ))}
              {(selectedCategories.length > 0 || selectedColors.length > 0 || selectedSizes.length > 0 || searchQuery) && (
                <button onClick={clearFilters} className="text-xs text-[#ff3f6c] font-bold hover:underline ml-2">Clear All</button>
              )}
            </div>

            <div className="mb-4 text-sm text-gray-500 font-medium uppercase tracking-widest pl-1">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} Found
            </div>

            {loading ? (
              <div className="flex items-center justify-center min-h-[40vh]">
                <div className="w-8 h-8 border-4 border-[#C9A14A] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.div
                      layout
                      key={product._id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="group flex flex-col"
                    >
                      <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-gray-50">
                        <img
                          src={product.images?.[0] || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop'}
                          alt={product.name}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Alternate Image on Hover if available */}
                        {product.images?.length > 1 && (
                          <img
                            src={product.images[1]}
                            alt={`${product.name} alternate`}
                            className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                          />
                        )}

                        {/* Top Left Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          {product.stock === 0 && (
                            <span className="bg-white/90 backdrop-blur text-black text-[10px] font-bold px-2 py-1 uppercase tracking-widest shadow-sm">Sold Out</span>
                          )}
                          {(product.rating && product.rating > 4.5) ? (
                            <span className="bg-[#C9A14A]/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest shadow-sm">Choice</span>
                          ) : null}
                        </div>

                        {/* Top Right Actions */}
                        <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                          <button
                            onClick={(e) => { e.preventDefault(); toggleWishlist({ id: product._id, name: product.name, price: product.price, image: product.images?.[0] }); }}
                            className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#ff3f6c] hover:text-white transition-colors"
                          >
                            <Heart className={`w-4 h-4 ${isInWishlist(product._id) ? 'fill-[#ff3f6c] text-[#ff3f6c]' : ''}`} />
                          </button>
                        </div>

                        {/* Bottom Quick Actions Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-black/60 to-transparent">
                          <button
                            onClick={() => setQuickViewProduct(product)}
                            className="w-full bg-white text-black py-2.5 text-xs font-bold tracking-widest uppercase hover:bg-black hover:text-white transition-colors shadow-lg flex items-center justify-center gap-2"
                          >
                            <Eye className="w-4 h-4" /> Quick View
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col flex-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold mb-1 truncate block">
                          {product.category || 'Apparel'}
                        </span>
                        <Link to={`/product/${product._id}`} className="text-sm text-gray-900 group-hover:underline line-clamp-2 leading-snug font-medium mb-1">
                          {product.name}
                        </Link>
                        <div className="mt-auto pt-2 flex items-center justify-between">
                          <span className="text-sm font-bold text-black" style={{ fontFamily: 'Playfair Display, serif' }}>
                            ₹{product.price?.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Search className="w-12 h-12 text-gray-300 mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No matching products</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters or search query to find what you're looking for.</p>
                <button 
                  onClick={clearFilters}
                  className="px-6 py-2 bg-black text-white text-sm font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[60] md:hidden"
              onClick={() => setIsMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 w-[85vw] max-w-sm bg-white z-[70] shadow-2xl flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between p-5 border-b bg-gray-50">
                <h2 className="text-lg font-bold tracking-widest text-[#282c3f]">FILTERS</h2>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 -mr-2 text-gray-500 hover:text-black hover:bg-gray-200 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <div className="relative mb-6">
                  <Search className="absolute left-0 top-2.5 border-none w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full border-b border-gray-200 py-2.5 pl-8 pr-4 focus:outline-none focus:border-black bg-transparent text-sm placeholder-gray-400 font-medium tracking-wide"
                  />
                </div>
                {FilterSidebar()}
              </div>
              <div className="p-5 border-t bg-gray-50 flex gap-4">
                <button 
                  onClick={clearFilters}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 tracking-widest text-xs font-bold uppercase cursor-pointer bg-white hover:bg-gray-100 transition-colors"
                >
                  Clear
                </button>
                <button 
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="flex-1 py-3 bg-[#ff3f6c] text-white tracking-widest text-xs font-bold uppercase cursor-pointer hover:bg-[#e63560] transition-colors shadow-md"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <QuickViewModal
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
        onViewDetails={() => navigate(`/product/${quickViewProduct?._id}`)}
      />
    </div>
  );
}
