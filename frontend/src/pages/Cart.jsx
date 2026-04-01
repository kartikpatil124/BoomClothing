import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen bg-white pt-20 md:pt-24 pb-32 md:pb-0 font-sans"
    >
      <div className="container mx-auto px-4 md:px-16 max-w-6xl mb-24">
        <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter text-brand-950 mb-8 border-b border-brand-200 pb-4">
          Your Cart <span className="text-brand-400 font-light">({cart.length} Items)</span>
        </h1>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-brand-500">
            <h2 className="text-2xl font-bold uppercase tracking-widest text-brand-950 mb-4">Cart is Empty</h2>
            <p className="font-light mb-8 text-center max-w-md">Looks like you haven't added anything to your cart yet. Discover our latest essentials.</p>
            <button onClick={() => navigate('/shop')} className="bg-brand-950 text-white px-8 py-4 font-bold tracking-widest uppercase text-sm hover:bg-brand-800 transition-colors rounded-sm shadow-xl shadow-brand-950/10">
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items list */}
            <div className="w-full lg:w-2/3 flex flex-col gap-6">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={`${item.id}-${item.size}-${item.color}`} 
                    className="flex gap-4 md:gap-6 pb-6 border-b border-brand-100"
                  >
                    <Link to={`/product/${item.id}`} className="w-24 h-32 md:w-32 md:h-40 flex-shrink-0">
                       <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover rounded-sm bg-brand-50" />
                    </Link>
                    <div className="flex flex-col justify-between flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link to={`/product/${item.id}`} className="font-bold text-brand-950 text-sm md:text-base uppercase tracking-wider line-clamp-2 md:line-clamp-none hover:underline">
                             {item.name}
                          </Link>
                          <p className="text-brand-500 text-xs md:text-sm mt-1 uppercase font-medium">
                             Color: <span className="font-light">{item.color}</span> | Size: <span className="font-light">{item.size}</span>
                          </p>
                        </div>
                        <p className="font-bold text-brand-950 ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center border border-brand-200 w-max bg-brand-50 rounded-sm">
                          <button onClick={() => updateQuantity(item.id, item.size, item.color, -1)} className="px-3 py-1 text-brand-500 hover:text-brand-950 hover:bg-white transition-colors"><Minus className="w-4 h-4" /></button>
                          <span className="px-3 text-sm font-bold text-brand-950 w-8 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.size, item.color, 1)} className="px-3 py-1 text-brand-500 hover:text-brand-950 hover:bg-white transition-colors"><Plus className="w-4 h-4" /></button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id, item.size, item.color)} 
                          className="text-brand-400 hover:text-red-500 transition-colors uppercase text-xs font-bold tracking-widest flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" /> <span className="hidden md:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Cart Summary */}
            <div className="w-full lg:w-1/3 bg-brand-50 p-6 md:p-8 rounded-sm self-start sticky top-28 border border-brand-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
              <h3 className="text-lg font-bold uppercase tracking-widest border-b border-brand-200 pb-4 mb-6">Order Summary</h3>
              <div className="flex flex-col gap-4 text-sm font-light text-brand-700 mb-6 border-b border-brand-200 pb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium font-sans text-brand-950">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-brand-500">Calculated at checkout</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="font-medium font-sans text-brand-950">$0.00</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center text-xl font-bold mb-8 text-brand-950">
                <span className="uppercase tracking-widest">Total</span>
                <span className="font-sans">${cartTotal.toFixed(2)}</span>
              </div>

              <button 
                onClick={() => navigate('/checkout')} 
                className="w-full bg-brand-950 text-white flex items-center justify-center gap-3 py-5 uppercase font-bold tracking-widest text-sm hover:bg-brand-800 transition-colors mb-4 rounded-sm shadow-xl shadow-brand-950/20"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-[10px] md:text-xs text-brand-500 text-center font-medium mt-6 flex items-center justify-center gap-2 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Secure SSL Checkout
              </p>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </motion.div>
  );
};

export default Cart;
