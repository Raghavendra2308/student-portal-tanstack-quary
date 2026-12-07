import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { loginApi, registerApi } from '../api/auth.api';
import type { LoginPayload, RegisterPayload } from '../api/auth.api';
import type { AuthResponseData } from '../types';

export const useLoginMutation = (onSuccessCallback: (data: AuthResponseData) => void) => {
  return useMutation({
    mutationFn: (payload: LoginPayload) => loginApi(payload),
    onSuccess: (data) => {
      toast.success(`Welcome back, ${data.user.firstName}!`);
      onSuccessCallback(data);
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
    },
  });
};

export const useRegisterMutation = (onSuccessCallback: (data: AuthResponseData) => void) => {
  return useMutation({
    mutationFn: (payload: RegisterPayload) => registerApi(payload),
    onSuccess: (data) => {
      toast.success('Registration successful!');
      onSuccessCallback(data);
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Registration failed';
      toast.error(message);
    },
  });
};
