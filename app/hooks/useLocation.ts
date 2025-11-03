import { useCallback, useEffect } from 'react';
import LocationService from '../services/location.service';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
    clearLocationError,
    setLocationError,
    setPermissionGranted,
    startTracking,
    stopTracking,
    updateLocation,
} from '../store/slices/locationSlice';

export function useLocation() {
  const dispatch = useAppDispatch();
  const {
    currentLocation,
    permissionGranted,
    isTracking,
    lastUpdate,
    error,
    accuracy,
    heading,
    speed,
  } = useAppSelector((state) => state.location);

  // Request location permissions
  const requestPermissions = useCallback(async () => {
    try {
      const granted = await LocationService.requestPermissions();
      dispatch(setPermissionGranted(granted));
      return granted;
    } catch (error: any) {
      dispatch(setLocationError(error.message || 'Permission request failed'));
      return false;
    }
  }, [dispatch]);

  // Get current location (one-time)
  const getCurrentLocation = useCallback(async () => {
    try {
      dispatch(clearLocationError());
      const coords = await LocationService.getCurrentLocation();
      
      if (coords) {
        dispatch(updateLocation({
          latitude: coords.latitude,
          longitude: coords.longitude,
          accuracy: coords.accuracy,
          heading: coords.heading || undefined,
          speed: coords.speed || undefined,
        }));
        return coords;
      }
      
      throw new Error('Failed to get location');
    } catch (error: any) {
      dispatch(setLocationError(error.message || 'Location fetch failed'));
      return null;
    }
  }, [dispatch]);

  // Start watching location changes
  const startWatchingLocation = useCallback(async (options?: {
    distanceInterval?: number;
    timeInterval?: number;
  }) => {
    try {
      dispatch(startTracking());
      
      const success = await LocationService.startWatching(
        (coords) => {
          dispatch(updateLocation({
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracy: coords.accuracy,
            heading: coords.heading || undefined,
            speed: coords.speed || undefined,
          }));
        },
        options
      );

      if (!success) {
        dispatch(stopTracking());
        dispatch(setLocationError('Failed to start location tracking'));
      }

      return success;
    } catch (error: any) {
      dispatch(stopTracking());
      dispatch(setLocationError(error.message || 'Location tracking failed'));
      return false;
    }
  }, [dispatch]);

  // Stop watching location changes
  const stopWatchingLocation = useCallback(async () => {
    await LocationService.stopWatching();
    dispatch(stopTracking());
  }, [dispatch]);

  // Get address from coordinates
  const getAddress = useCallback(async (latitude: number, longitude: number) => {
    try {
      return await LocationService.getAddressFromCoords(latitude, longitude);
    } catch (error) {
      console.error('Error getting address:', error);
      return null;
    }
  }, []);

  // Calculate distance between two points
  const calculateDistance = useCallback((
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ) => {
    return LocationService.calculateDistance(lat1, lon1, lat2, lon2);
  }, []);

  // Format distance for display
  const formatDistance = useCallback((distanceInKm: number) => {
    return LocationService.formatDistance(distanceInKm);
  }, []);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (isTracking) {
        LocationService.stopWatching();
      }
    };
  }, [isTracking]);

  return {
    currentLocation,
    permissionGranted,
    isTracking,
    lastUpdate,
    error,
    accuracy,
    heading,
    speed,
    requestPermissions,
    getCurrentLocation,
    startWatchingLocation,
    stopWatchingLocation,
    getAddress,
    calculateDistance,
    formatDistance,
  };
}
