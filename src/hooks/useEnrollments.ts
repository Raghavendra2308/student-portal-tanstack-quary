import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  fetchMyCoursesApi,
  selectCourseApi,
  dropCourseApi,
} from '../api/enrollment.api';

export const useMyCoursesQuery = () => {
  return useQuery({
    queryKey: ['my-courses'],
    queryFn: fetchMyCoursesApi,
  });
};

export const useSelectCourseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (courseId: number) => selectCourseApi(courseId),
    onSuccess: () => {
      toast.success('Course selected successfully!');
      queryClient.invalidateQueries({ queryKey: ['my-courses'] });
    },
    onError: (error: any) => {
      // Displays exact Time-Clash error message from backend!
      const message = error.response?.data?.message || 'Failed to select course';
      toast.error(message, { duration: 4500 });
    },
  });
};

export const useDropCourseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (courseId: number) => dropCourseApi(courseId),
    onSuccess: () => {
      toast.success('Course dropped successfully');
      queryClient.invalidateQueries({ queryKey: ['my-courses'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to drop course');
    },
  });
};
