import { apiClient } from './client';

export interface CareerApplicationRequest {
  fullName: string;
  email: string;
  phone?: string;
  location: string;
  linkedinUrl: string;
  portfolioUrl?: string;
  githubUrl?: string;
  resumeUrl?: string;
  customUrls?: Record<string, string>;
  yearsOfExperience: number;
  currentRole: string;
  currentCompany?: string;
  skills?: string;
  coverLetter?: string;
  jobId?: number;
}

export interface CareerApplicationResponse {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  location: string;
  linkedinUrl: string;
  portfolioUrl?: string;
  githubUrl?: string;
  resumeUrl?: string;
  customUrls?: Record<string, string>;
  yearsOfExperience: number;
  currentRole: string;
  currentCompany?: string;
  skills?: string;
  coverLetter?: string;
  status: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export const careersApi = {
  submitApplication: async (data: CareerApplicationRequest) => {
    const { jobId, ...applicationData } = data;
    const url = jobId ? `/careers/apply?jobId=${jobId}` : '/careers/apply';
    const response = await apiClient.post(url, applicationData);
    return response.data;
  },

  // Admin endpoints
  getAllApplications: async (params?: { page?: number; size?: number; sortBy?: string; sortDir?: string }) => {
    const response = await apiClient.get('/careers/applications', { params });
    return response.data;
  },

  getApplicationsByStatus: async (status: string, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get(`/careers/applications/status/${status}`, { params });
    return response.data;
  },

  searchApplications: async (query: string, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get('/careers/applications/search', { params: { q: query, ...params } });
    return response.data;
  },

  getApplicationById: async (id: number) => {
    const response = await apiClient.get(`/careers/applications/${id}`);
    return response.data;
  },

  updateApplicationStatus: async (id: number, status: string, notes?: string) => {
    const response = await apiClient.put(`/careers/applications/${id}/status`, null, { params: { status, notes } });
    return response.data;
  },

  deleteApplication: async (id: number) => {
    const response = await apiClient.delete(`/careers/applications/${id}`);
    return response.data;
  },
};
