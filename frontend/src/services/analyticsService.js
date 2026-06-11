import api from './api';

export const analyticsService = {
  async getFormAnalytics(formId) {
    const response = await api.get(`/analytics/${formId}`);
    return response.data.data;
  }
};
