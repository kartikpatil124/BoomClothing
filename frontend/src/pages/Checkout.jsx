import React, { useState, useContext } from 'react';
import { ChevronLeft, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      navigate('/');
      alert("Payment Successful! Thank you for your order.");
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center font-sans tracking-widest uppercase">
        <p className="mb-4">Your cart is empty</p>
        <Link to="/shop" className="underline text-brand-500">Return to Shop</Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen bg-brand-50 flex flex-col md:flex-row font-sans"
    >
      <div className="w-full md:w-[55%] bg-white pt-10 px-4 md:px-16 min-h-screen border-r border-brand-100">
        <form onSubmit={handlePayment} className="max-w-xl mx-auto md:ml-auto md:mr-0 pt-6">
          <Link to="/cart" className="text-brand-500 text-xs uppercase tracking-widest hover:text-brand-950 flex items-center gap-1 mb-8">
            <ChevronLeft className="w-3 h-3" /> Back to Cart
          </Link>

          <Link to="/" className="text-3xl font-bold uppercase tracking-tighter text-brand-950 mb-10 block">
            BOOM.
          </Link>
          
          {/* Contact Information */}
          <div className="mb-8 border-b border-brand-100 pb-8">
            <h2 className="text-xl font-bold uppercase tracking-widest text-brand-950 mb-6">Contact</h2>
            <input required type="email" placeholder="Email or mobile phone number" className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 focus:ring-0 outline-none transition-colors text-sm bg-brand-50" />
            <div className="mt-4 flex items-center gap-3">
              <input type="checkbox" id="news" className="accent-brand-950 w-4 h-4 cursor-pointer" />
              <label htmlFor="news" className="text-sm font-light text-brand-600 cursor-pointer">Email me with news and offers</label>
            </div>
          </div>

          {/* Delivery */}
          <div className="mb-8 border-b border-brand-100 pb-8">
            <h2 className="text-xl font-bold uppercase tracking-widest text-brand-950 mb-6">Delivery</h2>
            <div className="space-y-4">
               <div>
                  <select className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 focus:ring-0 outline-none transition-colors text-sm bg-brand-50 cursor-pointer font-light">
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                  </select>
               </div>
               <div className="flex gap-4">
                 <input required type="text" placeholder="First name" className="w-1/2 border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
                 <input required type="text" placeholder="Last name" className="w-1/2 border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
               </div>
               <input required type="text" placeholder="Address" className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
               <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
               <div className="flex gap-4">
                 <input required type="text" placeholder="City" className="w-1/3 border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
                 <select className="w-1/3 border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50 cursor-pointer font-light">
                    <option>State</option>
                    <option>California</option>
                    <option>New York</option>
                 </select>
                 <input required type="text" placeholder="ZIP code" className="w-1/3 border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
               </div>
               <input required type="tel" placeholder="Phone" className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
            </div>
          </div>

          {/* Payment */}
          <div className="mb-12">
            <h2 className="text-xl font-bold uppercase tracking-widest text-brand-950 mb-2">Payment</h2>
            <p className="text-xs text-brand-500 font-medium tracking-widest uppercase mb-6 flex items-center gap-1"><Lock className="w-3 h-3" /> All transactions are secure and encrypted.</p>
            
            <div className="border border-brand-200 rounded-sm overflow-hidden text-sm">
               {/* Card */}
               <label className="flex items-center gap-3 p-5 border-b border-brand-200 cursor-pointer bg-brand-50 transition-colors">
                 <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="accent-brand-950 w-4 h-4 cursor-pointer" />
                 <span className="font-bold tracking-widest uppercase">Credit Card</span>
               </label>
               <AnimatePresence>
                 {paymentMethod === 'card' && (
                   <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="p-5 bg-white space-y-4">
                     <input required type="text" placeholder="Card number" className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
                     <div className="flex gap-4">
                       <input required type="text" placeholder="Expiration date (MM/YY)" className="w-1/2 border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
                       <input required type="text" placeholder="Security code" className="w-1/2 border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
                     </div>
                     <input required type="text" placeholder="Name on card" className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50" />
                   </motion.div>
                 )}
               </AnimatePresence>
               
               {/* UPI */}
               <label className="flex items-center gap-3 p-5 border-b border-brand-200 cursor-pointer bg-brand-50 transition-colors">
                 <input type="radio" name="payment" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="accent-brand-950 w-4 h-4 cursor-pointer" />
                 <span className="font-bold tracking-widest uppercase">UPI</span>
               </label>
               <AnimatePresence>
                 {paymentMethod === 'upi' && (
                   <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="bg-white flex flex-col items-center justify-center p-8 text-brand-500 font-light text-center border-b border-brand-200">
                      <p>After clicking "Pay now", you will be redirected to your UPI app.</p>
                   </motion.div>
                 )}
               </AnimatePresence>

               {/* COD */}
               <label className="flex items-center gap-3 p-5 cursor-pointer bg-brand-50 transition-colors">
                 <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-brand-950 w-4 h-4 cursor-pointer" />
                 <span className="font-bold tracking-widest uppercase">Cash on Delivery</span>
               </label>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isProcessing}
            className={`w-full text-white py-5 uppercase font-bold tracking-widest transition-colors shadow-xl shadow-brand-950/20 mb-16 rounded-sm ${isProcessing ? 'bg-brand-500' : 'bg-brand-950 hover:bg-brand-800'}`}
          >
            {isProcessing ? 'Processing...' : `Pay Now — $${cartTotal.toFixed(2)}`}
          </button>
        </form>
      </div>

      {/* Order Summary Sidebar */}
      <div className="w-full md:w-[45%] bg-brand-50 pt-10 px-4 md:px-12 flex-grow h-full bg-brand-100/30">
         <div className="max-w-md mx-auto md:ml-0 md:mr-auto sticky top-16 pb-16 pt-10">
            {/* Items */}
            <div className="flex flex-col gap-6 mb-8 border-b border-brand-200 pb-8">
               {cart.map((item, index) => (
                 <div key={index} className="flex items-center gap-4">
                   <div className="relative">
                     <img src={item.images[0]} alt={item.name} className="w-16 h-20 object-cover rounded-sm border border-brand-200 shadow-sm" />
                     <span className="absolute -top-2 -right-2 bg-brand-600/90 text-white w-5 h-5 flex items-center justify-center text-[10px] rounded-full font-bold">{item.quantity}</span>
                   </div>
                   <div className="flex-1 text-sm pt-1">
                     <h3 className="font-bold text-brand-950 uppercase tracking-wider">{item.name}</h3>
                     <p className="text-brand-500 font-medium uppercase mt-1 text-xs">Color: <span className="font-light">{item.color}</span> / Size: <span className="font-light">{item.size}</span></p>
                   </div>
                   <div className="text-sm font-bold text-brand-950">${(item.price * item.quantity).toFixed(2)}</div>
                 </div>
               ))}
            </div>

            {/* Totals */}
            <div className="flex flex-col gap-3 text-sm font-light text-brand-700 mb-6 font-sans">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-brand-950">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium text-brand-600 uppercase tracking-widest text-[10px]">Free Shipping</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold mt-4 border-t border-brand-200 pt-6 text-brand-950 uppercase tracking-widest">
                 <span>Total</span>
                 <div className="flex items-baseline gap-2">
                   <span className="text-xs font-medium text-brand-500">USD</span>
                   <span className="text-2xl">${cartTotal.toFixed(2)}</span>
                 </div>
              </div>
            </div>
         </div>
      </div>
    </motion.div>
  );
};
export default Checkout;
