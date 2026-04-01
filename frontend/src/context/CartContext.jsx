import React, { createContext, useState, useEffect } from 'react';
import { calculateTotal, calculateItemCount } from '../utils/cartHelpers';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    // Correct initial state from localStorage natively
    const savedCart = localStorage.getItem('boom-cart-context');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('boom-cart-context', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, size = 'One Size', color = 'Default') => {
    setCart((prevCart) => {
      // Find if item already exists with exact identical variations
      const existingItemIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.size === size && item.color === color
      );

      if (existingItemIndex >= 0) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += 1;
        return newCart;
      }
      return [...prevCart, { ...product, size, color, quantity: 1 }];
    });
  };

  const removeFromCart = (id, size, color) => {
    setCart((prevCart) => prevCart.filter(item => !(item.id === id && item.size === size && item.color === color)));
  };

  const updateQuantity = (id, size, color, increment) => {
    setCart((prevCart) => {
      return prevCart.map(item => {
        if (item.id === id && item.size === size && item.color === color) {
          const newQuantity = item.quantity + increment;
          return { ...item, quantity: newQuantity > 0 ? newQuantity : 0 };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const clearCart = () => setCart([]);

  const cartTotal = calculateTotal(cart);
  const cartItemCount = calculateItemCount(cart);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartItemCount }}>
      {children}
    </CartContext.Provider>
  );
};
