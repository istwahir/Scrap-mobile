// API Configuration
export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000/api'
  : 'https://api.kiambu-recycling.com/api';

export const SOCKET_URL = __DEV__
  ? 'http://localhost:4000'
  : 'https://socket.kiambu-recycling.com';

// App Colors (Material Design)
export const APP_COLORS = {
  primary: '#4CAF50',
  primaryDark: '#388E3C',
  primaryLight: '#C8E6C9',
  secondary: '#2196F3',
  secondaryDark: '#1976D2',
  secondaryLight: '#BBDEFB',
  accent: '#FF9800',
  error: '#F44336',
  errorLight: '#FFCDD2',
  warning: '#FF9800',
  warningLight: '#FFE0B2',
  success: '#4CAF50',
  successLight: '#C8E6C9',
  info: '#2196F3',
  infoLight: '#BBDEFB',
  background: '#FFFFFF',
  backgroundSecondary: '#F5F5F5',
  surface: '#F5F5F5',
  text: '#212121',
  textSecondary: '#757575',
  textLight: '#FFFFFF',
  border: '#E0E0E0',
  disabled: '#BDBDBD',
  placeholder: '#9E9E9E',
  overlay: 'rgba(0, 0, 0, 0.5)',
  transparent: 'transparent',
};

// Typography
export const TYPOGRAPHY = {
  h1: 32,
  h2: 28,
  h3: 24,
  h4: 20,
  h5: 18,
  h6: 16,
  body1: 16,
  body2: 14,
  caption: 12,
  button: 14,
};

export const FONT_WEIGHTS = {
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
};

// Spacing Scale
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

// Border Radius
export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 999,
};

// Status Colors
export const STATUS_COLORS = {
  pending: '#FF9800',
  assigned: '#2196F3',
  en_route: '#9C27B0',
  collected: '#00BCD4',
  completed: '#4CAF50',
  cancelled: '#F44336',
};

// Material Types with Points
export const MATERIAL_TYPES = [
  { id: 'plastic', name: 'Plastic', icon: '♻️', color: '#2196F3', points: 10 },
  { id: 'paper', name: 'Paper', icon: '📄', color: '#FF9800', points: 5 },
  { id: 'metal', name: 'Metal', icon: '🔩', color: '#9E9E9E', points: 15 },
  { id: 'glass', name: 'Glass', icon: '🍾', color: '#4CAF50', points: 8 },
  { id: 'electronics', name: 'Electronics', icon: '💻', color: '#9C27B0', points: 20 },
  { id: 'organic', name: 'Organic', icon: '🍃', color: '#8BC34A', points: 3 },
  { id: 'textile', name: 'Textile', icon: '👕', color: '#E91E63', points: 7 },
  { id: 'battery', name: 'Battery', icon: '🔋', color: '#F44336', points: 25 },
];

// User Roles
export const ROLE_TYPES = {
  CITIZEN: 'citizen',
  COLLECTOR: 'collector',
  ADMIN: 'admin',
} as const;

// Request Statuses
export const REQUEST_STATUS = {
  PENDING: 'pending',
  ASSIGNED: 'assigned',
  EN_ROUTE: 'en_route',
  COLLECTED: 'collected',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
};

// Location
export const LOCATION = {
  DEFAULT_RADIUS: 5, // km
  MAX_RADIUS: 50, // km
  DEFAULT_LATITUDE: -1.0921, // Kiambu, Kenya
  DEFAULT_LONGITUDE: 36.8343,
  LOCATION_UPDATE_INTERVAL: 10000, // 10 seconds
  LOCATION_DISTANCE_FILTER: 50, // meters
};

// Map Configuration
export const MAP_CONFIG = {
  DEFAULT_ZOOM: 13,
  MIN_ZOOM: 10,
  MAX_ZOOM: 18,
  CLUSTER_RADIUS: 50, // pixels
  MARKER_ANIMATION_DURATION: 300, // ms
};

// Notification Types
export const NOTIFICATION_TYPES = {
  REQUEST: 'request',
  COLLECTOR: 'collector',
  REWARD: 'reward',
  SYSTEM: 'system',
} as const;

// Redemption Options
export const REDEMPTION_OPTIONS = {
  MIN_POINTS: 100,
  MPESA_MIN_AMOUNT: 50, // KES
  MPESA_CONVERSION_RATE: 1, // 1 point = 1 KES
};

// Validation Rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  PHONE_LENGTH: 10,
  OTP_LENGTH: 6,
  MAX_PHOTO_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_PHOTOS: 5,
};

// Time Formats
export const TIME_FORMATS = {
  DATE: 'DD/MM/YYYY',
  TIME: 'HH:mm',
  DATETIME: 'DD/MM/YYYY HH:mm',
  DATETIME_FULL: 'DD MMM YYYY, HH:mm',
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER: 'user',
  SETTINGS: 'settings',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  LANGUAGE: 'language',
  THEME: 'theme',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection failed. Please check your internet.',
  AUTH_REQUIRED: 'Please log in to continue.',
  PERMISSION_DENIED: 'Permission denied. Please grant required permissions.',
  LOCATION_UNAVAILABLE: 'Unable to get your location. Please enable location services.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  SERVER_ERROR: 'Something went wrong. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  REQUEST_CREATED: 'Collection request created successfully!',
  REQUEST_CANCELLED: 'Request cancelled successfully.',
  PROFILE_UPDATED: 'Profile updated successfully.',
  PASSWORD_CHANGED: 'Password changed successfully.',
  POINTS_REDEEMED: 'Points redeemed successfully!',
  LOGOUT_SUCCESS: 'Logged out successfully.',
};

// Animation Durations
export const ANIMATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// Touch Feedback
export const TOUCH = {
  ACTIVE_OPACITY: 0.7,
  HITSLOP: { top: 10, bottom: 10, left: 10, right: 10 },
};
