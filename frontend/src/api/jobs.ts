import { apiClient } from './client';

export interface JobPostingResponse {
  id: number;
  title: string;
  slug: string;
  department: string;
  location: string;
  type: string;
  level: string;
  description: string;
  responsibilities: string;
  requirements: string;
  niceToHave?: string;
  benefits?: string;
  salaryRange?: string;
  isActive: boolean;
  isFeatured: boolean;
  applicationCount: number;
  postedAt: string;
  closingAt?: string;
  createdAt: string;
  updatedAt: string;
}

export const jobsApi = {
  getAllJobs: async () => {
    const response = await apiClient.get('/jobs');
    return response.data.data;
  },

  getJobBySlug: async (slug: string) => {
    const response = await apiClient.get(`/jobs/${slug}`);
    return response.data.data;
  },

  getAllDepartments: async () => {
    const response = await apiClient.get('/jobs/departments');
    return response.data.data;
  },
};
