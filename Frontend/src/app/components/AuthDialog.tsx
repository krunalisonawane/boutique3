import { User, Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from '../api';

interface AuthDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function AuthDialog({ isOpen, onClose, onSuccess }: AuthDialogProps) {
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
    storeName: '',
    contactNumber: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      if (activeTab === 'login') {
        await api.login({ email: formData.email, password: formData.password });
      } else {
        await api.register(formData);
      }
      window.dispatchEvent(new Event('storage'));
      onSuccess?.();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setError('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white p-0 overflow-hidden border-black/5">
        <div className="relative h-32 bg-black flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200')] bg-cover bg-center" />
          <div className="relative z-10 text-center">
            <h2 className="text-2xl tracking-[0.2em] font-medium text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="text-[#C9A14A]">VELORA</span> BOUTIQUE
            </h2>
            <p className="text-[10px] tracking-[0.4em] text-white/60 mt-2 uppercase">EST. 2024</p>
          </div>
        </div>

        <div className="p-8">
          <Tabs defaultValue="login" className="w-full" onValueChange={handleTabChange}>
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-gray-50/50 p-1 border border-black/5 rounded-xl">
              <TabsTrigger 
                value="login" 
                className="text-xs font-medium tracking-widest uppercase transition-all duration-300 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-black rounded-lg py-2"
              >
                Login
              </TabsTrigger>
              <TabsTrigger 
                value="register" 
                className="text-xs font-medium tracking-widest uppercase transition-all duration-300 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-black rounded-lg py-2"
              >
                Sign Up
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
              >
                <form onSubmit={handleSubmit} className="space-y-4">
                  {activeTab === 'register' && (
                    <>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium ml-1">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input 
                            type="text" 
                            placeholder="John Doe" 
                            className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-black/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#C9A14A] text-sm transition-all"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium ml-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-black/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#C9A14A] text-sm transition-all"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center ml-1">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">Password</label>
                      {activeTab === 'login' && (
                        <button type="button" className="text-[9px] uppercase tracking-widest text-[#C9A14A] hover:text-[#B08A3D] font-semibold transition-colors">
                          Forgot?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••" 
                        className="w-full pl-10 pr-12 py-3 bg-gray-50/50 border border-black/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#C9A14A] text-sm transition-all"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {activeTab === 'register' && (
                    <>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium ml-1">Join As</label>
                        <select
                          className="w-full pl-4 pr-4 py-3 bg-gray-50/50 border border-black/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#C9A14A] text-sm transition-all"
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        >
                          <option value="user">Customer</option>
                          <option value="seller">Seller / Designer</option>
                        </select>
                      </div>

                      {formData.role === 'seller' && (
                        <>
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium ml-1">Store Name</label>
                            <input
                              type="text"
                              placeholder="Velora Studio"
                              className="w-full px-4 py-3 bg-gray-50/50 border border-black/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#C9A14A] text-sm transition-all"
                              required
                              value={formData.storeName}
                              onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-medium ml-1">Contact Number</label>
                            <input
                              type="text"
                              placeholder="+91 98765 43210"
                              className="w-full px-4 py-3 bg-gray-50/50 border border-black/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#C9A14A] text-sm transition-all"
                              value={formData.contactNumber}
                              onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                            />
                          </div>
                        </>
                      )}
                    </>
                  )}

                  {error && (
                    <p className="text-red-500 text-xs mt-1 text-center">{error}</p>
                  )}

                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-black text-white py-4 text-xs font-medium tracking-widest hover:bg-black/90 transition-all duration-300 transform active:scale-[0.98] uppercase rounded-xl mt-4 flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[#C9A14A]" />
                    ) : (
                      activeTab === 'login' ? 'Sign In' : 'Create Account'
                    )}
                  </button>
                </form>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 text-center">
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                By continuing, you agree to our <span className="text-black/60 font-medium hover:text-black transition-colors cursor-pointer">Terms</span> & <span className="text-black/60 font-medium hover:text-black transition-colors cursor-pointer">Privacy Policy</span>
              </p>
            </div>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
