import apiClient from './client';
import type { ApiResponse, User } from '../types';

export const usersApi = {
  // List users (admin only)
  list: async (page = 0, size = 20, search?: string) => {
    const response = await apiClient.get<ApiResponse<User[]>>('/users/list', {
      params: { page, size, search },
    });
    return response.data;
  },

  // Get user by ID
  fetch: async (id: string) => {
    const response = await apiClient.get<ApiResponse<User>>(`/users/fetch/${id}`);
    return response.data;
  },

  // Get current user profile
  getProfile: async () => {
    const response = await apiClient.get<ApiResponse<User>>('/users/profile');
    return response.data;
  },

  // Update profile
  updateProfile: async (data: { firstName?: string; lastName?: string; profileImageUrl?: string }) => {
    const response = await apiClient.put<ApiResponse<User>>('/users/profile', data);
    return response.data;
  },

  // Update user (admin only)
  update: async (id: string, data: Partial<User>) => {
    const response = await apiClient.put<ApiResponse<User>>(`/users/update/${id}`, data);
    return response.data;
  },

  // Delete user (admin only)
  delete: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/users/delete/${id}`);
    return response.data;
  },

  // Assign roles to user (admin only)
  assignRoles: async (userId: string, roleIds: string[]) => {
    const response = await apiClient.post<ApiResponse<User>>(`/users/${userId}/roles`, {
      roleIds,
    });
    return response.data;
  },
};
