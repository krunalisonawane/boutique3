import React from 'react';
import { Hero } from '../components/Hero';
import { FeaturedCollection } from '../components/FeaturedCollection';
import { BestSellers } from '../components/BestSellers';
import { About } from '../components/About';
import { Testimonials } from '../components/Testimonials';
import { Lookbook } from '../components/Lookbook';

export function Home() {
  return (
    <main>
      <Hero />
      <FeaturedCollection />
      <BestSellers />
      <About />
      <Testimonials />
      <Lookbook />
    </main>
  );
}
