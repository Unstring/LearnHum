import { apiClient } from './client';
import type { ApiResponse, PaginationParams } from '../types';

export interface OrganizationRequest {
  name: string;
  description?: string;
  logoUrl?: string;
  website?: string;
}

export interface OrganizationResponse {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logoUrl?: string;
  website?: string;
  active: boolean;
  owner: {
    id: string;
    email: string;
    fullName: string;
  };
  memberCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface MemberResponse {
  id: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    profileImageUrl?: string;
  };
  role: {
    id: string;
    name: string;
    description?: string;
  };
  status: 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'REMOVED';
  joinedAt?: string;
  invitedAt: string;
  invitedByEmail: string;
}

export interface MemberRequest {
  email: string;
  roleId: string;
}

export const organizationsApi = {
  listMy: async () => {
    const response = await apiClient.get<ApiResponse<OrganizationResponse[]>>('/organizations/list/my');
    return response.data;
  },

  fetchById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<OrganizationResponse>>(`/organizations/fetch/${id}`);
    return response.data;
  },

  fetchBySlug: async (slug: string) => {
    const response = await apiClient.get<ApiResponse<OrganizationResponse>>(
      `/organizations/fetch/slug/${slug}`
    );
    return response.data;
  },

  create: async (data: OrganizationRequest) => {
    const response = await apiClient.post<ApiResponse<OrganizationResponse>>('/organizations/create', data);
    return response.data;
  },

  update: async (id: string, data: OrganizationRequest) => {
    const response = await apiClient.put<ApiResponse<OrganizationResponse>>(
      `/organizations/update/${id}`,
      data
    );
    return response.data;
  },

  delete: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/organizations/delete/${id}`);
    return response.data;
  },

  switchContext: async (id: string) => {
    const response = await apiClient.post<ApiResponse<void>>(`/organizations/switch/${id}`);
    return response.data;
  },

  clearContext: async () => {
    const response = await apiClient.post<ApiResponse<void>>('/organizations/switch/clear');
    return response.data;
  },

  // Members
  listMembers: async (organizationId: string, params?: PaginationParams) => {
    const response = await apiClient.get<ApiResponse<MemberResponse[]>>(
      `/organizations/${organizationId}/members/list`,
      { params }
    );
    return response.data;
  },

  inviteMember: async (organizationId: string, data: MemberRequest) => {
    const response = await apiClient.post<ApiResponse<MemberResponse>>(
      `/organizations/${organizationId}/members/invite`,
      data
    );
    return response.data;
  },

  acceptInvitation: async (organizationId: string) => {
    const response = await apiClient.post<ApiResponse<MemberResponse>>(
      `/organizations/${organizationId}/members/accept`
    );
    return response.data;
  },

  removeMember: async (organizationId: string, memberId: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(
      `/organizations/${organizationId}/members/${memberId}`
    );
    return response.data;
  },

  updateMemberRole: async (organizationId: string, memberId: string, roleId: string) => {
    const response = await apiClient.put<ApiResponse<MemberResponse>>(
      `/organizations/${organizationId}/members/${memberId}/role/${roleId}`
    );
    return response.data;
  },
};
