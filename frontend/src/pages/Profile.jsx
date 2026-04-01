import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Package, MapPin, Heart, LogOut, ChevronRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import useStore from '../store/useStore';
import { Link, useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, login, logout, wishlist } = useStore();
  const [isLoginView, setIsLoginView] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Login Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const navigate = useNavigate();

  const handleAuth = (e) => {
    e.preventDefault();
    if (isLoginView) {
      if (email && password) {
        login({ email, name: email.split('@')[0], initial: email[0].toUpperCase() });
      }
    } else {
      if (email && password && name) {
        login({ email, name, initial: name[0].toUpperCase() });
      }
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
  ];

  if (!user) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        transition={{ duration: 0.5 }}
        className="w-full min-h-screen bg-brand-50 pt-20 flex flex-col items-center justify-center px-4"
      >
        <div className="w-full max-w-md bg-white p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.05)] rounded-sm border border-brand-100 mb-20">
          <h2 className="text-3xl font-bold uppercase tracking-tighter text-brand-950 mb-2 text-center">
            {isLoginView ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-brand-500 font-light text-center mb-8 text-sm">
            {isLoginView ? 'Log in to access your dashboard and saved items.' : 'Join BOOM to elevate your shopping experience.'}
          </p>

          <form onSubmit={handleAuth} className="space-y-4">
             <AnimatePresence>
               {!isLoginView && (
                 <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                   <input required value={name} onChange={e=>setName(e.target.value)} type="text" placeholder="Full Name" className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50 font-sans" />
                 </motion.div>
               )}
             </AnimatePresence>
             <input required value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email Address" className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50 font-sans" />
             <input required value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full border border-brand-200 rounded-sm p-4 focus:border-brand-950 outline-none text-sm bg-brand-50 font-sans" />
             
             {isLoginView && (
               <div className="text-right">
                 <button type="button" className="text-xs text-brand-500 hover:text-brand-950 hover:underline">Forgot password?</button>
               </div>
             )}

             <button type="submit" className="w-full bg-brand-950 text-white py-4 uppercase font-bold tracking-widest text-sm hover:bg-brand-800 transition-colors mt-4 shadow-xl shadow-brand-950/20">
               {isLoginView ? 'Log In' : 'Sign Up'}
             </button>
          </form>

          <div className="mt-8 text-center border-t border-brand-100 pt-8">
            <button onClick={() => setIsLoginView(!isLoginView)} className="text-sm text-brand-950 font-bold uppercase tracking-wider hover:underline">
               {isLoginView ? 'Create an account' : 'Log in instead'}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen bg-brand-50 pt-20 md:pt-24 pb-32 md:pb-0"
    >
      <div className="container mx-auto px-4 md:px-16 max-w-6xl mb-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-brand-200 pb-8 mt-8">
          <div className="flex items-center gap-6">
             <div className="w-16 h-16 rounded-full bg-brand-950 flex justify-center items-center text-white text-2xl font-bold font-sans">
               {user.initial}
             </div>
             <div>
               <h1 className="text-2xl md:text-3xl font-bold tracking-tighter uppercase text-brand-950">Hello, {user.name}</h1>
               <p className="text-brand-500 font-light text-sm">{user.email}</p>
             </div>
          </div>
          <button onClick={() => { logout(); navigate('/'); }} className="flex items-center gap-2 mt-6 md:mt-0 text-brand-400 hover:text-brand-950 transition-colors uppercase text-xs font-bold tracking-widest">
            <LogOut className="w-4 h-4" /> Log out
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full md:w-64">
            <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0">
               {tabs.map((tab) => {
                 const Icon = tab.icon;
                 const isActive = activeTab === tab.id;
                 return (
                   <button 
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id)}
                     className={`flex items-center justify-between p-4 flex-shrink-0 md:w-full border transition-colors rounded-sm 
                       ${isActive ? 'border-brand-950 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] text-brand-950' : 'border-transparent text-brand-500 hover:text-brand-950 hover:bg-brand-50/50'}`}
                   >
                     <div className="flex items-center gap-3">
                       <Icon className={`w-5 h-5 ${isActive ? 'text-brand-950' : ''}`} />
                       <span className={`font-bold uppercase tracking-widest text-xs ${isActive ? '' : 'font-medium'}`}>{tab.label}</span>
                     </div>
                     {isActive && <ChevronRight className="w-4 h-4 hidden md:block opacity-50" />}
                   </button>
                 );
               })}
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && (
                <motion.div key="dashboard" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-white p-8 md:p-12 border border-brand-100 shadow-[0_20px_60px_rgba(0,0,0,0.02)]">
                  <h2 className="text-xl font-bold uppercase tracking-widest text-brand-950 mb-6">Account Overview</h2>
                  <p className="font-light text-brand-500 text-sm leading-relaxed max-w-xl">
                    From your account dashboard you can view your recent orders, manage your shipping and billing addresses, and edit your password and account details.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                    <div onClick={() => setActiveTab('orders')} className="border border-brand-200 p-6 flex items-center justify-between cursor-pointer hover:border-brand-950 transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="bg-brand-50 p-3 rounded-full"><Package className="w-5 h-5 text-brand-950" /></div>
                        <span className="font-bold uppercase tracking-widest text-sm">0 Orders</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-brand-300 group-hover:text-brand-950 transition-colors" />
                    </div>
                    <div onClick={() => setActiveTab('wishlist')} className="border border-brand-200 p-6 flex items-center justify-between cursor-pointer hover:border-brand-950 transition-colors group">
                      <div className="flex items-center gap-4">
                         <div className="bg-brand-50 p-3 rounded-full"><Heart className="w-5 h-5 text-brand-950" /></div>
                         <span className="font-bold uppercase tracking-widest text-sm">{wishlist.length} Saved</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-brand-300 group-hover:text-brand-950 transition-colors" />
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'orders' && (
                <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-white p-8 md:p-12 border border-brand-100 shadow-[0_20px_60px_rgba(0,0,0,0.02)]">
                  <h2 className="text-xl font-bold uppercase tracking-widest text-brand-950 mb-6">Order History</h2>
                  <div className="flex flex-col items-center justify-center py-16 text-brand-300">
                    <Package className="w-16 h-16 mb-6 opacity-20" />
                    <p className="uppercase tracking-widest font-bold text-sm text-brand-950 mb-2">No orders yet</p>
                    <p className="font-light text-sm text-center max-w-sm">When you place an order, it will show up here.</p>
                    <Link to="/shop" className="mt-8 bg-brand-950 text-white px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-brand-800 transition-colors">Start Shopping</Link>
                  </div>
                </motion.div>
              )}

              {activeTab === 'wishlist' && (
                <motion.div key="wishlist" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <div className="flex justify-between items-center mb-6">
                     <h2 className="text-xl font-bold uppercase tracking-widest text-brand-950">Your Wishlist</h2>
                     <span className="text-brand-500 text-sm font-light">{wishlist.length} items</span>
                  </div>
                  
                  {wishlist.length === 0 ? (
                    <div className="bg-white p-8 md:p-12 border border-brand-100 shadow-[0_20px_60px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center py-16 text-brand-300">
                      <Heart className="w-16 h-16 mb-6 opacity-20" />
                      <p className="font-light text-sm text-center">Save items you love to your wishlist to buy them later.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {wishlist.map(product => (
                        <div key={product.id} className="group cursor-pointer flex flex-col relative">
                          <Link to={`/product/${product.id}`} className="relative overflow-hidden aspect-[3/4] mb-4 bg-brand-100 rounded-sm">
                            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          </Link>
                          <h2 className="text-sm font-bold uppercase tracking-wide text-brand-950 truncate">{product.name}</h2>
                          <p className="text-brand-600 text-sm font-light mt-1">${product.price.toFixed(2)}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'addresses' && (
                <motion.div key="addresses" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-white p-8 md:p-12 border border-brand-100 shadow-[0_20px_60px_rgba(0,0,0,0.02)]">
                  <h2 className="text-xl font-bold uppercase tracking-widest text-brand-950 mb-6">Saved Addresses</h2>
                  <div className="border border-brand-200 p-6 rounded-sm relative max-w-md">
                     <div className="absolute top-0 right-0 bg-brand-950 text-white text-[9px] uppercase tracking-widest font-bold px-2 py-1">Primary</div>
                     <p className="font-bold text-brand-950 mb-2">{user.name}</p>
                     <p className="font-light text-brand-500 text-sm leading-relaxed">
                        123 Example Street<br/>
                        Apt 4B<br/>
                        Los Angeles, CA 90001<br/>
                        United States
                     </p>
                     <div className="flex gap-4 mt-6">
                        <button className="text-xs uppercase font-bold tracking-widest text-brand-950 underline hover:text-brand-500">Edit</button>
                        <button className="text-xs uppercase font-bold tracking-widest text-red-500 underline hover:text-red-300">Delete</button>
                     </div>
                  </div>
                  <button className="mt-8 border-2 border-brand-950 text-brand-950 font-bold uppercase tracking-widest text-xs px-8 py-4 hover:bg-brand-950 hover:text-white transition-colors">
                     Add New Address
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
      <Footer />
    </motion.div>
  );
};

export default Profile;
