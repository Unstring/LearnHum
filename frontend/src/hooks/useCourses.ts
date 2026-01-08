import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { coursesApi, type CourseRequest } from '../api/courses';
import { message } from 'antd';

export const useCourses = (page = 0, size = 12, search?: string, level?: string) => {
  return useQuery({
    queryKey: ['courses', page, size, search, level],
    queryFn: () => {
      const params: Record<string, string | number> = { page, size };
      if (search) params.search = search;
      if (level) params.level = level;
      return coursesApi.list(params);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCourse = (id: string) => {
  return useQuery({
    queryKey: ['course', id],
    queryFn: () => coursesApi.fetchById(id),
    enabled: !!id,
  });
};

export const useCreateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: coursesApi.create,
    onSuccess: () => {
      message.success('Course created successfully');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
    onError: (error: unknown) => {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Failed to create course'
        : 'Failed to create course';
      message.error(errorMessage);
    },
  });
};

export const useUpdateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CourseRequest }) => coursesApi.update(id, data),
    onSuccess: () => {
      message.success('Course updated successfully');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
    onError: (error: unknown) => {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Failed to update course'
        : 'Failed to update course';
      message.error(errorMessage);
    },
  });
};
