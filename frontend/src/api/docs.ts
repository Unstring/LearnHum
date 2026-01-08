import { apiClient } from './client';

export interface DocumentationSection {
  id: number;
  title: string;
  sectionKey: string;
  content: string;
  icon: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export const docsApi = {
  getAllSections: async (): Promise<DocumentationSection[]> => {
    const response = await apiClient.get('/docs');
    return response.data.data;
  },

  getSectionByKey: async (sectionKey: string): Promise<DocumentationSection> => {
    const response = await apiClient.get(`/docs/${sectionKey}`);
    return response.data.data;
  },
};
