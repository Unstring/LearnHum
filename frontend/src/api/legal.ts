import { apiClient } from './client';

export interface LegalPageResponse {
  id: number;
  pageType: 'TERMS_OF_SERVICE' | 'PRIVACY_POLICY' | 'COOKIE_POLICY' | 'REFUND_POLICY' | 'ACCESSIBILITY_STATEMENT';
  title: string;
  content: string;
  version: string;
  effectiveDate: string;
  lastUpdated: string;
  metaTitle?: string;
  metaDescription?: string;
}

export const legalApi = {
  getByType: async (type: string) => {
    const response = await apiClient.get(`/legal/${type}`);
    return response.data;
  },

  getTerms: async () => {
    const response = await apiClient.get('/legal/terms');
    return response.data;
  },

  getPrivacy: async () => {
    const response = await apiClient.get('/legal/privacy');
    return response.data;
  },

  getCookies: async () => {
    const response = await apiClient.get('/legal/cookies');
    return response.data;
  },

  getRefunds: async () => {
    const response = await apiClient.get('/legal/refunds');
    return response.data;
  },

  getAccessibility: async () => {
    const response = await apiClient.get('/legal/accessibility');
    return response.data;
  },
};
