import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const CART_STORAGE_KEY = 'rentza_cart';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('Could not persist cart:', e);
    }
  }, [items]);

  const addToCart = (product, qty = 1, startDate = '', endDate = '', days = 1) => {
    setItems((prev) => {
      const existingIdx = prev.findIndex((i) => i.id === product.id);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          qty: updated[existingIdx].qty + qty,
          startDate: startDate || updated[existingIdx].startDate,
          endDate: endDate || updated[existingIdx].endDate,
          days: days || updated[existingIdx].days,
        };
        return updated;
      }
      const image = Array.isArray(product.images) && product.images.length
        ? product.images[0]
        : product.image || 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80';

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          sku: product.sku,
          category: product.category,
          price: parseFloat(product.price || 0),
          deposit: parseFloat(product.deposit || 0),
          delivery: parseFloat(product.delivery || 0),
          image,
          qty,
          startDate: startDate || new Date().toISOString().split('T')[0],
          endDate: endDate || '',
          days: Math.max(1, days || 1),
        },
      ];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, i) => sum + (i.qty || 1), 0);
  const subtotalRental = items.reduce((sum, i) => sum + (i.price * (i.qty || 1) * (i.days || 1)), 0);
  const totalDeposit = items.reduce((sum, i) => sum + (i.deposit * (i.qty || 1)), 0);
  const totalDelivery = items.reduce((sum, i) => sum + i.delivery, 0);
  const grandTotal = subtotalRental + totalDeposit + totalDelivery;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        totalItems,
        subtotalRental,
        totalDeposit,
        totalDelivery,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
