import { apiClient } from './client';
import type { ApiResponse } from '../types';

export interface CategoryResponse {
  id: string;
  name: string;
  slug: string;
  description?: string;
  iconUrl?: string;
  displayOrder: number;
  active: boolean;
  courseCount?: number;
}

export const categoriesApi = {
  list: async () => {
    const response = await apiClient.get<ApiResponse<CategoryResponse[]>>('/categories/list');
    return response.data;
  },

  fetchBySlug: async (slug: string) => {
    const response = await apiClient.get<ApiResponse<CategoryResponse>>(`/categories/${slug}`);
    return response.data;
  },
};
