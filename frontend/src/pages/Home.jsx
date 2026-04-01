import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/home/HeroSection';
import ScrollReveal from '../components/home/ScrollReveal';
import HorizontalScroll from '../components/home/HorizontalScroll';
import ParallaxImage from '../components/home/ParallaxImage';
import ProductGrid from '../components/home/ProductGrid';
import Footer from '../components/layout/Footer';
import Countdown from '../components/home/Countdown';

const Home = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <HeroSection />
      <ScrollReveal />
      
      {/* Limited Drop Section */}
      <section className="bg-brand-50 py-16 md:py-32 flex flex-col items-center justify-center px-4 text-center border-y border-brand-100">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tighter uppercase mb-2 text-brand-950">Midnight Runner Collection</h2>
        <p className="text-brand-500 font-light mb-12">Only 50 pieces manufactured.</p>
        <Countdown targetDate={new Date(new Date().getTime() + 1000 * 60 * 60 * 24 * 3 + 1000 * 60 * 60 * 7).toISOString()}/>
        <button className="mt-16 bg-transparent border-2 border-brand-950 text-brand-950 hover:bg-brand-950 hover:text-white px-10 py-4 uppercase text-sm font-bold tracking-widest transition-colors rounded-sm">
          Get Notified
        </button>
      </section>

      <HorizontalScroll />
      <ParallaxImage />
      <ProductGrid />
      <Footer />
    </motion.div>
  );
};

export default Home;
