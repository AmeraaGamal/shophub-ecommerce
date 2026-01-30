import { createContext, useContext, useReducer, useEffect } from 'react';

const CART_KEY = 'shop_cart';

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD':
      return action.payload ?? state;
    case 'ADD':
      const existing = state.find((i) => i.id === action.payload.id);
      if (existing) {
        return state.map((i) =>
          i.id === action.payload.id
            ? { ...i, quantity: i.quantity + (action.payload.quantity ?? 1) }
            : i
        );
      }
      return [
        ...state,
        { ...action.payload, quantity: action.payload.quantity ?? 1 },
      ];
    case 'REMOVE':
      return state.filter((i) => i.id !== action.payload);
    case 'UPDATE_QTY':
      if (action.payload.quantity <= 0) {
        return state.filter((i) => i.id !== action.payload.id);
      }
      return state.map((i) =>
        i.id === action.payload.id
          ? { ...i, quantity: action.payload.quantity }
          : i
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
};

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) dispatch({ type: 'LOAD', payload: JSON.parse(saved) });
    } catch (_) {}
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item, quantity = 1) =>
    dispatch({ type: 'ADD', payload: { ...item, quantity } });
  const removeFromCart = (id) => dispatch({ type: 'REMOVE', payload: id });
  const updateQuantity = (id, quantity) =>
    dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
