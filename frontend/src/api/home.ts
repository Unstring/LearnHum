import { apiClient } from './client';

export interface HomePageResponse {
  featuredCourses: any[];
  latestBlogPosts: any[];
  latestPressReleases: any[];
  statistics: {
    totalCourses: number;
    totalStudents: number;
    totalInstructors: number;
    totalCategories: number;
  };
  popularCategories: string[];
}

export const homeApi = {
  getHomePageData: async () => {
    const response = await apiClient.get('/home');
    return response.data;
  },
};
