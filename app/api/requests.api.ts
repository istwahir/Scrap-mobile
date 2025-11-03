import axiosInstance, { ApiResponse, PaginatedResponse } from './axios.config';

export interface Material {
  type: string;
  estimated_weight: number;
  photo_url?: string;
}

export interface CollectionRequest {
  id: string;
  user_id: string;
  materials: Material[];
  pickup_location: {
    type: 'Point';
    coordinates: [number, number];
    address: string;
  };
  status: 'pending' | 'assigned' | 'en_route' | 'collected' | 'completed' | 'cancelled';
  scheduled_date?: string;
  collector_id?: string;
  collector_name?: string;
  pickup_time?: string;
  completion_time?: string;
  actual_weight?: number;
  points_earned?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateRequestData {
  materials: Material[];
  pickup_location: {
    coordinates: [number, number];
    address: string;
  };
  scheduled_date?: string;
  notes?: string;
  photos?: string[];
}

export interface UpdateRequestData {
  materials?: Material[];
  pickup_location?: {
    coordinates: [number, number];
    address: string;
  };
  scheduled_date?: string;
  notes?: string;
  status?: string;
}

// Create a new collection request
export const createRequest = async (data: CreateRequestData): Promise<ApiResponse<CollectionRequest>> => {
  const response = await axiosInstance.post('/requests', data);
  return response.data;
};

// Get all requests for the current user
export const getMyRequests = async (
  page = 1,
  limit = 10,
  status?: string
): Promise<PaginatedResponse<CollectionRequest>> => {
  const params: any = { page, limit };
  if (status) params.status = status;
  
  const response = await axiosInstance.get('/requests/my-requests', { params });
  return response.data;
};

// Get a single request by ID
export const getRequestById = async (id: string): Promise<ApiResponse<CollectionRequest>> => {
  const response = await axiosInstance.get(`/requests/${id}`);
  return response.data;
};

// Update a request
export const updateRequest = async (
  id: string,
  data: UpdateRequestData
): Promise<ApiResponse<CollectionRequest>> => {
  const response = await axiosInstance.put(`/requests/${id}`, data);
  return response.data;
};

// Cancel a request
export const cancelRequest = async (id: string, reason?: string): Promise<ApiResponse> => {
  const response = await axiosInstance.post(`/requests/${id}/cancel`, { reason });
  return response.data;
};

// Rate a completed collection
export const rateCollection = async (
  id: string,
  rating: number,
  feedback?: string
): Promise<ApiResponse> => {
  const response = await axiosInstance.post(`/requests/${id}/rate`, {
    rating,
    feedback,
  });
  return response.data;
};

// Upload photos for a request
export const uploadRequestPhotos = async (
  requestId: string,
  photos: FormData
): Promise<ApiResponse<{ urls: string[] }>> => {
  const response = await axiosInstance.post(`/requests/${requestId}/photos`, photos, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Track collector location (real-time)
export const trackCollector = async (requestId: string): Promise<ApiResponse<{
  location: {
    coordinates: [number, number];
    timestamp: string;
  };
  eta?: number;
}>> => {
  const response = await axiosInstance.get(`/requests/${requestId}/track`);
  return response.data;
};

// Get request statistics
export const getRequestStats = async (): Promise<ApiResponse<{
  total: number;
  completed: number;
  pending: number;
  cancelled: number;
  total_weight: number;
  total_points: number;
  co2_saved: number;
}>> => {
  const response = await axiosInstance.get('/requests/stats');
  return response.data;
};
