import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import { searchProducts } from '../../data/products';
import { useNavigate } from 'react-router-dom';

const SearchOverlay = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      setQuery('');
      setResults([]);
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length > 1) {
      const hits = searchProducts(query);
      setResults(hits);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleProductClick = (id) => {
    onClose();
    navigate(`/product/${id}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md flex flex-col"
        >
          <div className="flex justify-between items-center p-6 border-b border-brand-100">
            <h2 className="text-xl font-bold uppercase tracking-tighter text-brand-950">Search</h2>
            <button onClick={onClose} className="p-2 hover:bg-brand-50 rounded-full transition-colors">
              <X className="w-8 h-8 text-brand-950" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 md:px-32 lg:px-64 py-16">
            <div className="relative mb-16">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-8 h-8 text-brand-300" />
              <input 
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text" 
                placeholder="What are you looking for?" 
                className="w-full bg-brand-50 rounded-full py-6 pl-20 pr-8 text-2xl md:text-4xl font-light text-brand-950 outline-none focus:ring-2 focus:ring-brand-950 transition-all placeholder:text-brand-300"
              />
            </div>

            {/* Results */}
            <div className="w-full">
               {query.length > 1 && results.length === 0 && (
                 <div className="text-center py-12 text-brand-500 font-light text-lg">
                   No results found for "{query}". Try searching for categories like "tees" or "pants".
                 </div>
               )}

               {results.length > 0 && (
                 <motion.div 
                   initial={{ y: 20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   className="grid grid-cols-1 md:grid-cols-2 gap-6"
                 >
                   <h3 className="col-span-full text-sm font-bold uppercase tracking-widest text-brand-400 mb-4 border-b border-brand-100 pb-2">Top Results</h3>
                   {results.map(product => (
                     <div 
                       key={product.id} 
                       onClick={() => handleProductClick(product.id)}
                       className="group flex gap-4 p-4 rounded-xl hover:bg-brand-50 cursor-pointer transition-colors border border-transparent hover:border-brand-200"
                     >
                       <img src={product.images[0]} alt={product.name} className="w-24 h-32 object-cover rounded-md" />
                       <div className="flex-1 py-2">
                         <p className="text-xs font-bold text-brand-500 uppercase tracking-wider mb-1">{product.category}</p>
                         <h4 className="text-lg font-medium text-brand-950 mb-1 group-hover:underline">{product.name}</h4>
                         <p className="text-brand-600 font-light">${product.price.toFixed(2)}</p>
                       </div>
                     </div>
                   ))}
                 </motion.div>
               )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
