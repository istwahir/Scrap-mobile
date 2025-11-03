import axiosInstance, { ApiResponse } from './axios.config';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'citizen' | 'collector';
}

export interface OTPVerificationData {
  phone: string;
  otp: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: 'citizen' | 'collector' | 'admin';
    points?: number;
    avatar?: string;
  };
}

// Login
export const login = async (credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> => {
  const response = await axiosInstance.post('/auth/login', credentials);
  return response.data;
};

// Register
export const register = async (data: RegisterData): Promise<ApiResponse<AuthResponse>> => {
  const response = await axiosInstance.post('/auth/register', data);
  return response.data;
};

// Logout
export const logout = async (): Promise<ApiResponse> => {
  const response = await axiosInstance.post('/auth/logout');
  return response.data;
};

// Request OTP
export const requestOTP = async (phone: string): Promise<ApiResponse> => {
  const response = await axiosInstance.post('/auth/request-otp', { phone });
  return response.data;
};

// Verify OTP
export const verifyOTP = async (data: OTPVerificationData): Promise<ApiResponse> => {
  const response = await axiosInstance.post('/auth/verify-otp', data);
  return response.data;
};

// Get current user profile
export const getCurrentUser = async (): Promise<ApiResponse<AuthResponse['user']>> => {
  const response = await axiosInstance.get('/auth/me');
  return response.data;
};

// Update profile
export const updateProfile = async (data: Partial<RegisterData>): Promise<ApiResponse> => {
  const response = await axiosInstance.put('/auth/profile', data);
  return response.data;
};

// Change password
export const changePassword = async (oldPassword: string, newPassword: string): Promise<ApiResponse> => {
  const response = await axiosInstance.put('/auth/change-password', {
    oldPassword,
    newPassword,
  });
  return response.data;
};

// Forgot password
export const forgotPassword = async (email: string): Promise<ApiResponse> => {
  const response = await axiosInstance.post('/auth/forgot-password', { email });
  return response.data;
};

// Reset password
export const resetPassword = async (token: string, newPassword: string): Promise<ApiResponse> => {
  const response = await axiosInstance.post('/auth/reset-password', {
    token,
    newPassword,
  });
  return response.data;
};
