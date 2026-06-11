import { useAnalyticsContext } from '../context/AnalyticsContext.jsx';

export const useAnalytics = () => {
  const context = useAnalyticsContext();
  return context;
};
