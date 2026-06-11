import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { responseService } from '../services/responseService';

const ResponseContext = createContext();

const initialState = {
  responses: [],
  pagination: null,
  loading: false,
  error: null,
  success: null
};

const responseReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_SUCCESS':
      return { ...state, success: action.payload, loading: false };
    case 'SET_RESPONSES':
      return { ...state, responses: action.payload.responses, pagination: action.payload.pagination, loading: false };
    case 'ADD_RESPONSE':
      return { ...state, responses: [action.payload, ...state.responses], loading: false };
    case 'CLEAR_MESSAGES':
      return { ...state, error: null, success: null };
    default:
      return state;
  }
};

export const ResponseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(responseReducer, initialState);

  const fetchResponsesByFormId = useCallback(async (formId, page = 1, limit = 10) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const result = await responseService.getResponsesByFormId(formId, page, limit);
      dispatch({ type: 'SET_RESPONSES', payload: result });
      return result;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const createResponse = useCallback(async (formId, answers) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await responseService.createResponse(formId, answers);
      dispatch({ type: 'ADD_RESPONSE', payload: response });
      dispatch({ type: 'SET_SUCCESS', payload: 'Response submitted successfully' });
      return response;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const clearMessages = useCallback(() => {
    dispatch({ type: 'CLEAR_MESSAGES' });
  }, []);

  const value = {
    ...state,
    fetchResponsesByFormId,
    createResponse,
    clearMessages
  };

  return <ResponseContext.Provider value={value}>{children}</ResponseContext.Provider>;
};

export const useResponseContext = () => {
  const context = useContext(ResponseContext);
  if (!context) {
    throw new Error('useResponseContext must be used within a ResponseProvider');
  }
  return context;
};
