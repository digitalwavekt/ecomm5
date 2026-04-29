// shared/CartContext.jsx — copy into each store's src/
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from './api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) return setCart([]);
    try {
      setCartLoading(true);
      const { cart } = await api.getCart();
      setCart(cart || []);
    } catch (e) {
      console.error(e);
    } finally {
      setCartLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = async (product_id, quantity = 1) => {
    await api.addToCart({ product_id, quantity });
    await fetchCart();
  };

  const updateQuantity = async (id, quantity) => {
    await api.updateCart(id, quantity);
    await fetchCart();
  };

  const removeItem = async (id) => {
    await api.removeFromCart(id);
    await fetchCart();
  };

  const clearCart = async () => {
    await api.clearCart();
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (item.products?.price || 0) * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, cartLoading, cartCount, cartTotal, addToCart, updateQuantity, removeItem, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
