import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const CartStorage = {
  load() {
    try {
      const storedCart = localStorage.getItem('techCart');
      return storedCart ? JSON.parse(storedCart) : { items: [] };
    } catch (error) {
      console.error('Не удалось загрузить корзину:', error);
      return { items: [] };
    }
  },

  save(cartData) {
    try {
      localStorage.setItem('techCart', JSON.stringify(cartData));
    } catch (error) {
      console.error('Не удалось сохранить корзину:', error);
    }
  }
};

const cartReducer = (state, action) => {
  let newState;

  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        newState = {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      } else {
        newState = {
          ...state,
          items: [...state.items, { ...action.payload, quantity: 1 }]
        };
      }
      break;

    case 'REMOVE_FROM_CART':
      newState = {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
      break;

    case 'UPDATE_QUANTITY':
      newState = {
        ...state,
        items: state.items
          .map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: Math.max(0, item.quantity + action.payload.change) }
              : item
          )
          .filter(item => item.quantity > 0)
      };
      break;

    case 'CLEAR_CART':
      newState = { ...state, items: [] };
      break;

    case 'LOAD_CART':
      newState = action.payload;
      break;

    default:
      return state;
  }

  CartStorage.save(newState);
  return newState;
};

export const CartProvider = ({ children }) => {
  const [cartState, dispatch] = useReducer(cartReducer, { items: [] });

  useEffect(() => {
    const savedCart = CartStorage.load();
    dispatch({ type: 'LOAD_CART', payload: savedCart });
  }, []);

  const cartMethods = {
    addToCart: (product) => dispatch({ type: 'ADD_TO_CART', payload: product }),
    removeFromCart: (productId) => dispatch({ type: 'REMOVE_FROM_CART', payload: productId }),
    updateQuantity: (productId, change) => 
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, change } }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    
    getTotalItems: () => 
      cartState.items.reduce((total, item) => total + item.quantity, 0),
    
    getTotalPrice: () =>
      cartState.items.reduce((total, item) => {
        const price = item.finalPrice || item.price;
        return total + (price * item.quantity);
      }, 0)
  };

  const contextValue = {
    cart: cartState.items,
    ...cartMethods
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return context;
};