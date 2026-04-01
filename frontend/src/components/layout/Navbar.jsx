import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Grid, User, Search, ShoppingCart } from 'lucide-react';
import SearchOverlay from './SearchOverlay';
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const { cartItemCount } = useContext(CartContext);

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Shop', path: '/shop', icon: ShoppingBag },
    { name: 'Categories', path: '/shop/categories', icon: Grid },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Header - Desktop & Mobile */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md z-50 border-b border-brand-100 flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold tracking-tighter uppercase font-sans">
            BOOM.
          </Link>
        </div>
        
        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className={`text-sm tracking-wide uppercase transition-colors hover:text-brand-950 ${isActive('/') ? 'text-brand-950 font-medium' : 'text-brand-500'}`}>Home</Link>
          <Link to="/shop" className={`text-sm tracking-wide uppercase transition-colors hover:text-brand-950 ${isActive('/shop') && !isActive('/shop/categories') ? 'text-brand-950 font-medium' : 'text-brand-500'}`}>Shop</Link>
          <div className="hidden lg:flex items-center gap-8 pl-8 border-l border-brand-200">
             <Link to="/shop/men" className="text-sm tracking-wide uppercase transition-colors hover:text-brand-950 text-brand-500">Men</Link>
             <Link to="/shop/women" className="text-sm tracking-wide uppercase transition-colors hover:text-brand-950 text-brand-500">Women</Link>
             <Link to="/shop/kids" className="text-sm tracking-wide uppercase transition-colors hover:text-brand-950 text-brand-500">Kids</Link>
          </div>
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={() => setIsSearchOpen(true)} className="p-2 hover:bg-brand-50 rounded-full transition-colors hidden md:block">
            <Search className="w-5 h-5 text-brand-800" />
          </button>
          <Link to="/cart" className="p-2 hover:bg-brand-50 rounded-full transition-colors relative">
            <ShoppingCart className="w-5 h-5 text-brand-800" />
            {cartItemCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                key={cartItemCount}
                className="absolute top-0 right-0 bg-brand-950 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium"
              >
                {cartItemCount}
              </motion.span>
            )}
          </Link>
          <Link to="/profile" className="p-2 hover:bg-brand-50 rounded-full transition-colors hidden md:block">
            <User className="w-5 h-5 text-brand-800" />
          </Link>
        </div>
      </header>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-[72px] bg-white border-t border-brand-200 z-40 flex items-center justify-around px-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link key={item.name} to={item.path} className="flex flex-col items-center justify-center w-16 h-full gap-1 pt-1">
              <Icon className={`w-5 h-5 transition-transform duration-300 ${active ? 'text-brand-950 scale-110' : 'text-brand-400'}`} strokeWidth={active ? 2.5 : 2} />
              <span className={`text-[10px] uppercase tracking-wider transition-colors duration-300 ${active ? 'text-brand-950 font-bold' : 'text-brand-400 font-medium'}`}>{item.name}</span>
            </Link>
          );
        })}
        <button onClick={() => setIsSearchOpen(true)} className="flex flex-col items-center justify-center w-16 h-full gap-1 pt-1">
           <Search className="w-5 h-5 text-brand-400" strokeWidth={2} />
           <span className="text-[10px] uppercase tracking-wider text-brand-400 font-medium">Search</span>
        </button>
      </nav>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navbar;
