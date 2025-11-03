// User Models
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'citizen' | 'collector' | 'admin';
  avatar?: string;
  points?: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Citizen extends User {
  role: 'citizen';
  address?: string;
  location?: {
    lat: number;
    lng: number;
    address?: string;
  };
  totalRequests?: number;
  totalPoints?: number;
}

export interface Collector extends User {
  role: 'collector';
  vehicleType?: string;
  vehicleNumber?: string;
  licenseNumber?: string;
  specialties?: string[];
  rating?: number;
  totalCollections?: number;
  isAvailable?: boolean;
  currentLocation?: {
    lat: number;
    lng: number;
    heading?: number;
    speed?: number;
    accuracy?: number;
  };
  earnings?: {
    total: number;
    pending: number;
    paid: number;
  };
}

// Material Types
export interface Material {
  type: string;
  weight: number;
  unit?: 'kg' | 'g';
  estimatedPoints?: number;
}

export interface MaterialType {
  id: string;
  name: string;
  icon: string;
  color: string;
  points: number; // points per kg
  description?: string;
}

// Collection Request Models
export interface CollectionRequest {
  id: string;
  userId: string;
  user?: Citizen;
  materials: Material[];
  totalWeight: number;
  estimatedPoints: number;
  status: 'pending' | 'assigned' | 'en_route' | 'collected' | 'completed' | 'cancelled';
  scheduledDate?: Date | string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  collectorId?: string;
  collector?: Collector;
  assignedAt?: Date | string;
  completedAt?: Date | string;
  cancelledAt?: Date | string;
  cancellationReason?: string;
  rating?: number;
  feedback?: string;
  photos?: string[];
  notes?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface CreateRequestData {
  materials: Material[];
  scheduledDate?: Date | string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  notes?: string;
}

export interface UpdateRequestData {
  materials?: Material[];
  scheduledDate?: Date | string;
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
  notes?: string;
}

// Reward Models
export interface Reward {
  id: string;
  userId: string;
  type: 'earned' | 'redeemed' | 'donated';
  amount: number;
  description: string;
  requestId?: string;
  transactionId?: string;
  status?: 'pending' | 'completed' | 'failed';
  metadata?: {
    phone?: string;
    voucherCode?: string;
    charityId?: string;
  };
  createdAt: Date | string;
}

export interface RedemptionOption {
  id: string;
  type: 'mpesa' | 'voucher' | 'charity';
  name: string;
  description: string;
  icon?: string;
  minPoints: number;
  conversionRate?: number; // points to currency
  metadata?: any;
}

export interface RewardMilestone {
  id: string;
  points: number;
  title: string;
  description: string;
  reward?: string;
  icon?: string;
  claimed?: boolean;
}

// Drop-off Point Models
export interface DropoffPoint {
  id: string;
  name: string;
  description?: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  acceptedMaterials: string[];
  operatingHours?: {
    day: string;
    open: string;
    close: string;
  }[];
  contact?: {
    phone?: string;
    email?: string;
  };
  rating?: number;
  reviews?: Review[];
  photos?: string[];
  facilities?: string[];
  isActive: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Review {
  id: string;
  userId: string;
  user?: User;
  rating: number;
  comment?: string;
  createdAt: Date | string;
}

// Notification Models
export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'request' | 'collector' | 'reward' | 'system';
  data?: any;
  read: boolean;
  timestamp: Date | string;
  userId?: string;
}

// Location Models
export interface LocationCoordinates {
  lat: number;
  lng: number;
}

export interface LocationData extends LocationCoordinates {
  accuracy?: number;
  altitude?: number;
  altitudeAccuracy?: number;
  heading?: number;
  speed?: number;
  timestamp?: number;
  address?: string;
}

// Statistics Models
export interface RequestStats {
  total: number;
  pending: number;
  assigned: number;
  enRoute: number;
  collected: number;
  completed: number;
  cancelled: number;
}

export interface CollectorStats {
  totalCollections: number;
  activeJobs: number;
  completedToday: number;
  rating: number;
  totalEarnings: number;
  pendingEarnings: number;
}

export interface ImpactStats {
  totalWeight: number;
  totalPoints: number;
  totalRequests: number;
  co2Saved: number;
  treesEquivalent: number;
  waterSaved: number;
}

// Educational Content Models
export interface RecyclingTip {
  id: string;
  category: string;
  title: string;
  content: string;
  image?: string;
  tags?: string[];
  createdAt: Date | string;
}

export interface EducationalContent {
  id: string;
  category: string;
  title: string;
  description: string;
  content: string;
  images?: string[];
  videos?: string[];
  tags?: string[];
  createdAt: Date | string;
}

// Leaderboard Models
export interface LeaderboardEntry {
  rank: number;
  userId: string;
  user: User;
  points: number;
  totalCollections?: number;
  change?: number; // change in rank from previous period
}

// Transaction Models
export interface Transaction {
  id: string;
  userId: string;
  type: 'payment' | 'payout' | 'redemption';
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  method: 'mpesa' | 'cash' | 'voucher';
  reference?: string;
  metadata?: any;
  createdAt: Date | string;
  completedAt?: Date | string;
}

// Filter and Pagination Types
export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginationMeta extends PaginationParams {
  total: number;
  hasMore: boolean;
}

export interface FilterParams {
  status?: string;
  dateFrom?: Date | string;
  dateTo?: Date | string;
  materialType?: string;
  minWeight?: number;
  maxWeight?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Settings Models
export interface UserSettings {
  notifications: {
    push: boolean;
    email: boolean;
    sms: boolean;
    requestUpdates: boolean;
    collectorUpdates: boolean;
    rewardUpdates: boolean;
    marketing: boolean;
  };
  privacy: {
    shareLocation: boolean;
    showProfile: boolean;
    showOnLeaderboard: boolean;
  };
  preferences: {
    language: string;
    theme: 'light' | 'dark' | 'auto';
    measurementUnit: 'metric' | 'imperial';
  };
}
