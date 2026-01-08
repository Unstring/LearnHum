import apiClient from './client';
import type { ApiResponse, AuditLog } from '../types';

export const auditApi = {
  // List system audit logs (admin only)
  listSystemLogs: async (page = 0, size = 20, filters?: {
    action?: string;
    actorEmail?: string;
    resourceType?: string;
    startDate?: string;
    endDate?: string;
  }) => {
    const response = await apiClient.get<ApiResponse<AuditLog[]>>('/audit/system/list', {
      params: { page, size, ...filters },
    });
    return response.data;
  },

  // List organization audit logs
  listOrgLogs: async (organizationId: string, page = 0, size = 20, filters?: {
    action?: string;
    actorEmail?: string;
    resourceType?: string;
    startDate?: string;
    endDate?: string;
  }) => {
    const response = await apiClient.get<ApiResponse<AuditLog[]>>(
      `/audit/organization/${organizationId}/list`,
      { params: { page, size, ...filters } }
    );
    return response.data;
  },

  // Get audit log by ID
  fetch: async (id: string) => {
    const response = await apiClient.get<ApiResponse<AuditLog>>(`/audit/fetch/${id}`);
    return response.data;
  },
};
