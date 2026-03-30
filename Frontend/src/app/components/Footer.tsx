import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <footer className="bg-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-4"
              style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                fontWeight: 400
              }}
            >
              Join Our Exclusive Community
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 text-gray-400 tracking-wider"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem' }}
            >
              Subscribe to receive updates on new arrivals, exclusive offers, and style inspiration
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-[#C9A14A] transition-colors duration-300"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-8 py-3 bg-[#C9A14A] text-white rounded-lg hover:bg-[#B89140] transition-colors duration-300"
                style={{ 
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.875rem',
                  letterSpacing: '0.1em'
                }}
              >
                SUBSCRIBE
              </motion.button>
            </motion.form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 
              className="mb-6"
              style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.5rem'
              }}
            >
              <span className="text-[#C9A14A]">VELORA</span> BOUTIQUE
            </h3>
            <p 
              className="text-gray-400 leading-relaxed mb-6"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem' }}
            >
              Curating timeless elegance and contemporary sophistication for the modern woman.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1, color: '#C9A14A' }}
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: '#C9A14A' }}
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: '#C9A14A' }}
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 
              className="mb-6 tracking-wider"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.875rem',
                letterSpacing: '0.15em'
              }}
            >
              QUICK LINKS
            </h4>
            <ul className="space-y-3" style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem' }}>
              <li>
                <a href="#collections" className="text-gray-400 hover:text-[#C9A14A] transition-colors duration-300">
                  Collections
                </a>
              </li>
              <li>
                <a href="#bestsellers" className="text-gray-400 hover:text-[#C9A14A] transition-colors duration-300">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-[#C9A14A] transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#lookbook" className="text-gray-400 hover:text-[#C9A14A] transition-colors duration-300">
                  Lookbook
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 
              className="mb-6 tracking-wider"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.875rem',
                letterSpacing: '0.15em'
              }}
            >
              CUSTOMER SERVICE
            </h4>
            <ul className="space-y-3" style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem' }}>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#C9A14A] transition-colors duration-300">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#C9A14A] transition-colors duration-300">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#C9A14A] transition-colors duration-300">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#C9A14A] transition-colors duration-300">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 
              className="mb-6 tracking-wider"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.875rem',
                letterSpacing: '0.15em'
              }}
            >
              CONTACT
            </h4>
            <ul className="space-y-4" style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem' }}>
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#C9A14A]" />
                <span>123 Fashion Street, Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5 flex-shrink-0 text-[#C9A14A]" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5 flex-shrink-0 text-[#C9A14A]" />
                <span>hello@veloraboutique.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <p 
            className="text-center text-gray-400"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem' }}
          >
            © 2026 Velora Boutique. All rights reserved. Crafted with passion for elegance.
          </p>
        </div>
      </div>
    </footer>
  );
}
