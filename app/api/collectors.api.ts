import axiosInstance, { ApiResponse, PaginatedResponse } from './axios.config';

export interface Collector {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  email: string;
  vehicle_type: string;
  vehicle_number: string;
  license_number: string;
  current_location: {
    type: 'Point';
    coordinates: [number, number];
  };
  is_available: boolean;
  rating: number;
  total_collections: number;
  specialties: string[];
  photo_url?: string;
}

export interface CollectorStats {
  total_collections: number;
  completed_today: number;
  total_earnings: number;
  average_rating: number;
  total_weight_collected: number;
}

// Get nearby collectors
export const getNearbyCollectors = async (
  latitude: number,
  longitude: number,
  radius = 5000 // in meters
): Promise<ApiResponse<Collector[]>> => {
  const response = await axiosInstance.get('/collectors/nearby', {
    params: {
      latitude,
      longitude,
      radius,
    },
  });
  return response.data;
};

// Get all collectors (paginated)
export const getAllCollectors = async (
  page = 1,
  limit = 10
): Promise<PaginatedResponse<Collector>> => {
  const response = await axiosInstance.get('/collectors', {
    params: { page, limit },
  });
  return response.data;
};

// Get collector by ID
export const getCollectorById = async (id: string): Promise<ApiResponse<Collector>> => {
  const response = await axiosInstance.get(`/collectors/${id}`);
  return response.data;
};

// Update collector availability
export const updateAvailability = async (isAvailable: boolean): Promise<ApiResponse> => {
  const response = await axiosInstance.put('/collectors/availability', {
    is_available: isAvailable,
  });
  return response.data;
};

// Update collector location
export const updateCollectorLocation = async (
  latitude: number,
  longitude: number
): Promise<ApiResponse> => {
  const response = await axiosInstance.put('/collectors/location', {
    coordinates: [longitude, latitude],
  });
  return response.data;
};

// Get collector statistics
export const getCollectorStats = async (): Promise<ApiResponse<CollectorStats>> => {
  const response = await axiosInstance.get('/collectors/stats');
  return response.data;
};

// Get assigned requests for collector
export const getAssignedRequests = async (
  page = 1,
  limit = 10
): Promise<PaginatedResponse<any>> => {
  const response = await axiosInstance.get('/collectors/assigned-requests', {
    params: { page, limit },
  });
  return response.data;
};

// Accept a collection request
export const acceptRequest = async (requestId: string): Promise<ApiResponse> => {
  const response = await axiosInstance.post(`/collectors/requests/${requestId}/accept`);
  return response.data;
};

// Reject a collection request
export const rejectRequest = async (requestId: string, reason?: string): Promise<ApiResponse> => {
  const response = await axiosInstance.post(`/collectors/requests/${requestId}/reject`, {
    reason,
  });
  return response.data;
};

// Start collection (mark as en_route)
export const startCollection = async (requestId: string): Promise<ApiResponse> => {
  const response = await axiosInstance.post(`/collectors/requests/${requestId}/start`);
  return response.data;
};

// Complete collection
export const completeCollection = async (
  requestId: string,
  data: {
    actual_weight: number;
    materials_collected: string[];
    photos?: string[];
    notes?: string;
  }
): Promise<ApiResponse> => {
  const response = await axiosInstance.post(`/collectors/requests/${requestId}/complete`, data);
  return response.data;
};

// Get collector earnings
export const getEarnings = async (
  startDate?: string,
  endDate?: string
): Promise<ApiResponse<{
  total_earnings: number;
  pending_earnings: number;
  paid_earnings: number;
  transactions: Array<{
    date: string;
    amount: number;
    request_id: string;
    status: string;
  }>;
}>> => {
  const params: any = {};
  if (startDate) params.start_date = startDate;
  if (endDate) params.end_date = endDate;
  
  const response = await axiosInstance.get('/collectors/earnings', { params });
  return response.data;
};

// Update collector profile
export const updateCollectorProfile = async (data: {
  vehicle_type?: string;
  vehicle_number?: string;
  specialties?: string[];
}): Promise<ApiResponse> => {
  const response = await axiosInstance.put('/collectors/profile', data);
  return response.data;
};
