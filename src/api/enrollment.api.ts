import { axiosClient } from './axiosClient';
import  type{ ApiResponse, EnrolledCourse } from '../types';

export const fetchMyCoursesApi = async (): Promise<EnrolledCourse[]> => {
  const res = await axiosClient.get<ApiResponse<EnrolledCourse[]>>('/enrollments/my-courses');
  return res.data.data;
};

export const selectCourseApi = async (courseId: number): Promise<unknown> => {
  const res = await axiosClient.post('/enrollments/select', { courseId });
  return res.data.data;
};

export const dropCourseApi = async (courseId: number): Promise<void> => {
  await axiosClient.delete(`/enrollments/drop/${courseId}`);
};
