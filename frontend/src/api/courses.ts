import { apiClient } from './client';
import type { ApiResponse, PaginationParams } from '../types';

export interface CourseFilterRequest {
  search?: string;
  categories?: string[];
  levels?: ('BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'ALL_LEVELS')[];
  minPrice?: number;
  maxPrice?: number;
  isFree?: boolean;
  pricingType?: 'FREE' | 'ONE_TIME' | 'SUBSCRIPTION_ONLY';
  minRating?: number;
  minDuration?: number;
  maxDuration?: number;
  languages?: string[];
  featuredOnly?: boolean;
  instructorId?: string;
  tags?: string[];
  sortBy?: 'price' | 'rating' | 'popularity' | 'newest' | 'title';
  sortDirection?: 'asc' | 'desc';
  page?: number;
  size?: number;
}

export interface CourseRequest {
  title: string;
  shortDescription?: string;
  description?: string;
  thumbnailUrl?: string;
  previewVideoUrl?: string;
  level?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'ALL_LEVELS';
  pricingType?: 'FREE' | 'ONE_TIME' | 'SUBSCRIPTION_ONLY';
  price?: number;
  discountPrice?: number;
  language?: string;
  categoryId?: string;
  tags?: string[];
  requirements?: string[];
  objectives?: string[];
}

export interface CourseResponse {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  description?: string;
  thumbnailUrl?: string;
  previewVideoUrl?: string;
  level: string;
  status: 'DRAFT' | 'PENDING_REVIEW' | 'PUBLISHED' | 'ARCHIVED';
  pricingType: string;
  price?: number;
  discountPrice?: number;
  language?: string;
  durationMinutes?: number;
  featured: boolean;
  averageRating: number;
  totalRatings: number;
  totalEnrollments: number;
  instructor: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl?: string;
    bio?: string;
  };
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  tags: string[];
  requirements: string[];
  objectives: string[];
  sections: Array<{
    id: string;
    title: string;
    description?: string;
    displayOrder: number;
    lessons: Array<{
      id: string;
      title: string;
      type: string;
      durationMinutes: number;
      displayOrder: number;
      previewable: boolean;
    }>;
  }>;
  createdAt: string;
  updatedAt: string;
}

export const coursesApi = {
  list: async (params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<CourseResponse[]>>('/courses/list', { params });
    return response.data;
  },

  search: async (query: string, params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<CourseResponse[]>>('/courses/search', {
      params: { q: query, ...params },
    });
    return response.data;
  },

  fetchById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<CourseResponse>>(`/courses/fetch/${id}`);
    return response.data;
  },

  fetchBySlug: async (slug: string) => {
    const response = await apiClient.get<ApiResponse<CourseResponse>>(`/courses/fetch/slug/${slug}`);
    return response.data;
  },

  create: async (data: CourseRequest) => {
    const response = await apiClient.post<ApiResponse<CourseResponse>>('/courses/create', data);
    return response.data;
  },

  update: async (id: string, data: CourseRequest) => {
    const response = await apiClient.put<ApiResponse<CourseResponse>>(`/courses/update/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/courses/delete/${id}`);
    return response.data;
  },

  publish: async (id: string) => {
    const response = await apiClient.post<ApiResponse<CourseResponse>>(`/courses/publish/${id}`);
    return response.data;
  },

  archive: async (id: string) => {
    const response = await apiClient.post<ApiResponse<CourseResponse>>(`/courses/archive/${id}`);
    return response.data;
  },

  filter: async (filterRequest: CourseFilterRequest) => {
    const response = await apiClient.post<ApiResponse<CourseResponse[]>>('/courses/filter', filterRequest);
    return response.data;
  },
};
