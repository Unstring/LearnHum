import apiClient from './client';
import type { ApiResponse, Role, Permission } from '../types';

export const rolesApi = {
  // List roles
  list: async (page = 0, size = 50) => {
    const response = await apiClient.get<ApiResponse<Role[]>>('/roles/list', {
      params: { page, size },
    });
    return response.data;
  },

  // Get role by ID
  fetch: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Role>>(`/roles/fetch/${id}`);
    return response.data;
  },

  // Create role
  create: async (data: { name: string; description?: string; permissionIds: string[] }) => {
    const response = await apiClient.post<ApiResponse<Role>>('/roles/create', data);
    return response.data;
  },

  // Update role
  update: async (id: string, data: { name?: string; description?: string; permissionIds?: string[] }) => {
    const response = await apiClient.put<ApiResponse<Role>>(`/roles/update/${id}`, data);
    return response.data;
  },

  // Delete role
  delete: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/roles/delete/${id}`);
    return response.data;
  },

  // List all permissions
  listPermissions: async () => {
    const response = await apiClient.get<ApiResponse<Permission[]>>('/roles/permissions');
    return response.data;
  },

  // Assign permissions to role
  assignPermissions: async (roleId: string, permissionIds: string[]) => {
    const response = await apiClient.post<ApiResponse<Role>>(`/roles/${roleId}/permissions`, {
      permissionIds,
    });
    return response.data;
  },
};
