import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { enrollmentsApi } from '../api/enrollments';
import { message } from 'antd';

export const useEnrollments = () => {
  return useQuery({
    queryKey: ['enrollments'],
    queryFn: () => enrollmentsApi.list({ page: 0, size: 50 }),
  });
};

export const useEnroll = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: enrollmentsApi.enroll,
    onSuccess: () => {
      message.success('Successfully enrolled!');
      queryClient.invalidateQueries({ queryKey: ['enrollments'] });
    },
    onError: (error: unknown) => {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Enrollment failed'
        : 'Enrollment failed';
      message.error(errorMessage);
    },
  });
};
