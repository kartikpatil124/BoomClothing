import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2048&auto=format&fit=crop")' }}
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-4 uppercase"
        >
          Define Your Style
        </motion.h1>
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="text-lg md:text-2xl text-gray-200 mb-8 font-light"
        >
          Minimal. Premium. Timeless.
        </motion.p>
        <motion.button 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(255,255,255,0.3)" }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-black px-10 py-4 font-medium tracking-wide uppercase text-sm hover:bg-gray-100 transition-colors rounded-sm"
        >
          Shop Now
        </motion.button>
      </div>
    </section>
  );
};
export default HeroSection;
