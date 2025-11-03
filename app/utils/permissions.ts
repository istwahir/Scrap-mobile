import * as Location from 'expo-location';
// import * as Notifications from 'expo-notifications'; // Disabled for Expo Go compatibility
import { Alert, Linking, Platform } from 'react-native';

// Permission Status Type
export type PermissionStatus = 'granted' | 'denied' | 'undetermined';

// Location Permissions
export const checkLocationPermission = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Location.getForegroundPermissionsAsync();
    
    if (status === 'granted') return 'granted';
    if (status === 'denied') return 'denied';
    return 'undetermined';
  } catch (error) {
    console.error('Error checking location permission:', error);
    return 'denied';
  }
};

export const requestLocationPermission = async (): Promise<boolean> => {
  try {
    const currentStatus = await checkLocationPermission();
    
    if (currentStatus === 'granted') {
      return true;
    }
    
    if (currentStatus === 'denied') {
      // Permission was previously denied, need to open settings
      Alert.alert(
        'Location Permission Required',
        'Please enable location access in your device settings to use this feature.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: openSettings },
        ]
      );
      return false;
    }
    
    // Permission is undetermined, request it
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error requesting location permission:', error);
    return false;
  }
};

export const checkBackgroundLocationPermission = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Location.getBackgroundPermissionsAsync();
    
    if (status === 'granted') return 'granted';
    if (status === 'denied') return 'denied';
    return 'undetermined';
  } catch (error) {
    console.error('Error checking background location permission:', error);
    return 'denied';
  }
};

export const requestBackgroundLocationPermission = async (): Promise<boolean> => {
  try {
    // First ensure foreground permission is granted
    const foregroundGranted = await requestLocationPermission();
    if (!foregroundGranted) {
      return false;
    }
    
    const currentStatus = await checkBackgroundLocationPermission();
    
    if (currentStatus === 'granted') {
      return true;
    }
    
    if (currentStatus === 'denied') {
      Alert.alert(
        'Background Location Required',
        'For collectors: Background location access is needed to track your location while collecting.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: openSettings },
        ]
      );
      return false;
    }
    
    // Request background permission
    const { status } = await Location.requestBackgroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error requesting background location permission:', error);
    return false;
  }
};

// Notification Permissions
// NOTE: Notifications are disabled in Expo Go (requires development build)
// These are stub implementations that return 'granted' to avoid errors
export const checkNotificationPermission = async (): Promise<PermissionStatus> => {
  try {
    // In Expo Go, we can't use expo-notifications
    // Return 'granted' as a stub to avoid blocking the app
    console.warn('Notifications require a development build and are not available in Expo Go');
    return 'granted'; // Stub: pretend it's granted
  } catch (error) {
    console.error('Error checking notification permission:', error);
    return 'denied';
  }
};

export const requestNotificationPermission = async (): Promise<boolean> => {
  try {
    // In Expo Go, we can't request notification permissions
    // Return true as a stub to avoid blocking the app
    console.warn('Notifications require a development build and are not available in Expo Go');
    return true; // Stub: pretend it's granted
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return false;
  }
};

// Camera Permissions (for photo uploads)
export const checkCameraPermission = async (): Promise<PermissionStatus> => {
  // Note: In a real implementation, you'd use expo-image-picker
  // This is a placeholder that assumes you'll add that dependency
  // For now, return 'granted' as a stub
  return 'granted';
};

export const requestCameraPermission = async (): Promise<boolean> => {
  // Placeholder for expo-image-picker camera permission request
  return true;
};

// Media Library Permissions (for photo uploads)
export const checkMediaLibraryPermission = async (): Promise<PermissionStatus> => {
  // Placeholder for expo-image-picker media library permission
  return 'granted';
};

export const requestMediaLibraryPermission = async (): Promise<boolean> => {
  // Placeholder for expo-image-picker media library permission request
  return true;
};

// Request All Required Permissions
export const requestAllPermissions = async (
  userRole: 'citizen' | 'collector'
): Promise<{ 
  location: boolean; 
  notifications: boolean;
  backgroundLocation?: boolean;
}> => {
  const results = {
    location: false,
    notifications: false,
    backgroundLocation: undefined as boolean | undefined,
  };
  
  // Location is required for all users
  results.location = await requestLocationPermission();
  
  // Notifications are required for all users
  results.notifications = await requestNotificationPermission();
  
  // Background location is only required for collectors
  if (userRole === 'collector') {
    results.backgroundLocation = await requestBackgroundLocationPermission();
  }
  
  return results;
};

// Check All Permissions Status
export const checkAllPermissions = async (
  userRole: 'citizen' | 'collector'
): Promise<{ 
  location: PermissionStatus; 
  notifications: PermissionStatus;
  backgroundLocation?: PermissionStatus;
}> => {
  const results = {
    location: await checkLocationPermission(),
    notifications: await checkNotificationPermission(),
    backgroundLocation: undefined as PermissionStatus | undefined,
  };
  
  if (userRole === 'collector') {
    results.backgroundLocation = await checkBackgroundLocationPermission();
  }
  
  return results;
};

// Open Device Settings
export const openSettings = async (): Promise<void> => {
  try {
    if (Platform.OS === 'ios') {
      await Linking.openURL('app-settings:');
    } else {
      await Linking.openSettings();
    }
  } catch (error) {
    console.error('Error opening settings:', error);
    Alert.alert('Error', 'Unable to open device settings');
  }
};

// Show Permission Denied Alert
export const showPermissionDeniedAlert = (
  permissionType: 'location' | 'notification' | 'camera' | 'media'
): void => {
  const messages = {
    location: 'Location access is required to find nearby collectors and drop-off points.',
    notification: 'Notification access is required to receive important updates about your collections.',
    camera: 'Camera access is required to take photos of your recyclable materials.',
    media: 'Media library access is required to select photos from your device.',
  };
  
  Alert.alert(
    'Permission Required',
    messages[permissionType],
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Open Settings', onPress: openSettings },
    ]
  );
};

// Validate Required Permissions
export const validateRequiredPermissions = async (
  userRole: 'citizen' | 'collector'
): Promise<{ isValid: boolean; missing: string[] }> => {
  const statuses = await checkAllPermissions(userRole);
  const missing: string[] = [];
  
  if (statuses.location !== 'granted') {
    missing.push('location');
  }
  
  if (statuses.notifications !== 'granted') {
    missing.push('notifications');
  }
  
  if (userRole === 'collector' && statuses.backgroundLocation !== 'granted') {
    missing.push('background location');
  }
  
  return {
    isValid: missing.length === 0,
    missing,
  };
};
