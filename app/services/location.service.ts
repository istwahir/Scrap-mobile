import * as Location from 'expo-location';

class LocationService {
  private watchSubscription: Location.LocationSubscription | null = null;

  // Request location permissions
  async requestPermissions(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting location permissions:', error);
      return false;
    }
  }

  // Request background location permissions (for collector tracking)
  async requestBackgroundPermissions(): Promise<boolean> {
    try {
      const { status } = await Location.requestBackgroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting background location permissions:', error);
      return false;
    }
  }

  // Check if permissions are granted
  async hasPermissions(): Promise<boolean> {
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error checking location permissions:', error);
      return false;
    }
  }

  // Get current location (one-time)
  async getCurrentLocation(): Promise<Location.LocationObjectCoords | null> {
    try {
      const hasPermission = await this.hasPermissions();
      if (!hasPermission) {
        const granted = await this.requestPermissions();
        if (!granted) return null;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      return location.coords;
    } catch (error) {
      console.error('Error getting current location:', error);
      return null;
    }
  }

  // Start watching location changes
  async startWatching(
    onLocationUpdate: (coords: Location.LocationObjectCoords) => void,
    options?: {
      accuracy?: Location.Accuracy;
      distanceInterval?: number;
      timeInterval?: number;
    }
  ): Promise<boolean> {
    try {
      const hasPermission = await this.hasPermissions();
      if (!hasPermission) {
        const granted = await this.requestPermissions();
        if (!granted) return false;
      }

      // Stop existing watch if any
      await this.stopWatching();

      this.watchSubscription = await Location.watchPositionAsync(
        {
          accuracy: options?.accuracy || Location.Accuracy.High,
          distanceInterval: options?.distanceInterval || 10, // meters
          timeInterval: options?.timeInterval || 5000, // milliseconds
        },
        (location) => {
          onLocationUpdate(location.coords);
        }
      );

      return true;
    } catch (error) {
      console.error('Error starting location watch:', error);
      return false;
    }
  }

  // Stop watching location changes
  async stopWatching(): Promise<void> {
    if (this.watchSubscription) {
      this.watchSubscription.remove();
      this.watchSubscription = null;
    }
  }

  // Geocode address to coordinates
  async geocodeAddress(address: string): Promise<Location.LocationGeocodedLocation[]> {
    try {
      return await Location.geocodeAsync(address);
    } catch (error) {
      console.error('Error geocoding address:', error);
      return [];
    }
  }

  // Reverse geocode coordinates to address
  async reverseGeocode(
    latitude: number,
    longitude: number
  ): Promise<Location.LocationGeocodedAddress[]> {
    try {
      return await Location.reverseGeocodeAsync({ latitude, longitude });
    } catch (error) {
      console.error('Error reverse geocoding:', error);
      return [];
    }
  }

  // Get formatted address from coordinates
  async getAddressFromCoords(
    latitude: number,
    longitude: number
  ): Promise<string | null> {
    try {
      const addresses = await this.reverseGeocode(latitude, longitude);
      if (addresses.length > 0) {
        const addr = addresses[0];
        return `${addr.street || ''} ${addr.name || ''}, ${addr.city || ''}, ${addr.region || ''}`.trim();
      }
      return null;
    } catch (error) {
      console.error('Error getting address:', error);
      return null;
    }
  }

  // Calculate distance between two coordinates (Haversine formula)
  calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) *
        Math.cos(this.toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in kilometers
  }

  // Convert degrees to radians
  private toRad(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }

  // Format distance for display
  formatDistance(distanceInKm: number): string {
    if (distanceInKm < 1) {
      return `${Math.round(distanceInKm * 1000)}m`;
    }
    return `${distanceInKm.toFixed(1)}km`;
  }

  // Check if location is within radius
  isWithinRadius(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
    radiusKm: number
  ): boolean {
    const distance = this.calculateDistance(lat1, lon1, lat2, lon2);
    return distance <= radiusKm;
  }

  // Get heading/bearing between two points
  getHeading(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const dLon = this.toRad(lon2 - lon1);
    const lat1Rad = this.toRad(lat1);
    const lat2Rad = this.toRad(lat2);

    const y = Math.sin(dLon) * Math.cos(lat2Rad);
    const x =
      Math.cos(lat1Rad) * Math.sin(lat2Rad) -
      Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(dLon);

    let heading = Math.atan2(y, x);
    heading = (heading * 180) / Math.PI;
    return (heading + 360) % 360; // Normalize to 0-360
  }

  // Estimate time to reach destination (assuming constant speed)
  estimateTimeToReach(
    distanceKm: number,
    speedKmh: number = 30 // default average speed
  ): number {
    return (distanceKm / speedKmh) * 60; // returns minutes
  }

  // Format time for display
  formatTime(minutes: number): string {
    if (minutes < 1) {
      return 'Less than a minute';
    }
    if (minutes < 60) {
      return `${Math.round(minutes)} min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return `${hours}h ${mins}m`;
  }
}

export default new LocationService();
