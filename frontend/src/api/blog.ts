import { apiClient } from './client';

export interface BlogPostResponse {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImageUrl?: string;
  author: {
    id: number;
    firstName: string;
    lastName: string;
    profileImageUrl?: string;
  };
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  publishedAt?: string;
  viewCount: number;
  readingTimeMinutes?: number;
  tags: string[];
  metaTitle?: string;
  metaDescription?: string;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPostRequest {
  title: string;
  excerpt?: string;
  content: string;
  featuredImageUrl?: string;
  status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  tags?: string[];
  isFeatured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  readingTimeMinutes?: number;
}

export const blogApi = {
  list: async (params?: { page?: number; size?: number; sortBy?: string; sortDir?: string }) => {
    const response = await apiClient.get('/blog/posts', { params });
    return response.data;
  },

  getBySlug: async (slug: string) => {
    const response = await apiClient.get(`/blog/posts/${slug}`);
    return response.data;
  },

  incrementView: async (slug: string) => {
    const response = await apiClient.post(`/blog/posts/${slug}/view`);
    return response.data;
  },

  search: async (query: string, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get('/blog/posts/search', { params: { q: query, ...params } });
    return response.data;
  },

  getByTag: async (tag: string, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get(`/blog/posts/tag/${tag}`, { params });
    return response.data;
  },

  getFeatured: async (limit?: number) => {
    const response = await apiClient.get('/blog/posts/featured', { params: { limit } });
    return response.data;
  },

  getTags: async () => {
    const response = await apiClient.get('/blog/tags');
    return response.data;
  },

  create: async (data: BlogPostRequest) => {
    const response = await apiClient.post('/blog/posts', data);
    return response.data;
  },

  update: async (id: number, data: BlogPostRequest) => {
    const response = await apiClient.put(`/blog/posts/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await apiClient.delete(`/blog/posts/${id}`);
    return response.data;
  },
};
