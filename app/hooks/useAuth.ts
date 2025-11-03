import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
    clearError,
    loadStoredAuth,
    login as loginAction,
    logout as logoutAction,
    register as registerAction,
    updateProfile as updateProfileAction,
} from '../store/slices/authSlice';

export function useAuth() {
  const dispatch = useAppDispatch();
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
  } = useAppSelector((state) => state.auth);

  // Load stored auth on mount
  useEffect(() => {
    dispatch(loadStoredAuth());
  }, [dispatch]);

  // Login function
  const login = async (email: string, password: string) => {
    try {
      const result = await dispatch(loginAction({ email, password })).unwrap();
      return { success: true, data: result };
    } catch (error: any) {
      return { success: false, error: error || 'Login failed' };
    }
  };

  // Register function
  const register = async (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    role: 'citizen' | 'collector';
  }) => {
    try {
      const result = await dispatch(registerAction(data)).unwrap();
      return { success: true, data: result };
    } catch (error: any) {
      return { success: false, error: error || 'Registration failed' };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await dispatch(logoutAction()).unwrap();
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error || 'Logout failed' };
    }
  };

  // Update profile function
  const updateProfile = async (data: {
    name?: string;
    email?: string;
    phone?: string;
  }) => {
    try {
      const result = await dispatch(updateProfileAction(data)).unwrap();
      return { success: true, data: result };
    } catch (error: any) {
      return { success: false, error: error || 'Profile update failed' };
    }
  };

  // Clear error
  const clearAuthError = () => {
    dispatch(clearError());
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
    clearError: clearAuthError,
  };
}
