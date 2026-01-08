import { apiClient } from './client';
import type { ApiResponse } from '../types';

export interface SubscriptionPlanResponse {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  durationDays: number;
  trialDays: number;
  featured: boolean;
  features: string[];
  maxCourses?: number;
  unlimitedAccess: boolean;
}

export interface SubscriptionResponse {
  id: string;
  status: 'ACTIVE' | 'CANCELLED' | 'EXPIRED' | 'PAST_DUE' | 'TRIALING';
  startDate: string;
  endDate?: string;
  trialEndDate?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  autoRenew: boolean;
  plan: {
    id: string;
    name: string;
    slug: string;
  };
}

export const subscriptionsApi = {
  listPlans: async () => {
    const response = await apiClient.get<ApiResponse<SubscriptionPlanResponse[]>>('/subscriptions/plans/list');
    return response.data;
  },

  fetchPlan: async (slug: string) => {
    const response = await apiClient.get<ApiResponse<SubscriptionPlanResponse>>(
      `/subscriptions/plans/fetch/${slug}`
    );
    return response.data;
  },

  subscribe: async (planId: string) => {
    const response = await apiClient.post<ApiResponse<SubscriptionResponse>>(
      `/subscriptions/create/${planId}`
    );
    return response.data;
  },

  fetchMySubscription: async () => {
    const response = await apiClient.get<ApiResponse<SubscriptionResponse>>('/subscriptions/fetch/my');
    return response.data;
  },

  listMySubscriptions: async () => {
    const response = await apiClient.get<ApiResponse<SubscriptionResponse[]>>('/subscriptions/list/my');
    return response.data;
  },

  cancel: async (subscriptionId: string, reason?: string) => {
    const response = await apiClient.put<ApiResponse<SubscriptionResponse>>(
      `/subscriptions/cancel/${subscriptionId}`,
      null,
      { params: { reason } }
    );
    return response.data;
  },
};
