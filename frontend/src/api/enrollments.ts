import { apiClient } from './client';
import type { ApiResponse, PaginationParams } from '../types';

export interface EnrollmentResponse {
  id: string;
  courseId: string;
  courseTitle: string;
  courseThumbnail?: string;
  status: 'ACTIVE' | 'COMPLETED' | 'EXPIRED' | 'REFUNDED';
  progressPercentage: number;
  enrolledAt: string;
  completedAt?: string;
  expiresAt?: string;
}

export interface LessonProgressRequest {
  lessonId: string;
  completed: boolean;
  watchedSeconds?: number;
}

export const enrollmentsApi = {
  list: async (params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<EnrollmentResponse[]>>('/enrollments/list', { params });
    return response.data;
  },

  fetchById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<EnrollmentResponse>>(`/enrollments/fetch/${id}`);
    return response.data;
  },

  enroll: async (courseId: string) => {
    const response = await apiClient.post<ApiResponse<EnrollmentResponse>>(`/enrollments/create/${courseId}`);
    return response.data;
  },

  updateProgress: async (enrollmentId: string, progress: LessonProgressRequest) => {
    const response = await apiClient.put<ApiResponse<void>>(
      `/enrollments/update/${enrollmentId}/progress`,
      progress
    );
    return response.data;
  },

  checkAccess: async (courseId: string) => {
    const response = await apiClient.get<ApiResponse<boolean>>(`/enrollments/check-access/${courseId}`);
    return response.data;
  },
};
