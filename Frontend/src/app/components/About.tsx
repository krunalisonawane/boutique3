import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-8 bg-[#F5F1E9]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 
            className="mb-8"
            style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 400
            }}
          >
            Our Story
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          <p className="text-gray-700 leading-relaxed text-lg">
            At Velora Boutique, we believe that fashion is more than just clothing—it's an expression 
            of your unique identity and refined taste. Since our inception, we have been dedicated to 
            curating the finest collection of designer wear that embodies timeless elegance and 
            contemporary sophistication.
          </p>
          
          <p className="text-gray-700 leading-relaxed text-lg">
            Each piece in our collection is carefully selected for its exceptional craftsmanship, 
            luxurious fabrics, and attention to detail. We work with the world's most talented 
            designers who share our passion for creating garments that make you feel confident, 
            elegant, and absolutely beautiful.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg">
            Our commitment extends beyond fashion—we're devoted to providing an unparalleled 
            shopping experience where luxury meets personalized service, making every customer 
            feel truly special.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          <div className="text-center">
            <div 
              className="mb-2"
              style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.5rem',
                color: '#C9A14A'
              }}
            >
              10+
            </div>
            <p 
              className="text-gray-600 tracking-wider"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', letterSpacing: '0.1em' }}
            >
              YEARS OF EXCELLENCE
            </p>
          </div>

          <div className="text-center">
            <div 
              className="mb-2"
              style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.5rem',
                color: '#C9A14A'
              }}
            >
              50K+
            </div>
            <p 
              className="text-gray-600 tracking-wider"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', letterSpacing: '0.1em' }}
            >
              HAPPY CUSTOMERS
            </p>
          </div>

          <div className="text-center">
            <div 
              className="mb-2"
              style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.5rem',
                color: '#C9A14A'
              }}
            >
              100%
            </div>
            <p 
              className="text-gray-600 tracking-wider"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', letterSpacing: '0.1em' }}
            >
              PREMIUM QUALITY
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
