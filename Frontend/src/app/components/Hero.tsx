import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1761637986331-39a8748dd84a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwbW9kZWwlMjBlbGVnYW50JTIwZHJlc3N8ZW58MXx8fHwxNzc0NjIyODY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1770235623084-7fde436a781d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBsdXh1cnklMjBmYXNoaW9uJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3NDcwNTE3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1732209989369-d827dc6e3f2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwZWRpdG9yaWFsJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQ3MDU0MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1762605135012-56a59a059e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBib3V0aXF1ZSUyMGZhc2hpb24lMjBtb2RlbCUyMGVkaXRvcmlhbHxlbnwxfHx8fDE3NzQ3MDUxODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1623609163915-d21853ad7d0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmFzaGlvbiUyMG1vZGVsJTIwbWluaW1hbCUyMGJsYWNrJTIwZHJlc3N8ZW58MXx8fHwxNzc0NzA1NDIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  }
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Continuous rotation with overlap (starts next transition before current ends)
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500); // 4.5s display time per image

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Film Grain Overlay */}
      <div 
        className="absolute inset-0 z-30 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Continuous Image Slideshow with Overlapping Transitions */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          {heroSlides.map((slide, index) => (
            index === currentSlide && (
              <motion.div
                key={slide.id}
                initial={{ 
                  opacity: 0,
                  scale: 1,
                  filter: 'blur(8px)'
                }}
                animate={{ 
                  opacity: 1,
                  scale: 1.08,
                  filter: 'blur(0px)'
                }}
                exit={{ 
                  opacity: 0,
                  scale: 1.12,
                  filter: 'blur(4px)'
                }}
                transition={{
                  opacity: { duration: 1.8, ease: [0.43, 0.13, 0.23, 0.96] },
                  scale: { duration: 6, ease: 'linear' },
                  filter: { duration: 1.5, ease: 'easeInOut' }
                }}
                className="absolute inset-0 will-change-transform"
                style={{ 
                  transformOrigin: 'center center',
                }}
              >
                <ImageWithFallback
                  src={slide.image}
                  alt="Luxury Fashion"
                  className="w-full h-full object-cover"
                  style={{ 
                    willChange: 'transform',
                  }}
                />
                {/* Dynamic Gradient Overlay */}
                <div 
                  className="absolute inset-0" 
                  style={{
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.5) 100%)'
                  }}
                />
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      {/* Hero Content */}
      <div className="relative h-full flex flex-col items-center justify-center z-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="text-center"
        >
          {/* Main Heading */}
          <h1 
            className="text-white mb-3 tracking-wider"
            style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
              fontWeight: 400,
              lineHeight: 1.15,
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3)'
            }}
          >
            Elegant. Timeless. You.
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-white/90 mb-12 tracking-widest"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(0.75rem, 1.5vw, 0.95rem)',
              letterSpacing: '0.35em',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
            }}
          >
            SPRING COLLECTION 2026
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            <motion.button
              onClick={() => navigate('/collection')}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: '#C9A14A',
                boxShadow: '0 10px 40px rgba(201, 161, 74, 0.3)'
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="relative overflow-hidden bg-white text-black px-14 py-4 tracking-widest group"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.875rem',
                letterSpacing: '0.2em',
                borderRadius: '2px',
                fontWeight: 500
              }}
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                SHOP COLLECTION
              </span>
              <motion.div
                className="absolute inset-0 bg-[#C9A14A]"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="flex flex-col items-center space-y-2"
          >
            <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/60 to-transparent" />
            <span 
              className="text-white/70 tracking-widest text-xs"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.2em',
                writingMode: 'vertical-rl',
                textOrientation: 'mixed'
              }}
            >
              SCROLL
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-8 right-8 z-30 flex flex-col space-y-3">
        {heroSlides.map((slide, index) => (
          <motion.div
            key={slide.id}
            className="relative"
          >
            <div className={`w-[2px] transition-all duration-500 ${
              index === currentSlide 
                ? 'h-16 bg-[#C9A14A]' 
                : 'h-8 bg-white/30'
            }`} />
            {index === currentSlide && (
              <motion.div
                className="absolute top-0 left-0 w-[2px] bg-white"
                initial={{ height: 0 }}
                animate={{ height: '100%' }}
                transition={{ duration: 4.5, ease: 'linear' }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Elegant Corner Accents */}
      <div className="absolute top-0 left-0 w-24 h-24 border-l-2 border-t-2 border-white/20 z-20" />
      <div className="absolute top-0 right-0 w-24 h-24 border-r-2 border-t-2 border-white/20 z-20" />
      <div className="absolute bottom-0 left-0 w-24 h-24 border-l-2 border-b-2 border-white/20 z-20" />
      <div className="absolute bottom-0 right-0 w-24 h-24 border-r-2 border-b-2 border-white/20 z-20" />
    </section>
  );
}
