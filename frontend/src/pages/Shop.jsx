import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Filter, ChevronDown, View } from 'lucide-react';
import { getProducts, getProductsByCategory } from '../data/products';

const Shop = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [sortMethod, setSortMethod] = useState('popular');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filters State
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceRange, setPriceRange] = useState(200);

  useEffect(() => {
    let baseProducts = category ? getProductsByCategory(category) : getProducts();
    
    // Setup filtered items logic here
    if (selectedSizes.length > 0) {
      baseProducts = baseProducts.filter(p => p.sizes.some(s => selectedSizes.includes(s)));
    }
    
    baseProducts = baseProducts.filter(p => p.price <= priceRange);

    // Sorting
    const sorted = [...baseProducts].sort((a, b) => {
      if (sortMethod === 'price-low') return a.price - b.price;
      if (sortMethod === 'price-high') return b.price - a.price;
      if (sortMethod === 'newest') return (b.isNew - a.isNew);
      return b.rating - a.rating; // Popular default
    });

    setProducts(sorted);
  }, [category, sortMethod, selectedSizes, priceRange]);

  const toggleSize = (size) => {
    setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen bg-brand-50 pt-20 md:pt-24 pb-32 md:pb-0"
    >
      <div className="px-4 md:px-16 container mx-auto mb-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b border-brand-200 pb-6 uppercase">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter text-brand-950 mb-4 md:mb-0">
              {category ? category : 'Shop All'}
            </h1>
            <p className="text-brand-500 font-light mt-2 hidden md:block normal-case">
              {products.length} Products Found
            </p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto relative">
            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="md:hidden flex items-center gap-2 text-sm font-medium bg-white px-4 py-3 border border-brand-200 hover:bg-brand-100 transition-colors w-1/2 justify-center rounded-sm">
              <Filter className="w-4 h-4" /> Filters
            </button>
            <div className="w-1/2 md:w-auto relative group">
              <button className="flex items-center gap-2 text-sm font-medium bg-white px-4 py-3 border border-brand-200 hover:bg-brand-100 transition-colors w-full justify-center rounded-sm text-left">
                Sort By <ChevronDown className="w-4 h-4 ml-2" />
              </button>
              {/* Dropdown sort */}
              <div className="absolute top-12 right-0 bg-white border border-brand-200 shadow-xl rounded-sm w-48 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-10 flex flex-col font-sans">
                 <button onClick={() => setSortMethod('popular')} className={`text-left text-xs uppercase p-4 hover:bg-brand-50 ${sortMethod === 'popular' ? 'font-bold' : ''}`}>Popularity</button>
                 <button onClick={() => setSortMethod('newest')} className={`text-left text-xs uppercase px-4 py-3 hover:bg-brand-50 ${sortMethod === 'newest' ? 'font-bold' : ''}`}>Newest</button>
                 <button onClick={() => setSortMethod('price-low')} className={`text-left text-xs uppercase px-4 py-3 hover:bg-brand-50 ${sortMethod === 'price-low' ? 'font-bold' : ''}`}>Price: Low - High</button>
                 <button onClick={() => setSortMethod('price-high')} className={`text-left text-xs uppercase px-4 py-3 hover:bg-brand-50 border-t border-brand-100 ${sortMethod === 'price-high' ? 'font-bold' : ''}`}>Price: High - Low</button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`w-full md:w-56 ${isFilterOpen ? 'block' : 'hidden'} md:block transition-all`}>
            <div className="sticky top-28">
              <div className="mb-8">
                <h3 className="font-medium uppercase tracking-wider mb-4 border-b border-brand-200 pb-2 text-sm">Category</h3>
                <ul className="space-y-3 text-sm text-brand-600 font-light">
                  <li><Link to="/shop" className={`hover:text-brand-950 transition-colors ${!category ? 'font-medium text-brand-950 border-l-2 border-brand-950 pl-2 -ml-2' : ''}`}>All Items</Link></li>
                  <li><Link to="/shop/men" className={`hover:text-brand-950 transition-colors ${category === 'men' ? 'font-medium text-brand-950 border-l-2 border-brand-950 pl-2 -ml-2' : ''}`}>Menswear</Link></li>
                  <li><Link to="/shop/women" className={`hover:text-brand-950 transition-colors ${category === 'women' ? 'font-medium text-brand-950 border-l-2 border-brand-950 pl-2 -ml-2' : ''}`}>Womenswear</Link></li>
                  <li><Link to="/shop/streetwear" className={`hover:text-brand-950 transition-colors ${category === 'streetwear' ? 'font-medium text-brand-950 border-l-2 border-brand-950 pl-2 -ml-2' : ''}`}>Streetwear</Link></li>
                </ul>
              </div>
              <div className="mb-8">
                <h3 className="font-medium uppercase tracking-wider mb-4 border-b border-brand-200 pb-2 text-sm flex justify-between">
                  Size
                  {selectedSizes.length > 0 && <span className="text-xs text-brand-400 font-normal cursor-pointer hover:underline" onClick={() => setSelectedSizes([])}>Clear</span>}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(s => (
                    <button 
                      key={s} 
                      onClick={() => toggleSize(s)}
                      className={`w-10 h-10 border text-xs font-light transition-colors rounded-sm ${selectedSizes.includes(s) ? 'border-brand-950 bg-brand-950 text-white' : 'border-brand-200 hover:border-brand-950'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-8">
                <h3 className="font-medium uppercase tracking-wider mb-4 border-b border-brand-200 pb-2 text-sm flex justify-between">
                   Price Range <span className="text-brand-500 font-normal lowercase">${priceRange}</span>
                </h3>
                <input 
                  type="range" 
                  min="0" max="250" 
                  value={priceRange} 
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full accent-brand-950 cursor-pointer"
                />
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
             <motion.div 
               layout
               className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
             >
               <AnimatePresence>
                {products.map(p => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={p.id} 
                    className="group cursor-pointer flex flex-col"
                  >
                    <Link to={`/product/${p.id}`} className="relative overflow-hidden aspect-[3/4] mb-4 bg-brand-100 rounded-sm">
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      {p.isNew && (
                        <div className="absolute top-2 left-2 bg-brand-950 text-white text-[9px] uppercase px-2 py-1 font-bold tracking-wider">
                          New
                        </div>
                      )}
                      
                      {/* Secondary Image on Hover */}
                      <div 
                        className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                        style={{ backgroundImage: `url(${p.images[1] || p.images[0]})` }}
                      ></div>

                    </Link>
                    <h2 className="text-sm md:text-base font-medium text-brand-950 truncate">{p.name}</h2>
                    <p className="text-brand-600 text-sm font-light mt-1">${p.price.toFixed(2)}</p>
                  </motion.div>
                ))}
               </AnimatePresence>
             </motion.div>

             {products.length === 0 && (
               <div className="w-full py-32 flex flex-col items-center justify-center text-brand-500">
                 <View className="w-16 h-16 mb-4 text-brand-200" />
                 <h2 className="text-2xl font-bold uppercase tracking-widest text-brand-950">No Matches Found</h2>
                 <p className="mt-2 text-sm font-light text-center">We couldn't find any products matching your current filters.</p>
                 <button onClick={() => { setSelectedSizes([]); setPriceRange(200); }} className="mt-6 border-b-2 border-brand-950 text-brand-950 uppercase font-medium text-xs pb-1 hover:text-brand-500 hover:border-brand-500 transition-colors">Clear Filters</button>
               </div>
             )}
          </main>
        </div>
      </div>
      <Footer />
    </motion.div>
  );
};
export default Shop;
