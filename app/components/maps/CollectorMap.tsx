import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { LocationCoordinates } from '../../types/models';
import { APP_COLORS, SPACING } from '../../utils/constants';

interface CollectorMapProps {
  // User's current location
  userLocation: LocationCoordinates;
  
  // Collector's current location
  collectorLocation?: LocationCoordinates;
  
  // Collector details
  collectorName?: string;
  collectorVehicle?: string;
  collectorAvatar?: string;
  
  // Estimated arrival info
  estimatedArrival?: {
    distance: number; // in meters
    duration: number; // in minutes
  };
  
  // Route polyline coordinates (optional)
  routeCoordinates?: LocationCoordinates[];
  
  // Callback when user location marker is pressed
  onUserLocationPress?: () => void;
  
  // Callback when collector marker is pressed
  onCollectorPress?: () => void;
  
  // Show navigation button
  showNavigationButton?: boolean;
  onNavigatePress?: () => void;
  
  // Map style
  style?: any;
}

export const CollectorMap: React.FC<CollectorMapProps> = ({
  userLocation,
  collectorLocation,
  collectorName,
  collectorVehicle,
  estimatedArrival,
  routeCoordinates,
  onUserLocationPress,
  onCollectorPress,
  showNavigationButton = true,
  onNavigatePress,
  style,
}) => {
  const mapRef = useRef<MapView>(null);
  const [isMapReady, setIsMapReady] = useState(false);

  // Calculate initial region to show both markers
  const getInitialRegion = (): Region => {
    if (!collectorLocation) {
      return {
        latitude: userLocation.lat,
        longitude: userLocation.lng,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };
    }

    // Calculate bounds to show both user and collector
    const latitudes = [userLocation.lat, collectorLocation.lat];
    const longitudes = [userLocation.lng, collectorLocation.lng];

    const minLat = Math.min(...latitudes);
    const maxLat = Math.max(...latitudes);
    const minLng = Math.min(...longitudes);
    const maxLng = Math.max(...longitudes);

    const midLat = (minLat + maxLat) / 2;
    const midLng = (minLng + maxLng) / 2;

    const deltaLat = (maxLat - minLat) * 1.5; // Add padding
    const deltaLng = (maxLng - minLng) * 1.5;

    return {
      latitude: midLat,
      longitude: midLng,
      latitudeDelta: Math.max(deltaLat, 0.01),
      longitudeDelta: Math.max(deltaLng, 0.01),
    };
  };

  // Fit map to show both markers when collector location updates
  useEffect(() => {
    if (isMapReady && collectorLocation && mapRef.current) {
      const coordinates = [
        { latitude: userLocation.lat, longitude: userLocation.lng },
        { latitude: collectorLocation.lat, longitude: collectorLocation.lng },
      ];

      mapRef.current.fitToCoordinates(coordinates, {
        edgePadding: { top: 100, right: 50, bottom: 100, left: 50 },
        animated: true,
      });
    }
  }, [collectorLocation, isMapReady]);

  const formatDistance = (meters: number): string => {
    if (meters < 1000) {
      return `${Math.round(meters)}m`;
    }
    return `${(meters / 1000).toFixed(1)}km`;
  };

  const formatDuration = (minutes: number): string => {
    if (minutes < 60) {
      return `${Math.round(minutes)} min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return `${hours}h ${mins}m`;
  };

  return (
    <View style={[styles.container, style]}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={getInitialRegion()}
        showsUserLocation={false}
        showsMyLocationButton={false}
        showsCompass={true}
        onMapReady={() => setIsMapReady(true)}
      >
        {/* User Location Marker */}
        <Marker
          coordinate={{
            latitude: userLocation.lat,
            longitude: userLocation.lng,
          }}
          title="Your Location"
          description="Collection Point"
          pinColor={APP_COLORS.primary}
          onPress={onUserLocationPress}
        />

        {/* Collector Location Marker */}
        {collectorLocation && (
          <Marker
            coordinate={{
              latitude: collectorLocation.lat,
              longitude: collectorLocation.lng,
            }}
            title={collectorName || 'Collector'}
            description={collectorVehicle || 'On the way'}
            pinColor={APP_COLORS.secondary}
            onPress={onCollectorPress}
          >
            <View style={styles.collectorMarker}>
              <Text style={styles.collectorMarkerIcon}>🚛</Text>
            </View>
          </Marker>
        )}

        {/* Route Polyline */}
        {routeCoordinates && routeCoordinates.length > 0 && (
          <Polyline
            coordinates={routeCoordinates.map(coord => ({
              latitude: coord.lat,
              longitude: coord.lng,
            }))}
            strokeColor={APP_COLORS.secondary}
            strokeWidth={4}
            lineDashPattern={[10, 5]}
          />
        )}
      </MapView>

      {/* Estimated Arrival Info Card */}
      {estimatedArrival && (
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Distance</Text>
              <Text style={styles.infoValue}>
                {formatDistance(estimatedArrival.distance)}
              </Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>ETA</Text>
              <Text style={styles.infoValue}>
                {formatDuration(estimatedArrival.duration)}
              </Text>
            </View>
          </View>

          {collectorName && (
            <Text style={styles.collectorInfo}>
              {collectorName} {collectorVehicle && `• ${collectorVehicle}`}
            </Text>
          )}

          {showNavigationButton && onNavigatePress && (
            <TouchableOpacity
              style={styles.navigateButton}
              onPress={onNavigatePress}
              activeOpacity={0.7}
            >
              <Text style={styles.navigateButtonText}>
                🧭 Open in Maps
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Loading Indicator */}
      {!isMapReady && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={APP_COLORS.primary} />
          <Text style={styles.loadingText}>Loading map...</Text>
        </View>
      )}

      {/* Recenter Button */}
      {isMapReady && (
        <TouchableOpacity
          style={styles.recenterButton}
          onPress={() => {
            if (mapRef.current && collectorLocation) {
              const coordinates = [
                { latitude: userLocation.lat, longitude: userLocation.lng },
                { latitude: collectorLocation.lat, longitude: collectorLocation.lng },
              ];
              mapRef.current.fitToCoordinates(coordinates, {
                edgePadding: { top: 100, right: 50, bottom: 100, left: 50 },
                animated: true,
              });
            }
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.recenterButtonIcon}>📍</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  collectorMarker: {
    width: 40,
    height: 40,
    backgroundColor: APP_COLORS.secondary,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: APP_COLORS.background,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  collectorMarkerIcon: {
    fontSize: 24,
  },
  infoCard: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    right: SPACING.md,
    backgroundColor: APP_COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: APP_COLORS.textSecondary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 20,
    fontWeight: '700',
    color: APP_COLORS.text,
  },
  infoDivider: {
    width: 1,
    height: 40,
    backgroundColor: APP_COLORS.border,
    marginHorizontal: SPACING.md,
  },
  collectorInfo: {
    marginTop: SPACING.sm,
    fontSize: 14,
    color: APP_COLORS.textSecondary,
    textAlign: 'center',
  },
  navigateButton: {
    marginTop: SPACING.md,
    backgroundColor: APP_COLORS.secondary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  navigateButtonText: {
    color: APP_COLORS.textLight,
    fontSize: 14,
    fontWeight: '600',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: APP_COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: SPACING.sm,
    fontSize: 14,
    color: APP_COLORS.textSecondary,
  },
  recenterButton: {
    position: 'absolute',
    bottom: SPACING.xl,
    right: SPACING.md,
    width: 48,
    height: 48,
    backgroundColor: APP_COLORS.background,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  recenterButtonIcon: {
    fontSize: 24,
  },
});
