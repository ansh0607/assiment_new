import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { analyticsService } from '../services/analyticsService';

const AnalyticsContext = createContext();

const initialState = {
  analytics: null,
  loading: false,
  error: null
};

const analyticsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_ANALYTICS':
      return { ...state, analytics: action.payload, loading: false };
    default:
      return state;
  }
};

export const AnalyticsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(analyticsReducer, initialState);

  const fetchFormAnalytics = useCallback(async (formId) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const analytics = await analyticsService.getFormAnalytics(formId);
      dispatch({ type: 'SET_ANALYTICS', payload: analytics });
      return analytics;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const value = {
    ...state,
    fetchFormAnalytics
  };

  return <AnalyticsContext.Provider value={value}>{children}</AnalyticsContext.Provider>;
};

export const useAnalyticsContext = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalyticsContext must be used within an AnalyticsProvider');
  }
  return context;
};
