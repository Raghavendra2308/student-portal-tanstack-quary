export type Role = 'STUDENT' | 'ADMIN';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  role: Role;
}

export interface AuthResponseData {
  token: string;
  user: User;
}

export interface CourseSchedule {
  id?: number;
  courseId?: number;
  date: string; // "YYYY-MM-DD" or ISO string
  startTime: string; // "10:00"
  endTime?: string | null; // "11:00"
}

export interface Course {
  id: number;
  courseName: string;
  description: string;
  noOfDays: number;
  createdAt?: string;
  schedules: CourseSchedule[];
}

export interface EnrolledCourse extends Course {
  enrollmentId: number;
  enrolledAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CoursesListResponse {
  courses: Course[];
  pagination: PaginationMeta;
}

export interface ApiResponse<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data: T;
}
