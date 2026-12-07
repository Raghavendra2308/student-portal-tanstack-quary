import { axiosClient } from './axiosClient';
import  type { ApiResponse, Course, CoursesListResponse, CourseSchedule } from '../types';


export interface CourseFormPayload {
  courseName: string;
  description: string;
  noOfDays: number;
  schedules: CourseSchedule[];
}

export const fetchCoursesApi = async (
  search = '',
  page = 1,
  limit = 10
): Promise<CoursesListResponse> => {
  const res = await axiosClient.get<ApiResponse<CoursesListResponse>>('/courses', {
    params: { search, page, limit },
  });
  return res.data.data;
};

export const createCourseApi = async (payload: CourseFormPayload): Promise<Course> => {
  const res = await axiosClient.post<ApiResponse<Course>>('/courses', payload);
  return res.data.data;
};

export const updateCourseApi = async ({
  id,
  payload,
}: {
  id: number;
  payload: CourseFormPayload;
}): Promise<Course> => {
  const res = await axiosClient.put<ApiResponse<Course>>(`/courses/${id}`, payload);
  return res.data.data;
};

export const deleteCourseApi = async (id: number): Promise<void> => {
  await axiosClient.delete(`/courses/${id}`);
};
