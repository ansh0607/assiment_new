import { useFormContext } from '../context/FormContext.jsx';
import { useEffect } from 'react';

export const useForms = () => {
  const context = useFormContext();

  useEffect(() => {
    if (context.forms.length === 0 && !context.loading) {
      context.fetchForms();
    }
  }, []);

  return context;
};
