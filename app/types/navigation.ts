// Navigation Types for Expo Router
// These types define the parameters for each route in the app

// Root Stack (Main app navigation)
export type RootStackParamList = {
  '(tabs)': undefined;
  'modal': undefined;
  '+not-found': undefined;
};

// Auth Stack (Authentication flows)
export type AuthStackParamList = {
  'login': undefined;
  'register': undefined;
  'forgot-password': undefined;
  'reset-password': { token: string };
  'otp-verification': { phone: string; purpose: 'register' | 'forgot-password' };
};

// Tabs (Bottom tab navigation)
export type TabsParamList = {
  'index': undefined; // Home
  'explore': undefined;
  'requests': undefined;
  'profile': undefined;
};

// Citizen Stack (Citizen-specific screens)
export type CitizenStackParamList = {
  'home': undefined;
  'create-request': undefined;
  'request-details': { requestId: string };
  'track-collector': { requestId: string; collectorId: string };
  'rewards': undefined;
  'redeem-points': undefined;
  'leaderboard': undefined;
  'dropoff-map': undefined;
  'dropoff-details': { dropoffId: string };
  'recycling-tips': undefined;
  'profile': undefined;
  'settings': undefined;
  'notifications': undefined;
};

// Collector Stack (Collector-specific screens)
export type CollectorStackParamList = {
  'dashboard': undefined;
  'requests-map': undefined;
  'request-details': { requestId: string };
  'active-job': { requestId: string };
  'earnings': undefined;
  'profile': undefined;
  'settings': undefined;
  'notifications': undefined;
};

// Common Screen Params (Used by both citizen and collector)
export type RequestDetailsParams = {
  requestId: string;
};

export type TrackCollectorParams = {
  requestId: string;
  collectorId: string;
};

export type DropoffDetailsParams = {
  dropoffId: string;
};

export type ActiveJobParams = {
  requestId: string;
};

// Navigation Props Types
import { NavigationProp, RouteProp } from '@react-navigation/native';

// Root Navigation Props
export type RootNavigationProp = NavigationProp<RootStackParamList>;
export type RootRouteProp<T extends keyof RootStackParamList> = RouteProp<RootStackParamList, T>;

// Auth Navigation Props
export type AuthNavigationProp = NavigationProp<AuthStackParamList>;
export type AuthRouteProp<T extends keyof AuthStackParamList> = RouteProp<AuthStackParamList, T>;

// Tabs Navigation Props
export type TabsNavigationProp = NavigationProp<TabsParamList>;
export type TabsRouteProp<T extends keyof TabsParamList> = RouteProp<TabsParamList, T>;

// Citizen Navigation Props
export type CitizenNavigationProp = NavigationProp<CitizenStackParamList>;
export type CitizenRouteProp<T extends keyof CitizenStackParamList> = RouteProp<CitizenStackParamList, T>;

// Collector Navigation Props
export type CollectorNavigationProp = NavigationProp<CollectorStackParamList>;
export type CollectorRouteProp<T extends keyof CollectorStackParamList> = RouteProp<CollectorStackParamList, T>;

// Combined Navigation Prop (for screens that can be accessed from multiple navigators)
export type AppNavigationProp = NavigationProp<
  RootStackParamList & AuthStackParamList & CitizenStackParamList & CollectorStackParamList
>;

// Screen Props Helpers
export type ScreenProps<
  ParamList extends Record<string, any>,
  RouteName extends keyof ParamList
> = {
  navigation: NavigationProp<ParamList, RouteName>;
  route: RouteProp<ParamList, RouteName>;
};

// Typed screen props for each stack
export type AuthScreenProps<T extends keyof AuthStackParamList> = ScreenProps<AuthStackParamList, T>;
export type CitizenScreenProps<T extends keyof CitizenStackParamList> = ScreenProps<CitizenStackParamList, T>;
export type CollectorScreenProps<T extends keyof CollectorStackParamList> = ScreenProps<CollectorStackParamList, T>;

// Navigation State Type
export interface NavigationState {
  index: number;
  routes: Array<{
    key: string;
    name: string;
    params?: any;
  }>;
}

// Deep Linking Configuration
export interface LinkingConfig {
  prefixes: string[];
  config: {
    screens: Record<string, string | { path: string; parse?: any; stringify?: any }>;
  };
}
