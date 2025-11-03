import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MapView, { Callout, Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { DropoffPoint, LocationCoordinates } from '../../types/models';
import { APP_COLORS, SPACING } from '../../utils/constants';

interface DropoffMapProps {
  // User's current location
  userLocation: LocationCoordinates;
  
  // Drop-off points to display
  dropoffPoints: DropoffPoint[];
  
  // Currently selected drop-off point
  selectedDropoffId?: string;
  
  // Callback when drop-off point is selected
  onDropoffSelect?: (dropoff: DropoffPoint) => void;
  
  // Callback when "Get Directions" is pressed
  onGetDirections?: (dropoff: DropoffPoint) => void;
  
  // Enable clustering for multiple markers
  enableClustering?: boolean;
  
  // Filter by material type
  materialFilter?: string;
  onFilterChange?: (material: string) => void;
  
  // Show search bar
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  
  // Map style
  style?: any;
}

export const DropoffMap: React.FC<DropoffMapProps> = ({
  userLocation,
  dropoffPoints,
  selectedDropoffId,
  onDropoffSelect,
  onGetDirections,
  enableClustering = true,
  materialFilter,
  onFilterChange,
  showSearch = false,
  onSearch,
  style,
}) => {
  const mapRef = useRef<MapView>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Common material types for quick filtering
  const materialTypes = [
    { id: 'all', name: 'All', icon: '🔄' },
    { id: 'plastic', name: 'Plastic', icon: '♻️' },
    { id: 'paper', name: 'Paper', icon: '📄' },
    { id: 'metal', name: 'Metal', icon: '🔩' },
    { id: 'glass', name: 'Glass', icon: '🍾' },
    { id: 'electronics', name: 'Electronics', icon: '💻' },
  ];

  // Calculate initial region to show all drop-off points
  const getInitialRegion = (): Region => {
    if (dropoffPoints.length === 0) {
      return {
        latitude: userLocation.lat,
        longitude: userLocation.lng,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      };
    }

    const latitudes = [userLocation.lat, ...dropoffPoints.map(d => d.location.lat)];
    const longitudes = [userLocation.lng, ...dropoffPoints.map(d => d.location.lng)];

    const minLat = Math.min(...latitudes);
    const maxLat = Math.max(...latitudes);
    const minLng = Math.min(...longitudes);
    const maxLng = Math.max(...longitudes);

    const midLat = (minLat + maxLat) / 2;
    const midLng = (minLng + maxLng) / 2;

    const deltaLat = (maxLat - minLat) * 1.3;
    const deltaLng = (maxLng - minLng) * 1.3;

    return {
      latitude: midLat,
      longitude: midLng,
      latitudeDelta: Math.max(deltaLat, 0.05),
      longitudeDelta: Math.max(deltaLng, 0.05),
    };
  };

  // Fit map to show all markers
  const fitToMarkers = () => {
    if (isMapReady && mapRef.current && dropoffPoints.length > 0) {
      const coordinates = [
        { latitude: userLocation.lat, longitude: userLocation.lng },
        ...dropoffPoints.map(d => ({
          latitude: d.location.lat,
          longitude: d.location.lng,
        })),
      ];

      mapRef.current.fitToCoordinates(coordinates, {
        edgePadding: { top: 100, right: 50, bottom: 100, left: 50 },
        animated: true,
      });
    }
  };

  // Focus on selected drop-off point
  useEffect(() => {
    if (isMapReady && selectedDropoffId && mapRef.current) {
      const selected = dropoffPoints.find(d => d.id === selectedDropoffId);
      if (selected) {
        mapRef.current.animateToRegion({
          latitude: selected.location.lat,
          longitude: selected.location.lng,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }, 300);
      }
    }
  }, [selectedDropoffId, isMapReady]);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (onSearch) {
      onSearch(text);
    }
  };

  const handleFilterSelect = (materialId: string) => {
    if (onFilterChange) {
      onFilterChange(materialId);
    }
    setShowFilters(false);
  };

  const renderDropoffMarker = (dropoff: DropoffPoint) => {
    const isSelected = dropoff.id === selectedDropoffId;

    return (
      <Marker
        key={dropoff.id}
        coordinate={{
          latitude: dropoff.location.lat,
          longitude: dropoff.location.lng,
        }}
        pinColor={isSelected ? APP_COLORS.primary : APP_COLORS.secondary}
        onPress={() => onDropoffSelect && onDropoffSelect(dropoff)}
      >
        <View style={[styles.dropoffMarker, isSelected && styles.selectedMarker]}>
          <Text style={styles.dropoffMarkerIcon}>📍</Text>
        </View>

        <Callout
          style={styles.callout}
          onPress={() => onDropoffSelect && onDropoffSelect(dropoff)}
        >
          <View style={styles.calloutContent}>
            <Text style={styles.calloutTitle}>{dropoff.name}</Text>
            {dropoff.rating && (
              <Text style={styles.calloutRating}>
                ⭐ {dropoff.rating.toFixed(1)}
              </Text>
            )}
            <Text style={styles.calloutMaterials} numberOfLines={2}>
              Accepts: {dropoff.acceptedMaterials.join(', ')}
            </Text>
            {onGetDirections && (
              <TouchableOpacity
                style={styles.directionsButton}
                onPress={() => onGetDirections(dropoff)}
              >
                <Text style={styles.directionsButtonText}>
                  Get Directions →
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </Callout>
      </Marker>
    );
  };

  return (
    <View style={[styles.container, style]}>
      {/* Search Bar */}
      {showSearch && (
        <View style={styles.searchBar}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search drop-off points..."
            value={searchQuery}
            onChangeText={handleSearch}
            placeholderTextColor={APP_COLORS.placeholder}
          />
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setShowFilters(!showFilters)}
          >
            <Text style={styles.filterButtonIcon}>🔍</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Material Filter Pills */}
      {showFilters && (
        <View style={styles.filterPills}>
          {materialTypes.map(material => (
            <TouchableOpacity
              key={material.id}
              style={[
                styles.filterPill,
                materialFilter === material.id && styles.filterPillActive,
              ]}
              onPress={() => handleFilterSelect(material.id)}
            >
              <Text style={styles.filterPillIcon}>{material.icon}</Text>
              <Text
                style={[
                  styles.filterPillText,
                  materialFilter === material.id && styles.filterPillTextActive,
                ]}
              >
                {material.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Map */}
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={getInitialRegion()}
        showsUserLocation={true}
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
          pinColor={APP_COLORS.accent}
        >
          <View style={styles.userMarker}>
            <Text style={styles.userMarkerIcon}>📍</Text>
          </View>
        </Marker>

        {/* Drop-off Point Markers */}
        {dropoffPoints.map(dropoff => renderDropoffMarker(dropoff))}
      </MapView>

      {/* Loading Indicator */}
      {!isMapReady && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={APP_COLORS.primary} />
          <Text style={styles.loadingText}>Loading map...</Text>
        </View>
      )}

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        {/* Fit All Markers Button */}
        <TouchableOpacity
          style={styles.actionButton}
          onPress={fitToMarkers}
          activeOpacity={0.7}
        >
          <Text style={styles.actionButtonIcon}>🗺️</Text>
        </TouchableOpacity>

        {/* My Location Button */}
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            if (mapRef.current) {
              mapRef.current.animateToRegion({
                latitude: userLocation.lat,
                longitude: userLocation.lng,
                latitudeDelta: 0.02,
                longitudeDelta: 0.02,
              }, 300);
            }
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.actionButtonIcon}>📍</Text>
        </TouchableOpacity>
      </View>

      {/* Drop-off Points Count */}
      <View style={styles.countBadge}>
        <Text style={styles.countBadgeText}>
          {dropoffPoints.length} point{dropoffPoints.length !== 1 ? 's' : ''}
        </Text>
      </View>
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
  searchBar: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: APP_COLORS.background,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 10,
  },
  searchInput: {
    flex: 1,
    padding: SPACING.md,
    fontSize: 16,
    color: APP_COLORS.text,
  },
  filterButton: {
    padding: SPACING.md,
  },
  filterButtonIcon: {
    fontSize: 20,
  },
  filterPills: {
    position: 'absolute',
    top: 72,
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    backgroundColor: APP_COLORS.background,
    borderRadius: 12,
    padding: SPACING.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 9,
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    backgroundColor: APP_COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  filterPillActive: {
    backgroundColor: APP_COLORS.primaryLight,
    borderColor: APP_COLORS.primary,
  },
  filterPillIcon: {
    fontSize: 16,
    marginRight: SPACING.xs,
  },
  filterPillText: {
    fontSize: 14,
    color: APP_COLORS.text,
  },
  filterPillTextActive: {
    color: APP_COLORS.primary,
    fontWeight: '600',
  },
  userMarker: {
    width: 36,
    height: 36,
    backgroundColor: APP_COLORS.accent,
    borderRadius: 18,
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
  userMarkerIcon: {
    fontSize: 20,
  },
  dropoffMarker: {
    width: 36,
    height: 36,
    backgroundColor: APP_COLORS.secondary,
    borderRadius: 18,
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
  selectedMarker: {
    backgroundColor: APP_COLORS.primary,
    transform: [{ scale: 1.2 }],
  },
  dropoffMarkerIcon: {
    fontSize: 20,
  },
  callout: {
    width: 250,
  },
  calloutContent: {
    padding: SPACING.sm,
  },
  calloutTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: SPACING.xs,
  },
  calloutRating: {
    fontSize: 14,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  calloutMaterials: {
    fontSize: 12,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  directionsButton: {
    backgroundColor: APP_COLORS.secondary,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: 6,
    alignItems: 'center',
  },
  directionsButtonText: {
    color: APP_COLORS.textLight,
    fontSize: 12,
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
  actionButtons: {
    position: 'absolute',
    bottom: SPACING.xl,
    right: SPACING.md,
    gap: SPACING.sm,
  },
  actionButton: {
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
  actionButtonIcon: {
    fontSize: 24,
  },
  countBadge: {
    position: 'absolute',
    bottom: SPACING.xl,
    left: SPACING.md,
    backgroundColor: APP_COLORS.background,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  countBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: APP_COLORS.text,
  },
});
