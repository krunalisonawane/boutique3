import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Clock, Phone } from 'lucide-react';
import { useState } from 'react';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const storeLocations = [
  {
    id: 1,
    city: 'New York',
    address: '595 Madison Avenue',
    district: 'Upper East Side',
    hours: 'Mon - Sat: 10AM - 8PM',
    phone: '+1 (212) 555-0198',
    image: 'https://images.unsplash.com/photo-1759323321196-2813db509285?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwYm91dGlxdWUlMjBzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzc0NzA1NTk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 2,
    city: 'Paris',
    address: '32 Avenue Montaigne',
    district: '8th Arrondissement',
    hours: 'Mon - Sat: 11AM - 7PM',
    phone: '+33 1 42 56 78 90',
    image: 'https://images.unsplash.com/photo-1774110101478-bb066db7ccf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoLWVuZCUyMGZhc2hpb24lMjBzdG9yZSUyMG1pbmltYWxpc3QlMjBkaXNwbGF5fGVufDF8fHx8MTc3NDcwNTU5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 3,
    city: 'Milan',
    address: 'Via Montenapoleone 8',
    district: 'Fashion District',
    hours: 'Mon - Sat: 10AM - 7PM',
    phone: '+39 02 7600 1234',
    image: 'https://images.unsplash.com/photo-1752794966299-1fd0ccade152?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBzaG9wcGluZyUyMGRlc2lnbmVyJTIwY2xvdGhlc3xlbnwxfHx8fDE3NzQ3MDU1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function Lookbook() {
  const navigate = useNavigate();

  const handleLookbookClick = async (city: string) => {
    try {
      // Map cities to categories for lookbook vibe
      const categoryMap: Record<string, string> = {
        'New York': 'Casual',
        'Paris': 'Dresses',
        'Milan': 'Party'
      };
      
      const data = await api.getProducts({ category: categoryMap[city] || 'Dresses', pageNumber: 1 });
      if (data.products && data.products.length > 0) {
        navigate(`/product/${data.products[0]._id}`);
      }
    } catch (error) {
      console.error('Lookbook fetch error:', error);
    }
  };



  return (
    <section id="lookbook" className="py-24 px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 
            className="mb-4"
            style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 400
            }}
          >
            Visit Our Boutiques
          </h2>
          <p 
            className="text-gray-600 tracking-wider max-w-2xl mx-auto"
            style={{ 
              fontFamily: 'Inter, sans-serif', 
              fontSize: '0.95rem', 
              letterSpacing: '0.15em',
              lineHeight: 1.8
            }}
          >
            EXPERIENCE LUXURY IN PERSON AT OUR EXCLUSIVE LOCATIONS
          </p>
        </motion.div>

        {/* Store Locations */}
        <div className="space-y-12">
          {storeLocations.map((store, index) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group"
            >
              <div className={`grid md:grid-cols-2 gap-0 overflow-hidden ${
                index % 2 === 0 ? '' : 'md:grid-flow-dense'
              }`}>
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.6 }}
                  className={`relative h-[400px] md:h-[500px] overflow-hidden cursor-pointer ${
                    index % 2 === 0 ? '' : 'md:col-start-2'
                  }`}
                  onClick={() => handleLookbookClick(store.city)}
                >
                  <ImageWithFallback
                    src={store.image}
                    alt={`${store.city} Boutique`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* City Label */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute bottom-8 left-8"
                  >
                    <h3 
                      className="text-white mb-1"
                      style={{ 
                        fontFamily: 'Playfair Display, serif',
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        fontWeight: 400
                      }}
                    >
                      {store.city}
                    </h3>
                    <p 
                      className="text-white/80 tracking-wider"
                      style={{ 
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.875rem',
                        letterSpacing: '0.2em'
                      }}
                    >
                      {store.district}
                    </p>
                  </motion.div>
                </motion.div>

                {/* Store Details */}
                <div className={`bg-[#F5F1E9] flex items-center justify-center p-12 md:p-16 ${
                  index % 2 === 0 ? '' : 'md:col-start-1 md:row-start-1'
                }`}>
                  <div className="max-w-md">
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="space-y-8"
                    >
                      {/* Address */}
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#C9A14A]/10 flex-shrink-0 mt-1">
                          <MapPin className="w-5 h-5 text-[#C9A14A]" />
                        </div>
                        <div>
                          <h4 
                            className="mb-2"
                            style={{ 
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '0.75rem',
                              letterSpacing: '0.15em',
                              fontWeight: 600
                            }}
                          >
                            ADDRESS
                          </h4>
                          <p 
                            style={{ 
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '1rem',
                              lineHeight: 1.6,
                              color: '#333'
                            }}
                          >
                            {store.address}
                          </p>
                        </div>
                      </div>

                      {/* Hours */}
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#C9A14A]/10 flex-shrink-0 mt-1">
                          <Clock className="w-5 h-5 text-[#C9A14A]" />
                        </div>
                        <div>
                          <h4 
                            className="mb-2"
                            style={{ 
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '0.75rem',
                              letterSpacing: '0.15em',
                              fontWeight: 600
                            }}
                          >
                            OPENING HOURS
                          </h4>
                          <p 
                            style={{ 
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '1rem',
                              color: '#333'
                            }}
                          >
                            {store.hours}
                          </p>
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#C9A14A]/10 flex-shrink-0 mt-1">
                          <Phone className="w-5 h-5 text-[#C9A14A]" />
                        </div>
                        <div>
                          <h4 
                            className="mb-2"
                            style={{ 
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '0.75rem',
                              letterSpacing: '0.15em',
                              fontWeight: 600
                            }}
                          >
                            CONTACT
                          </h4>
                          <p 
                            style={{ 
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '1rem',
                              color: '#333'
                            }}
                          >
                            {store.phone}
                          </p>
                        </div>
                      </div>

                      {/* Book Appointment Button */}
                      <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: '#C9A14A' }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-black text-white py-4 mt-6 hover:bg-[#C9A14A] transition-colors duration-300"
                        style={{ 
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.875rem',
                          letterSpacing: '0.15em',
                          fontWeight: 500
                        }}
                      >
                        BOOK APPOINTMENT
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-20 pt-16 border-t border-gray-200"
        >
          <h3 
            className="mb-4"
            style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: 400
            }}
          >
            Private Shopping Experience
          </h3>
          <p 
            className="text-gray-600 mb-8 max-w-xl mx-auto"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.95rem',
              lineHeight: 1.8
            }}
          >
            Book an exclusive one-on-one consultation with our style experts
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-black text-black px-12 py-4 hover:bg-black hover:text-white transition-all duration-300"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.875rem',
              letterSpacing: '0.15em',
              fontWeight: 500
            }}
          >
            SCHEDULE CONSULTATION
          </motion.button>
        </motion.div>
      </div>

    </section>
  );
}
