import api from './api';

export const responseService = {
  async getResponsesByFormId(formId, page = 1, limit = 10) {
    const response = await api.get(`/responses/${formId}`, {
      params: { page, limit }
    });
    return response.data.data;
  },

  async createResponse(formId, answers) {
    const response = await api.post(`/responses/${formId}`, { answers });
    return response.data.data;
  }
};
