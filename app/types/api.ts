// Generic API Response
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Paginated API Response
export interface PaginatedResponse<T = any> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  message?: string;
}

// API Error Response
export interface ApiError {
  success: false;
  error: string;
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>; // Validation errors
  stack?: string; // Only in development
}

// Auth API Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: 'citizen' | 'collector' | 'admin';
    avatar?: string;
    points?: number;
  };
  token: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'citizen' | 'collector';
  address?: string;
  vehicleType?: string;
  vehicleNumber?: string;
}

export interface RegisterResponse extends LoginResponse {}

export interface OTPRequest {
  phone: string;
}

export interface OTPVerifyRequest {
  phone: string;
  otp: string;
}

export interface UpdateProfileRequest {
  name?: string;
  phone?: string;
  avatar?: string;
  address?: string;
  vehicleType?: string;
  vehicleNumber?: string;
  specialties?: string[];
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

// Request API Types
export interface CreateRequestRequest {
  materials: Array<{
    type: string;
    weight: number;
  }>;
  scheduledDate?: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  notes?: string;
}

export interface UpdateRequestRequest {
  materials?: Array<{
    type: string;
    weight: number;
  }>;
  scheduledDate?: string;
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
  notes?: string;
}

export interface CancelRequestRequest {
  reason?: string;
}

export interface RateCollectionRequest {
  rating: number;
  feedback?: string;
}

export interface TrackCollectorResponse {
  collector: {
    id: string;
    name: string;
    phone: string;
    avatar?: string;
    vehicleType?: string;
    vehicleNumber?: string;
    rating?: number;
  };
  location: {
    lat: number;
    lng: number;
    heading?: number;
    speed?: number;
    accuracy?: number;
    lastUpdate: string;
  };
  estimatedArrival?: {
    distance: number; // in meters
    duration: number; // in minutes
    arrivalTime: string;
  };
}

// Collector API Types
export interface NearbyCollectorsRequest {
  lat: number;
  lng: number;
  radius?: number; // in km
}

export interface UpdateAvailabilityRequest {
  isAvailable: boolean;
}

export interface UpdateCollectorLocationRequest {
  lat: number;
  lng: number;
  heading?: number;
  speed?: number;
  accuracy?: number;
}

export interface AcceptRequestRequest {
  estimatedArrival?: string;
}

export interface RejectRequestRequest {
  reason?: string;
}

export interface CompleteCollectionRequest {
  actualWeight?: number;
  photos?: string[];
  notes?: string;
}

export interface GetEarningsRequest {
  startDate?: string;
  endDate?: string;
}

export interface GetEarningsResponse {
  total: number;
  pending: number;
  paid: number;
  transactions: Array<{
    id: string;
    amount: number;
    status: string;
    type: string;
    date: string;
    requestId?: string;
  }>;
}

// Reward API Types
export interface RedeemForMpesaRequest {
  points: number;
  phone: string;
}

export interface RedeemForVoucherRequest {
  optionId: string;
}

export interface DonatePointsRequest {
  points: number;
  charityId: string;
}

export interface GetLeaderboardRequest {
  period?: 'daily' | 'weekly' | 'monthly' | 'all';
  limit?: number;
}

export interface CheckRedemptionStatusRequest {
  transactionId: string;
}

export interface ClaimMilestoneRequest {
  milestoneId: string;
}

// Drop-off API Types
export interface SearchDropoffRequest {
  material: string;
  lat?: number;
  lng?: number;
  radius?: number;
}

export interface ReportDropoffIssueRequest {
  issue: string;
  description?: string;
  photos?: string[];
}

export interface RateDropoffRequest {
  rating: number;
  review?: string;
}

export interface GetRecyclingTipsRequest {
  category?: string;
}

export interface GetEducationalContentRequest {
  category?: string;
}

// File Upload Types
export interface UploadPhotoRequest {
  file: Blob | File;
  type: 'request' | 'profile' | 'dropoff';
}

export interface UploadPhotoResponse {
  url: string;
  filename: string;
}

// Socket Event Types
export interface SocketRequestUpdate {
  requestId: string;
  status: string;
  message?: string;
  timestamp: string;
}

export interface SocketCollectorAssignment {
  requestId: string;
  collector: {
    id: string;
    name: string;
    phone: string;
    avatar?: string;
    vehicleType?: string;
    vehicleNumber?: string;
    rating?: number;
  };
  estimatedArrival?: string;
  timestamp: string;
}

export interface SocketLocationUpdate {
  collectorId: string;
  requestId: string;
  location: {
    lat: number;
    lng: number;
    heading?: number;
    speed?: number;
    accuracy?: number;
  };
  timestamp: string;
}

export interface SocketNotification {
  id: string;
  title: string;
  body: string;
  type: string;
  data?: any;
  timestamp: string;
}

export interface SocketMessage {
  id: string;
  requestId: string;
  senderId: string;
  senderName: string;
  message: string;
  timestamp: string;
}

// WebSocket Connection Config
export interface SocketConfig {
  url: string;
  token: string;
  reconnection?: boolean;
  reconnectionAttempts?: number;
  reconnectionDelay?: number;
}
