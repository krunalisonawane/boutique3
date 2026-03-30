import { Search, X, Loader2 } from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from './ui/dialog';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from '../api';

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchDialog({ isOpen, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResults = async () => {
      if (query.trim().length > 1) {
        setIsLoading(true);
        try {
          const data = await api.getProducts({ search: query });
          setResults(data.products || []);
        } catch (error) {
          console.error('Search error:', error);
          setResults([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        setResults([]);
      }
    };

    const timer = setTimeout(fetchResults, 400);
    return () => clearTimeout(timer);
  }, [query]);

  const handleProductClick = (item: any) => {
    onClose();
    navigate(`/product/${item._id}`);
  };

  const fallback = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop';

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-2xl bg-white/95 backdrop-blur-xl border-black/5 p-0 overflow-hidden">
          <DialogHeader className="p-6 border-b border-black/5">
            <div className="relative">
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                autoFocus
                className="w-full bg-transparent pl-10 pr-4 py-2 text-lg focus:outline-none placeholder:text-gray-300 tracking-tight"
                placeholder="Search Velora Boutique..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {isLoading && (
                <Loader2 className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C9A14A] animate-spin" />
              )}
            </div>
          </DialogHeader>

          <div className="max-h-[60vh] overflow-y-auto p-6">
            <AnimatePresence mode="wait">
              {query.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-[10px] tracking-[0.2em] font-medium text-gray-400 uppercase mb-4">
                      Popular Searches
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {['Evening Gowns', 'Ethnic', 'Casual', 'Party'].map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setQuery(tag)}
                          className="px-4 py-2 bg-gray-50 hover:bg-black hover:text-white transition-all text-xs border border-black/5 rounded-full"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {results.length > 0 ? (
                    results.map((item) => (
                      <div
                        key={item._id}
                        onClick={() => handleProductClick(item)}
                        className="flex gap-4 p-2 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group"
                      >
                        <div className="w-16 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-black/5">
                          <img
                            src={item.images?.[0] || fallback}
                            alt={item.name}
                            className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500"
                            onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                          <p className="text-[10px] tracking-widest text-[#C9A14A] font-semibold mb-1 uppercase">{item.category}</p>
                          <h4 className="text-sm font-medium text-gray-900 tracking-tight">{item.name}</h4>
                          <p className="text-sm text-gray-500">₹{item.price?.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center text-gray-300 group-hover:text-[#C9A14A] transition-colors">
                          <span className="text-xs tracking-widest">VIEW →</span>
                        </div>
                      </div>
                    ))
                  ) : !isLoading && (
                    <div className="text-center py-12">
                      <p className="text-sm text-gray-400">No results found for "{query}"</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </DialogContent>
      </Dialog>

    </>
  );
}
