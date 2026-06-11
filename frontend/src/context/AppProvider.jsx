import React from 'react';
import { FormProvider } from './FormContext';
import { ResponseProvider } from './ResponseContext';
import { AnalyticsProvider } from './AnalyticsContext';

export const AppProvider = ({ children }) => {
  return (
    <FormProvider>
      <ResponseProvider>
        <AnalyticsProvider>
          {children}
        </AnalyticsProvider>
      </ResponseProvider>
    </FormProvider>
  );
};
