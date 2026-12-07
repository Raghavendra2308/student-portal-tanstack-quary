import { axiosClient } from './axiosClient';


import type { ApiResponse, AuthResponseData } from '../types';




export interface LoginPayload {
  username: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
}

export const loginApi = async (payload: LoginPayload): Promise<AuthResponseData> => {
  const res = await axiosClient.post<ApiResponse<AuthResponseData>>('/auth/login', payload);
  return res.data.data;
};

export const registerApi = async (payload: RegisterPayload): Promise<AuthResponseData> => {
  const res = await axiosClient.post<ApiResponse<AuthResponseData>>('/auth/register', payload);
  return res.data.data;
};
