import axiosInstance, { ApiResponse } from './axios.config';

export interface DropoffPoint {
  id: string;
  name: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
    address: string;
  };
  contact_phone: string;
  operating_hours: {
    open: string;
    close: string;
    days: string[];
  };
  accepted_materials: string[];
  facilities: string[];
  rating?: number;
  distance?: number;
  is_open?: boolean;
}

export interface RecyclingTip {
  id: string;
  title: string;
  description: string;
  category: string;
  icon?: string;
  image_url?: string;
}

export interface ImpactStats {
  total_recyclers: number;
  total_waste_recycled: number;
  co2_reduced: number;
  trees_saved: number;
  water_saved: number;
  energy_saved: number;
}

// Get all drop-off points
export const getAllDropoffPoints = async (): Promise<ApiResponse<DropoffPoint[]>> => {
  const response = await axiosInstance.get('/dropoffs');
  return response.data;
};

// Get nearby drop-off points
export const getNearbyDropoffPoints = async (
  latitude: number,
  longitude: number,
  radius = 10000 // in meters
): Promise<ApiResponse<DropoffPoint[]>> => {
  const response = await axiosInstance.get('/dropoffs/nearby', {
    params: {
      latitude,
      longitude,
      radius,
    },
  });
  return response.data;
};

// Get drop-off point by ID
export const getDropoffPointById = async (id: string): Promise<ApiResponse<DropoffPoint>> => {
  const response = await axiosInstance.get(`/dropoffs/${id}`);
  return response.data;
};

// Search drop-off points by material
export const searchByMaterial = async (
  material: string,
  latitude?: number,
  longitude?: number
): Promise<ApiResponse<DropoffPoint[]>> => {
  const params: any = { material };
  if (latitude && longitude) {
    params.latitude = latitude;
    params.longitude = longitude;
  }
  
  const response = await axiosInstance.get('/dropoffs/search', { params });
  return response.data;
};

// Get recycling tips
export const getRecyclingTips = async (
  category?: string
): Promise<ApiResponse<RecyclingTip[]>> => {
  const params: any = {};
  if (category) params.category = category;
  
  const response = await axiosInstance.get('/education/tips', { params });
  return response.data;
};

// Get community impact statistics
export const getCommunityImpactStats = async (): Promise<ApiResponse<ImpactStats>> => {
  const response = await axiosInstance.get('/stats/community-impact');
  return response.data;
};

// Get user's environmental impact
export const getMyImpact = async (): Promise<ApiResponse<{
  total_collections: number;
  total_weight: number;
  co2_saved: number;
  trees_equivalent: number;
  rank: number;
  comparison_to_average: number;
}>> => {
  const response = await axiosInstance.get('/stats/my-impact');
  return response.data;
};

// Report an issue with a drop-off point
export const reportDropoffIssue = async (
  dropoffId: string,
  issue: string,
  description?: string
): Promise<ApiResponse> => {
  const response = await axiosInstance.post(`/dropoffs/${dropoffId}/report`, {
    issue,
    description,
  });
  return response.data;
};

// Rate a drop-off point
export const rateDropoffPoint = async (
  dropoffId: string,
  rating: number,
  review?: string
): Promise<ApiResponse> => {
  const response = await axiosInstance.post(`/dropoffs/${dropoffId}/rate`, {
    rating,
    review,
  });
  return response.data;
};

// Get educational content
export const getEducationalContent = async (
  category?: string
): Promise<ApiResponse<Array<{
  id: string;
  title: string;
  content: string;
  category: string;
  image_url?: string;
  video_url?: string;
  created_at: string;
}>>> => {
  const params: any = {};
  if (category) params.category = category;
  
  const response = await axiosInstance.get('/education/content', { params });
  return response.data;
};

// Get recycling statistics by material type
export const getMaterialStats = async (): Promise<ApiResponse<Array<{
  material: string;
  total_weight: number;
  percentage: number;
  co2_saved: number;
  value: number;
}>>> => {
  const response = await axiosInstance.get('/stats/materials');
  return response.data;
};
