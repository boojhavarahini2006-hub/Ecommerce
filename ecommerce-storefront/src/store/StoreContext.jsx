import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const StoreContext = createContext(null);
const readSaved = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readSaved('nova-cart', []));
  const [wishlist, setWishlist] = useState(() => readSaved('nova-wishlist', []));
  const [dark, setDark] = useState(() => readSaved('nova-dark', false));

  useEffect(() => localStorage.setItem('nova-cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('nova-wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('nova-dark', JSON.stringify(dark)), [dark]);

  const addToCart = (product) => setCart(old => {
    const found = old.find(item => item.id === product.id);
    return found
      ? old.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...old, { ...product, quantity: 1 }];
  });
  const changeQuantity = (id, amount) => setCart(old =>
    old.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  const removeFromCart = (id) => setCart(old => old.filter(item => item.id !== id));
  const toggleWishlist = (product) => setWishlist(old =>
    old.some(item => item.id === product.id)
      ? old.filter(item => item.id !== product.id)
      : [...old, product]);
  const isWishlisted = (id) => wishlist.some(item => item.id === id);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = useMemo(() => ({
    cart, wishlist, dark, setDark, addToCart, changeQuantity, removeFromCart,
    toggleWishlist, isWishlisted, cartCount, cartTotal
  }), [cart, wishlist, dark]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useStore must be used inside StoreProvider');
  return value;
};
