import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import * as RequestsAPI from '../../api/requests.api';
import { CollectionRequest } from '../../api/requests.api';

interface RequestsState {
  requests: CollectionRequest[];
  currentRequest: CollectionRequest | null;
  isLoading: boolean;
  error: string | null;
  filter: 'all' | 'pending' | 'completed';
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
  stats: {
    total: number;
    completed: number;
    pending: number;
    cancelled: number;
    total_weight: number;
    total_points: number;
    co2_saved: number;
  } | null;
}

const initialState: RequestsState = {
  requests: [],
  currentRequest: null,
  isLoading: false,
  error: null,
  filter: 'all',
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    hasMore: false,
  },
  stats: null,
};

// Async thunks
export const fetchRequests = createAsyncThunk(
  'requests/fetchRequests',
  async (params: { page?: number; limit?: number; status?: string }, { rejectWithValue }) => {
    try {
      const response = await RequestsAPI.getMyRequests(
        params.page || 1,
        params.limit || 10,
        params.status
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch requests');
    }
  }
);

export const fetchRequestById = createAsyncThunk(
  'requests/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await RequestsAPI.getRequestById(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch request');
    }
  }
);

export const createRequest = createAsyncThunk(
  'requests/create',
  async (data: RequestsAPI.CreateRequestData, { rejectWithValue }) => {
    try {
      const response = await RequestsAPI.createRequest(data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create request');
    }
  }
);

export const cancelRequest = createAsyncThunk(
  'requests/cancel',
  async ({ id, reason }: { id: string; reason?: string }, { rejectWithValue }) => {
    try {
      await RequestsAPI.cancelRequest(id, reason);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to cancel request');
    }
  }
);

export const fetchRequestStats = createAsyncThunk(
  'requests/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await RequestsAPI.getRequestStats();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch stats');
    }
  }
);

const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<'all' | 'pending' | 'completed'>) => {
      state.filter = action.payload;
      state.pagination.page = 1;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentRequest: (state) => {
      state.currentRequest = null;
    },
    resetPagination: (state) => {
      state.pagination = {
        page: 1,
        limit: 10,
        total: 0,
        hasMore: false,
      };
    },
  },
  extraReducers: (builder) => {
    // Fetch requests
    builder.addCase(fetchRequests.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchRequests.fulfilled, (state, action) => {
      state.isLoading = false;
      
      if (action.payload.pagination.page === 1) {
        state.requests = action.payload.data;
      } else {
        state.requests = [...state.requests, ...action.payload.data];
      }
      
      state.pagination = {
        page: action.payload.pagination.page,
        limit: action.payload.pagination.limit,
        total: action.payload.pagination.total,
        hasMore: action.payload.pagination.page < action.payload.pagination.totalPages,
      };
    });
    builder.addCase(fetchRequests.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Fetch single request
    builder.addCase(fetchRequestById.fulfilled, (state, action) => {
      state.currentRequest = action.payload;
      
      // Update in list if exists
      const index = state.requests.findIndex((r) => r.id === action.payload?.id);
      if (index !== -1 && action.payload) {
        state.requests[index] = action.payload;
      }
    });

    // Create request
    builder.addCase(createRequest.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(createRequest.fulfilled, (state, action) => {
      state.isLoading = false;
      state.requests.unshift(action.payload!);
      state.currentRequest = action.payload;
    });
    builder.addCase(createRequest.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Cancel request
    builder.addCase(cancelRequest.fulfilled, (state, action) => {
      const index = state.requests.findIndex((r) => r.id === action.payload);
      if (index !== -1) {
        state.requests[index].status = 'cancelled';
      }
      if (state.currentRequest?.id === action.payload) {
        state.currentRequest.status = 'cancelled';
      }
    });

    // Fetch stats
    builder.addCase(fetchRequestStats.fulfilled, (state, action) => {
      state.stats = action.payload!;
    });
  },
});

export const { setFilter, clearError, clearCurrentRequest, resetPagination } = requestsSlice.actions;
export default requestsSlice.reducer;
