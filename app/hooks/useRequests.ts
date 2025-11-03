import { useCallback, useEffect } from 'react';
import { CreateRequestData } from '../api/requests.api';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
    cancelRequest as cancelRequestAction,
    clearCurrentRequest,
    clearError,
    createRequest as createRequestAction,
    fetchRequestById,
    fetchRequests,
    fetchRequestStats,
    resetPagination,
    setFilter,
} from '../store/slices/requestsSlice';

export function useRequests() {
  const dispatch = useAppDispatch();
  const {
    requests,
    currentRequest,
    isLoading,
    error,
    filter,
    pagination,
    stats,
  } = useAppSelector((state) => state.requests);

  // Fetch requests list
  const loadRequests = useCallback(async (
    page?: number,
    status?: string
  ) => {
    try {
      await dispatch(fetchRequests({
        page: page || pagination.page,
        limit: pagination.limit,
        status: status || (filter !== 'all' ? filter : undefined),
      })).unwrap();
      return { success: true };
    } catch (error: any) {
      return { success: false, error };
    }
  }, [dispatch, pagination, filter]);

  // Load more (pagination)
  const loadMore = useCallback(async () => {
    if (pagination.hasMore && !isLoading) {
      return await loadRequests(pagination.page + 1);
    }
    return { success: false, error: 'No more items' };
  }, [pagination, isLoading, loadRequests]);

  // Refresh requests
  const refreshRequests = useCallback(async () => {
    dispatch(resetPagination());
    return await loadRequests(1);
  }, [dispatch, loadRequests]);

  // Fetch single request
  const loadRequest = useCallback(async (id: string) => {
    try {
      await dispatch(fetchRequestById(id)).unwrap();
      return { success: true };
    } catch (error: any) {
      return { success: false, error };
    }
  }, [dispatch]);

  // Create new request
  const createRequest = useCallback(async (data: CreateRequestData) => {
    try {
      const result = await dispatch(createRequestAction(data)).unwrap();
      return { success: true, data: result };
    } catch (error: any) {
      return { success: false, error };
    }
  }, [dispatch]);

  // Cancel request
  const cancelRequest = useCallback(async (id: string, reason?: string) => {
    try {
      await dispatch(cancelRequestAction({ id, reason })).unwrap();
      return { success: true };
    } catch (error: any) {
      return { success: false, error };
    }
  }, [dispatch]);

  // Load stats
  const loadStats = useCallback(async () => {
    try {
      await dispatch(fetchRequestStats()).unwrap();
      return { success: true };
    } catch (error: any) {
      return { success: false, error };
    }
  }, [dispatch]);

  // Change filter
  const changeFilter = useCallback((newFilter: 'all' | 'pending' | 'completed') => {
    dispatch(setFilter(newFilter));
  }, [dispatch]);

  // Clear error
  const clearRequestError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Clear current request
  const clearCurrent = useCallback(() => {
    dispatch(clearCurrentRequest());
  }, [dispatch]);

  // Auto-load on mount or filter change
  useEffect(() => {
    if (requests.length === 0 && !isLoading) {
      loadRequests();
    }
  }, [filter]); // Only reload when filter changes

  return {
    requests,
    currentRequest,
    isLoading,
    error,
    filter,
    pagination,
    stats,
    loadRequests,
    loadMore,
    refreshRequests,
    loadRequest,
    createRequest,
    cancelRequest,
    loadStats,
    changeFilter,
    clearError: clearRequestError,
    clearCurrentRequest: clearCurrent,
  };
}
