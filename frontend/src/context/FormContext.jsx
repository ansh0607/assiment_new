import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { formService } from '../services/formService';

const FormContext = createContext();

const initialState = {
  forms: [],
  currentForm: null,
  loading: false,
  error: null,
  success: null
};

const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_SUCCESS':
      return { ...state, success: action.payload, loading: false };
    case 'SET_FORMS':
      return { ...state, forms: action.payload, loading: false };
    case 'SET_CURRENT_FORM':
      return { ...state, currentForm: action.payload, loading: false };
    case 'ADD_FORM':
      return { ...state, forms: [action.payload, ...state.forms], loading: false };
    case 'UPDATE_FORM':
      return {
        ...state,
        forms: state.forms.map(f => f._id === action.payload._id ? action.payload : f),
        currentForm: state.currentForm?._id === action.payload._id ? action.payload : state.currentForm,
        loading: false
      };
    case 'DELETE_FORM':
      return {
        ...state,
        forms: state.forms.filter(f => f._id !== action.payload),
        currentForm: state.currentForm?._id === action.payload ? null : state.currentForm,
        loading: false
      };
    case 'CLEAR_MESSAGES':
      return { ...state, error: null, success: null };
    default:
      return state;
  }
};

export const FormProvider = ({ children }) => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const fetchForms = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const forms = await formService.getAllForms();
      dispatch({ type: 'SET_FORMS', payload: forms });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  }, []);

  const fetchFormById = useCallback(async (id) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const form = await formService.getFormById(id);
      dispatch({ type: 'SET_CURRENT_FORM', payload: form });
      return form;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const fetchFormBySlug = useCallback(async (slug) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const form = await formService.getFormBySlug(slug);
      dispatch({ type: 'SET_CURRENT_FORM', payload: form });
      return form;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const createForm = useCallback(async (formData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const form = await formService.createForm(formData);
      dispatch({ type: 'ADD_FORM', payload: form });
      dispatch({ type: 'SET_SUCCESS', payload: 'Form created successfully' });
      return form;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const updateForm = useCallback(async (id, formData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const form = await formService.updateForm(id, formData);
      dispatch({ type: 'UPDATE_FORM', payload: form });
      dispatch({ type: 'SET_SUCCESS', payload: 'Form updated successfully' });
      return form;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const deleteForm = useCallback(async (id) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      await formService.deleteForm(id);
      dispatch({ type: 'DELETE_FORM', payload: id });
      dispatch({ type: 'SET_SUCCESS', payload: 'Form deleted successfully' });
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
    fetchForms,
    fetchFormById,
    fetchFormBySlug,
    createForm,
    updateForm,
    deleteForm,
    clearMessages
  };

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
};

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
};
