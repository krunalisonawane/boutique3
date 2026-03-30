import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    rating: 5,
    text: 'Absolutely stunning collection! The quality is exceptional and the fit is perfect. I received so many compliments at the wedding I attended. Will definitely shop here again!',
    location: 'Mumbai'
  },
  {
    id: 2,
    name: 'Ananya Patel',
    rating: 5,
    text: 'The most elegant pieces I have ever owned. The attention to detail and craftsmanship is beyond compare. This is my go-to boutique for all special occasions.',
    location: 'Delhi'
  },
  {
    id: 3,
    name: 'Riya Kapoor',
    rating: 5,
    text: 'Shopping here is always a delightful experience. The designs are timeless and the customer service is impeccable. Truly a luxury boutique that lives up to its name.',
    location: 'Bangalore'
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 
            className="mb-4"
            style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 400
            }}
          >
            What Our Clients Say
          </h2>
          <p 
            className="text-gray-600 tracking-wider"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', letterSpacing: '0.15em' }}
          >
            TESTIMONIALS
          </p>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="relative">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: index === currentIndex ? 1 : 0,
                display: index === currentIndex ? 'block' : 'none'
              }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Stars */}
              <div className="flex justify-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C9A14A] text-[#C9A14A]" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p 
                className="text-gray-700 leading-relaxed mb-8 text-lg italic"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div>
                <p 
                  className="mb-1"
                  style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem' }}
                >
                  {testimonial.name}
                </p>
                <p 
                  className="text-gray-500 tracking-wider"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem' }}
                >
                  {testimonial.location}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Dots Navigation */}
          <div className="flex justify-center space-x-2 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'w-8 bg-[#C9A14A]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
