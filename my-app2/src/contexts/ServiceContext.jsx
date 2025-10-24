import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { api } from '../services/api';

const ServiceContext = createContext();

const serviceReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_CATEGORIES':
      return { ...state, categories: action.payload, loading: false };
    
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, loading: false };
    
    case 'SET_FILTERED_PRODUCTS':
      return { ...state, filteredProducts: action.payload };
    
    case 'ADD_CATEGORY':
      return { 
        ...state, 
        categories: [...state.categories, action.payload] 
      };
    
    case 'UPDATE_PRODUCT_DISCOUNT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.productId
            ? { ...product, discount: action.payload.discount }
            : product
        ),
        filteredProducts: state.filteredProducts.map(product =>
          product.id === action.payload.productId
            ? { ...product, discount: action.payload.discount }
            : product
        )
      };
    
    default:
      return state;
  }
};

const initialState = {
  categories: [],
  products: [],
  filteredProducts: [],
  loading: false,
  error: null
};

export const ServiceProvider = ({ children }) => {
  const [state, dispatch] = useReducer(serviceReducer, initialState);

  const loadCategories = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const categories = await api.getCategories();
      dispatch({ type: 'SET_CATEGORIES', payload: categories });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const loadProducts = async (filters = {}) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const products = await api.getProducts(filters);
      dispatch({ type: 'SET_PRODUCTS', payload: products });
      dispatch({ type: 'SET_FILTERED_PRODUCTS', payload: products });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const filterProductsByCategories = (categoryIds) => {
    if (categoryIds.length === 0) {
      dispatch({ type: 'SET_FILTERED_PRODUCTS', payload: state.products });
    } else {
      const filtered = state.products.filter(product =>
        categoryIds.includes(product.categoryId)
      );
      dispatch({ type: 'SET_FILTERED_PRODUCTS', payload: filtered });
    }
  };

  const addCategory = async (categoryData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const newCategory = await api.createCategory(categoryData);
      dispatch({ type: 'ADD_CATEGORY', payload: newCategory });
      return newCategory;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  };

  const updateProductDiscount = async (productId, discount) => {
    try {
      const updatedProduct = await api.updateProductDiscount(productId, discount);
      dispatch({ 
        type: 'UPDATE_PRODUCT_DISCOUNT', 
        payload: { productId, discount } 
      });
      return updatedProduct;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  };

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, []);

  const value = {
    ...state,
    loadCategories,
    loadProducts,
    filterProductsByCategories,
    addCategory,
    updateProductDiscount
  };

  return (
    <ServiceContext.Provider value={value}>
      {children}
    </ServiceContext.Provider>
  );
};

export const useService = () => {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useService должен использоваться внутри ServiceProvider');
  }
  return context;
};