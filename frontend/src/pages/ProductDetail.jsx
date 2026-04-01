import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, ChevronRight, Star, Check } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import useStore from '../store/useStore';
import { CartContext } from '../context/CartContext';
import { getProductById } from '../data/products';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, wishlist } = useStore();
  
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const isInWishlist = wishlist.some(item => item.id === product?.id);

  // Mock colors/sizes for all generative products since they don't have it explicitly
  const defaultColors = product?.colors || ["black", "white", "olive", "stone"];
  const defaultSizes = product?.sizes || ["S", "M", "L", "XL"];
  const defaultImages = product ? [product.image, "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80"] : [];

  useEffect(() => {
    if (product) {
       setSelectedSize(defaultSizes[0]);
       setSelectedColor(defaultColors[0]);
       setActiveImage(0);
    }
  }, [product]);

  if (!product) return (
     <div className="w-full h-screen flex justify-center items-center text-brand-500 uppercase font-medium tracking-widest text-2xl">
         Product Not Found
         <button onClick={() => navigate('/shop')} className="ml-4 underline">Return to Shop</button>
     </div>
  );

  const handleAddToCart = () => {
    if (selectedSize && selectedColor) {
       // Using Context API
       addToCart(product, selectedSize, selectedColor);
       toast.success(`${product.name} added to your cart.`);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen bg-brand-50 pt-16 md:pt-24 pb-32 md:pb-0"
    >
      <div className="container mx-auto px-4 md:px-16 mb-24">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[10px] md:text-xs font-light text-brand-500 py-6 uppercase tracking-wider">
          <a href="/" className="hover:text-brand-950 transition-colors">Home</a>
          <ChevronRight className="w-3 h-3" />
          <a href="/shop" className="hover:text-brand-950 transition-colors">Shop</a>
          <ChevronRight className="w-3 h-3" />
          <span className="text-brand-950 font-medium truncate max-w-[200px]">{product.name}</span>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-16">
          {/* Product Images */}
          <div className="w-full md:w-3/5 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex flex-row md:flex-col gap-4 overflow-x-auto md:w-24 flex-shrink-0">
               {defaultImages.map((img, i) => (
                 <button 
                   key={i} 
                   onClick={() => setActiveImage(i)}
                   className={`w-20 h-28 md:w-full md:h-32 flex-shrink-0 border-2 transition-all rounded-sm 
                     ${activeImage === i ? 'border-brand-950 opacity-100' : 'border-transparent opacity-50 hover:opacity-100'}`}
                 >
                   <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover rounded-sm" />
                 </button>
               ))}
            </div>

            {/* Main Image with Zoom on Hover effect */}
            <div className="flex-1 w-full bg-brand-100 relative group overflow-hidden cursor-crosshair aspect-[3/4] md:aspect-auto md:h-[800px] rounded-sm">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={activeImage}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    src={defaultImages[activeImage]} 
                    alt={product.name} 
                    className="absolute inset-0 w-full h-full object-cover origin-center transition-transform duration-500 ease-out group-hover:scale-[1.5]"
                  />
                </AnimatePresence>
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full md:w-2/5">
            <div className="sticky top-28">
              <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter text-brand-950 mb-2 leading-none">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 mb-6 pt-2">
                <p className="text-xl md:text-2xl text-brand-600 font-light">${product.price.toFixed(2)}</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < 4 ? 'text-brand-950 fill-brand-950' : 'text-brand-300 fill-brand-300'}`} />
                  ))}
                  <span className="text-xs text-brand-500 ml-2">(124)</span>
                </div>
              </div>

              <div className="mb-8">
                <p className="text-brand-600 text-sm font-light leading-relaxed mb-4 text-balance">
                  {product.description}
                </p>
                <ul className="text-sm text-brand-500 space-y-2 font-light list-inside list-disc">
                  <li>280gsm Heavyweight 100% Cotton</li>
                  <li>Dropped shoulders, relaxed fit</li>
                  <li>Garment dyed for vintage look</li>
                </ul>
              </div>

              {/* Color Selection */}
              <div className="mb-6 border-t border-brand-200 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold uppercase tracking-widest text-brand-950">Color: <span className="font-light text-brand-500 capitalize">{selectedColor}</span></span>
                </div>
                <div className="flex gap-4">
                   {defaultColors.map(color => (
                     <button 
                       key={color}
                       onClick={() => setSelectedColor(color)} 
                       className={`w-10 h-10 rounded-full border border-brand-200 flex justify-center items-center shadow-sm 
                         ${selectedColor === color ? 'ring-2 ring-brand-950 ring-offset-2' : 'hover:scale-110'}`}
                       style={{ backgroundColor: color === 'stone' ? '#d3c9c1' : (color === 'olive' ? '#5A6347' : color) }}
                     />
                   ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold uppercase tracking-widest text-brand-950">Size</span>
                  <button className="text-xs text-brand-500 underline uppercase tracking-wider hover:text-brand-950">Dimensions Guide</button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {defaultSizes.map((s) => (
                    <button 
                      key={s} 
                      onClick={() => setSelectedSize(s)}
                      className={`w-14 h-14 border text-sm font-light transition-all rounded-sm 
                        ${selectedSize === s ? 'border-brand-950 bg-brand-950 text-white shadow-xl scale-105' : 'border-brand-200 text-brand-950 hover:border-brand-400'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 pt-6 border-t border-brand-200">
                <button 
                  onClick={handleAddToCart}
                  className={`w-full py-5 uppercase font-bold tracking-widest text-sm transition-all flex justify-center items-center gap-3 rounded-sm bg-brand-950 text-white hover:bg-brand-800 hover:shadow-[0_10px_30px_rgba(0,0,0,0.15)]`}
                >
                  <><ShoppingCart className="w-5 h-5" /> Add to Cart — ${product.price.toFixed(2)}</>
                </button>
                <button onClick={() => toggleWishlist(product)} className={`w-full bg-white border border-brand-200 py-5 uppercase font-bold tracking-widest text-sm transition-colors flex justify-center items-center gap-3 rounded-sm ${isInWishlist ? 'text-red-500 border-red-200 hover:bg-red-50' : 'text-brand-950 hover:bg-brand-50'}`}>
                  <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-red-500' : ''}`} /> {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </motion.div>
  );
};
export default ProductDetail;
