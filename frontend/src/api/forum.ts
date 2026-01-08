import { apiClient } from './client';

export interface ForumCategoryResponse {
  id: number;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
  displayOrder: number;
  isActive: boolean;
  topicCount: number;
  postCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ForumTopicResponse {
  id: number;
  title: string;
  slug: string;
  content: string;
  category: ForumCategoryResponse;
  author: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl?: string;
  };
  isPinned: boolean;
  isLocked: boolean;
  isSolved: boolean;
  viewCount: number;
  replyCount: number;
  lastReplyAt?: string;
  lastReplyBy?: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ForumReplyResponse {
  id: number;
  content: string;
  author: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl?: string;
  };
  parentReplyId?: number;
  isSolution: boolean;
  likeCount: number;
  createdAt: string;
  updatedAt: string;
  replies?: ForumReplyResponse[];
}

export interface ForumTopicRequest {
  title: string;
  content: string;
  categoryId: number;
}

export interface ForumReplyRequest {
  content: string;
  parentReplyId?: number;
}

export const forumApi = {
  // Categories
  getCategories: async () => {
    const response = await apiClient.get('/forum/categories');
    return response.data;
  },

  getCategoryBySlug: async (slug: string) => {
    const response = await apiClient.get(`/forum/categories/${slug}`);
    return response.data;
  },

  // Topics
  getTopics: async (params?: { page?: number; size?: number; sortBy?: string; sortDir?: string }) => {
    const response = await apiClient.get('/forum/topics', { params });
    return response.data;
  },

  getTopicsByCategory: async (categoryId: number, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get(`/forum/topics/category/${categoryId}`, { params });
    return response.data;
  },

  searchTopics: async (query: string, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get('/forum/topics/search', { params: { q: query, ...params } });
    return response.data;
  },

  getTopicBySlug: async (slug: string) => {
    const response = await apiClient.get(`/forum/topics/${slug}`);
    return response.data;
  },

  incrementTopicView: async (slug: string) => {
    const response = await apiClient.post(`/forum/topics/${slug}/view`);
    return response.data;
  },

  createTopic: async (data: ForumTopicRequest) => {
    const response = await apiClient.post('/forum/topics', data);
    return response.data;
  },

  deleteTopic: async (id: number) => {
    const response = await apiClient.delete(`/forum/topics/${id}`);
    return response.data;
  },

  // Replies
  getReplies: async (topicId: number, params?: { page?: number; size?: number }) => {
    const response = await apiClient.get(`/forum/topics/${topicId}/replies`, { params });
    return response.data;
  },

  createReply: async (topicId: number, data: ForumReplyRequest) => {
    const response = await apiClient.post(`/forum/topics/${topicId}/replies`, data);
    return response.data;
  },

  deleteReply: async (id: number) => {
    const response = await apiClient.delete(`/forum/replies/${id}`);
    return response.data;
  },
};
