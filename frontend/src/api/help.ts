import { apiClient } from './client';

export interface HelpCategoryResponse {
  id: number;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
  displayOrder: number;
  isActive: boolean;
  articleCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface HelpArticleResponse {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  category: HelpCategoryResponse;
  icon?: string;
  displayOrder: number;
  isPublished: boolean;
  isFeatured: boolean;
  viewCount: number;
  helpfulCount: number;
  notHelpfulCount: number;
  author?: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface HelpArticleRequest {
  title: string;
  content: string;
  excerpt?: string;
  categoryId: number;
  icon?: string;
  displayOrder?: number;
  isPublished?: boolean;
  isFeatured?: boolean;
}

export interface HelpCategoryRequest {
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  displayOrder?: number;
  isActive?: boolean;
}

export const helpApi = {
  // Public endpoints
  getCategories: async () => {
    const response = await apiClient.get('/help/categories');
    return response.data;
  },

  getCategoryBySlug: async (slug: string) => {
    const response = await apiClient.get(`/help/categories/${slug}`);
    return response.data;
  },

  getArticles: async (params?: { page?: number; size?: number }) => {
    const response = await apiClient.get('/help/articles', { params });
    return response.data;
  },

  getArticlesByCategory: async (categoryId: number, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get(`/help/articles/category/${categoryId}`, { params });
    return response.data;
  },

  searchArticles: async (query: string, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get('/help/articles/search', { params: { q: query, ...params } });
    return response.data;
  },

  getArticleBySlug: async (slug: string) => {
    const response = await apiClient.get(`/help/articles/${slug}`);
    return response.data;
  },

  getFeaturedArticles: async (limit?: number) => {
    const response = await apiClient.get('/help/articles/featured', { params: { limit } });
    return response.data;
  },

  incrementArticleView: async (slug: string) => {
    const response = await apiClient.post(`/help/articles/${slug}/view`);
    return response.data;
  },

  markArticleHelpful: async (slug: string, helpful: boolean) => {
    const response = await apiClient.post(`/help/articles/${slug}/feedback`, null, { params: { helpful } });
    return response.data;
  },

  // Admin endpoints (Super Admin only)
  getArticlesForAdmin: async (params?: { page?: number; size?: number }) => {
    const response = await apiClient.get('/help/admin/articles', { params });
    return response.data;
  },

  getArticleBySlugForAdmin: async (slug: string) => {
    const response = await apiClient.get(`/help/admin/articles/${slug}`);
    return response.data;
  },

  createArticle: async (data: HelpArticleRequest) => {
    const response = await apiClient.post('/help/admin/articles', data);
    return response.data;
  },

  updateArticle: async (id: number, data: HelpArticleRequest) => {
    const response = await apiClient.put(`/help/admin/articles/${id}`, data);
    return response.data;
  },

  deleteArticle: async (id: number) => {
    const response = await apiClient.delete(`/help/admin/articles/${id}`);
    return response.data;
  },

  createCategory: async (data: HelpCategoryRequest) => {
    const response = await apiClient.post('/help/admin/categories', data);
    return response.data;
  },

  updateCategory: async (id: number, data: HelpCategoryRequest) => {
    const response = await apiClient.put(`/help/admin/categories/${id}`, data);
    return response.data;
  },

  deleteCategory: async (id: number) => {
    const response = await apiClient.delete(`/help/admin/categories/${id}`);
    return response.data;
  },
};
