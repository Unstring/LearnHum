import { apiClient } from './client';

export interface PressReleaseResponse {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImageUrl?: string;
  category: string;
  location?: string;
  releaseDate: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  viewCount: number;
  contact?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  metaTitle?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export const pressApi = {
  list: async (params?: { page?: number; size?: number; sortBy?: string; sortDir?: string }) => {
    const response = await apiClient.get('/press', { params });
    return response.data;
  },

  getBySlug: async (slug: string) => {
    const response = await apiClient.get(`/press/${slug}`);
    return response.data;
  },

  incrementView: async (slug: string) => {
    const response = await apiClient.post(`/press/${slug}/view`);
    return response.data;
  },

  search: async (query: string, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get('/press/search', { params: { q: query, ...params } });
    return response.data;
  },

  getByCategory: async (category: string, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get(`/press/category/${category}`, { params });
    return response.data;
  },

  getCategories: async () => {
    const response = await apiClient.get('/press/categories');
    return response.data;
  },
};
