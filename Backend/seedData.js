/**
 * Seed script — run once to populate DB with sample data
 * Usage: node seedData.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

const SAMPLE_IMAGES = {
  Dresses: [
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop',
  ],
  Ethnic: [
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&auto=format&fit=crop',
  ],
  Casual: [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&auto=format&fit=crop',
  ],
  Party: [
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&auto=format&fit=crop',
  ],
  Western: [
    'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=800&auto=format&fit=crop',
  ],
};

const sampleProducts = [
  {
    name: 'Midnight Silk Gown',
    description: 'An exquisite midnight-blue silk gown with a flowing train and delicate lace detailing at the neckline. Perfect for formal evenings and galas.',
    price: 12999,
    category: 'Dresses',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Midnight Blue', 'Ivory', 'Burgundy'],
    images: SAMPLE_IMAGES.Dresses,
    stock: 15,
  },
  {
    name: 'Royal Embroidered Lehenga',
    description: 'Hand-crafted lehenga with intricate zardozi embroidery on pure georgette. Comes with a matching blouse and dupatta in rich jewel tones.',
    price: 24999,
    category: 'Ethnic',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ruby Red', 'Emerald', 'Sapphire'],
    images: SAMPLE_IMAGES.Ethnic,
    stock: 8,
  },
  {
    name: 'Linen Wrap Dress',
    description: 'Effortlessly chic linen wrap dress for the modern woman. Breathable, versatile and perfect for everyday luxury.',
    price: 4299,
    category: 'Casual',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Cream', 'Sage Green', 'Dusty Rose'],
    images: SAMPLE_IMAGES.Casual,
    stock: 30,
  },
  {
    name: 'Sequin Cocktail Dress',
    description: 'Dazzle the night in our all-over sequin mini dress. Features a flattering A-line silhouette with adjustable spaghetti straps.',
    price: 8499,
    category: 'Party',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Gold', 'Silver', 'Rose Gold'],
    images: SAMPLE_IMAGES.Party,
    stock: 12,
  },
  {
    name: 'Merino Cashmere Co-ord Set',
    description: 'A luxurious co-ord set in Italian merino cashmere blend. The matching blazer and wide-leg trousers create an effortlessly polished look.',
    price: 16799,
    category: 'Western',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Camel', 'Black', 'Dove Grey'],
    images: SAMPLE_IMAGES.Western,
    stock: 10,
  },
  {
    name: 'Banarasi Silk Saree',
    description: 'Timeless Banarasi silk saree with golden zari border and traditional motifs. A treasured heirloom piece for special occasions.',
    price: 18999,
    category: 'Ethnic',
    sizes: ['Free Size'],
    colors: ['Magenta', 'Teal', 'Maroon'],
    images: SAMPLE_IMAGES.Ethnic,
    stock: 5,
  },
  {
    name: 'Cotton Printed Maxi Dress',
    description: 'Breezy cotton maxi dress with a vibrant floral print. Relaxed silhouette with princess seams for a flattering fit.',
    price: 3199,
    category: 'Casual',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Floral Blue', 'Floral Pink'],
    images: SAMPLE_IMAGES.Casual,
    stock: 25,
  },
  {
    name: 'Velvet Evening Gown',
    description: 'Sumptuous stretch-velvet evening gown with a V-neckline and mermaid flare. Available in deep jewel tones for a dramatic entrance.',
    price: 21500,
    category: 'Party',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Plum', 'Forest Green', 'Midnight'],
    images: SAMPLE_IMAGES.Party,
    stock: 7,
  },
];

async function seed() {
  await connectDB();

  try {
    // Clean existing data (optional — commented out to avoid data loss)
    // await User.deleteMany({ role: 'seller' });
    // await Product.deleteMany({});

    // Check if seed seller already exists
    let seller = await User.findOne({ email: 'seller@velora.com' });

    if (!seller) {
      console.log('Creating seed seller...');
      seller = await User.create({
        name: 'Velora Curator',
        email: 'seller@velora.com',
        password: 'Velora@123',
        role: 'seller',
      });
      console.log(`✅ Seller created: ${seller.email}`);
    } else {
      console.log(`ℹ️  Seed seller already exists: ${seller.email}`);
    }

    // Only create products that don't already exist
    let created = 0;
    for (const p of sampleProducts) {
      const existing = await Product.findOne({ name: p.name, seller: seller._id });
      if (!existing) {
        await Product.create({ ...p, seller: seller._id });
        created++;
      }
    }

    console.log(`✅ ${created} new products seeded (${sampleProducts.length - created} already existed)`);
    console.log('\n📧 Seed credentials:');
    console.log('   Seller: seller@velora.com / Velora@123');
    console.log('   (Register your own user account via the UI)\n');
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
