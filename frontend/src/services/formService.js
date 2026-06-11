import api from './api';
import { getFromCache, setToCache } from '../utils/cache';

export const formService = {
  async getAllForms() {
    const cacheKey = 'forms';
    const cached = getFromCache(cacheKey);
    if (cached) return cached;

    const response = await api.get('/forms');
    setToCache(cacheKey, response.data.data);
    return response.data.data;
  },

  async getFormById(id) {
    const cacheKey = `form_${id}`;
    const cached = getFromCache(cacheKey);
    if (cached) return cached;

    const response = await api.get(`/forms/${id}`);
    setToCache(cacheKey, response.data.data);
    return response.data.data;
  },

  async getFormBySlug(slug) {
    const cacheKey = `form_slug_${slug}`;
    const cached = getFromCache(cacheKey);
    if (cached) return cached;

    const response = await api.get(`/forms/share/${slug}`);
    setToCache(cacheKey, response.data.data);
    return response.data.data;
  },

  async createForm(formData) {
    const response = await api.post('/forms', formData);
    this.clearCache();
    return response.data.data;
  },

  async updateForm(id, formData) {
    const response = await api.put(`/forms/${id}`, formData);
    this.clearCache();
    return response.data.data;
  },

  async deleteForm(id) {
    await api.delete(`/forms/${id}`);
    this.clearCache();
  },

  clearCache() {
    localStorage.removeItem('forms');
  }
};
