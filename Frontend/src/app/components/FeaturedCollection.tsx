import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';

interface Product {
  _id: string;
  name: string;
  category: string;
  images: string[];
}

interface Collection {
  id: string;
  title: string;
  image: string;
}

// Mock data will be used if no categories are found in products
const fallbackCollections = [
  {
    id: '1',
    title: 'Dresses',
    image: 'https://images.unsplash.com/photo-1752794966299-1fd0ccade152?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBkZXNpZ25lciUyMGRyZXNzJTIwYm91dGlxdWV8ZW58MXx8fHwxNzc0NzA0ODM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  // ...
];

export function FeaturedCollection() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const data = await api.getProducts();
        if (data && data.products) {
          const prods: Product[] = data.products;
          // Extract unique categories and one image from each
          const categoryMap = new Map();
          prods.forEach(p => {
            if (!categoryMap.has(p.category)) {
              categoryMap.set(p.category, p.images[0]);
            }
          });
          const dynamicCollections = Array.from(categoryMap.entries()).map(([title, image]) => ({
            id: title,
            title,
            image
          }));
          setCollections(dynamicCollections.length > 0 ? dynamicCollections : fallbackCollections);
        }
      } catch (error) {
        console.error('Error fetching collections:', error);
        setCollections(fallbackCollections);
      }
    };
    fetchCollections();
  }, []);
  return (
    <section id="collections" className="py-24 px-6 lg:px-8 bg-[#F5F1E9]">
      <div className="max-w-7xl mx-auto">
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
            Featured Collections
          </h2>
          <p 
            className="text-gray-600 tracking-wider"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', letterSpacing: '0.15em' }}
          >
            DISCOVER YOUR PERFECT STYLE
          </p>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => navigate(`/category/${collection.title}`)}
            >
              <div className="relative overflow-hidden bg-white rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  className="aspect-[3/4] overflow-hidden"
                >
                  <ImageWithFallback
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="p-6 text-center">
                  <h3 
                    className="tracking-wider group-hover:text-[#C9A14A] transition-colors duration-300"
                    style={{ 
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.5rem'
                    }}
                  >
                    {collection.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
