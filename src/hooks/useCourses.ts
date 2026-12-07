import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  fetchCoursesApi,
  createCourseApi,
  updateCourseApi,
  deleteCourseApi,
} from '../api/course.api';
import type { CourseFormPayload } from '../api/course.api';

export const useCoursesQuery = (search: string, page: number, limit = 8) => {
  return useQuery({
    queryKey: ['courses', search, page, limit],
    queryFn: () => fetchCoursesApi(search, page, limit),
    placeholderData: keepPreviousData, // Smooth pagination without flickering
  });
};

export const useCreateCourseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CourseFormPayload) => createCourseApi(payload),
    onSuccess: () => {
      toast.success('Course published successfully!');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create course');
    },
  });
};

export const useUpdateCourseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: CourseFormPayload }) =>
      updateCourseApi({ id, payload }),
    onSuccess: () => {
      toast.success('Course updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      queryClient.invalidateQueries({ queryKey: ['my-courses'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update course');
    },
  });
};

export const useDeleteCourseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteCourseApi(id),
    onSuccess: () => {
      toast.success('Course deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      queryClient.invalidateQueries({ queryKey: ['my-courses'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete course');
    },
  });
};
