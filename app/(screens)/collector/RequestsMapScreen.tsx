import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import * as collectorsApi from '../../api/collectors.api';
import { Button, Card, Loading } from '../../components/common';
import { StatusBadge } from '../../components/requests';
import { useLocation } from '../../hooks/useLocation';
import { CollectionRequest, LocationCoordinates } from '../../types/models';
import { APP_COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { formatDistance } from '../../utils/helpers';

export default function RequestsMapScreen() {
  const { currentLocation, requestPermissions, isTracking } = useLocation();
  const mapRef = useRef<MapView>(null);
  const [requests, setRequests] = useState<CollectionRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<CollectionRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [radius, setRadius] = useState(5); // km

  // Fetch nearby requests
  const fetchNearbyRequests = async () => {
    if (!currentLocation) return;

    try {
      setIsLoading(true);
      const response = await collectorsApi.getNearbyCollectors(
        currentLocation.lat,
        currentLocation.lng,
        radius
      );

      if (response.success && response.data) {
        // In real app, this would fetch nearby requests, not collectors
        // For now, we'll use mock data
        setRequests([]);
      }
    } catch (error) {
      console.error('Error fetching nearby requests:', error);
      Alert.alert('Error', 'Failed to load nearby requests');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    requestPermissions();
  }, []);

  useEffect(() => {
    if (currentLocation) {
      fetchNearbyRequests();
    }
  }, [currentLocation, radius]);

  const handleAcceptRequest = async (requestId: string) => {
    try {
      const response = await collectorsApi.acceptRequest(requestId);
      
      if (response.success) {
        Alert.alert('Success', 'Request accepted! Navigate to Active Job to start.', [
          {
            text: 'OK',
            onPress: () => {
              // Navigate to active job screen
              setRequests(prev => prev.filter(r => r.id !== requestId));
              setSelectedRequest(null);
            },
          },
        ]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to accept request');
    }
  };

  const handleRejectRequest = (requestId: string) => {
    Alert.alert(
      'Reject Request',
      'Are you sure you want to reject this request?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reject',
          style: 'destructive',
          onPress: async () => {
            try {
              await collectorsApi.rejectRequest(requestId, 'Too far away');
              setRequests(prev => prev.filter(r => r.id !== requestId));
              setSelectedRequest(null);
            } catch (error) {
              Alert.alert('Error', 'Failed to reject request');
            }
          },
        },
      ]
    );
  };

  const getInitialRegion = (): Region => {
    if (!currentLocation) {
      return {
        latitude: -1.0921, // Kiambu, Kenya
        longitude: 36.8343,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      };
    }

    return {
      latitude: currentLocation.lat,
      longitude: currentLocation.lng,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    };
  };

  const calculateDistanceFromUser = (location: LocationCoordinates): number => {
    if (!currentLocation) return 0;
    
    const R = 6371; // Earth's radius in km
    const dLat = (location.lat - currentLocation.lat) * Math.PI / 180;
    const dLon = (location.lng - currentLocation.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(currentLocation.lat * Math.PI / 180) * Math.cos(location.lat * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  if (!currentLocation) {
    return <Loading type="fullscreen" message="Getting your location..." />;
  }

  return (
    <View style={styles.container}>
      {/* Map */}
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={getInitialRegion()}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {/* User Location */}
        <Marker
          coordinate={{
            latitude: currentLocation.lat,
            longitude: currentLocation.lng,
          }}
          title="Your Location"
        >
          <View style={styles.userMarker}>
            <Text style={styles.userMarkerIcon}>📍</Text>
          </View>
        </Marker>

        {/* Request Markers */}
        {requests.map(request => (
          <Marker
            key={request.id}
            coordinate={{
              latitude: request.location.lat,
              longitude: request.location.lng,
            }}
            onPress={() => setSelectedRequest(request)}
          >
            <View
              style={[
                styles.requestMarker,
                selectedRequest?.id === request.id && styles.selectedMarker,
              ]}
            >
              <Text style={styles.requestMarkerIcon}>📦</Text>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Radius Filter */}
      <View style={styles.radiusFilter}>
        <Text style={styles.radiusLabel}>Search Radius</Text>
        <View style={styles.radiusButtons}>
          {[5, 10, 20].map(r => (
            <TouchableOpacity
              key={r}
              style={[styles.radiusButton, radius === r && styles.radiusButtonActive]}
              onPress={() => setRadius(r)}
            >
              <Text
                style={[
                  styles.radiusButtonText,
                  radius === r && styles.radiusButtonTextActive,
                ]}
              >
                {r}km
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Selected Request Card */}
      {selectedRequest && (
        <View style={styles.detailsCard}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.detailsHeader}>
              <StatusBadge status={selectedRequest.status} size="small" />
              <TouchableOpacity
                onPress={() => setSelectedRequest(null)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.detailsContent}>
              {/* Distance & Points */}
              <View style={styles.detailsRow}>
                <View style={styles.detailsItem}>
                  <Text style={styles.detailsLabel}>Distance</Text>
                  <Text style={styles.detailsValue}>
                    {formatDistance(
                      calculateDistanceFromUser(selectedRequest.location) * 1000
                    )}
                  </Text>
                </View>
                <View style={styles.detailsItem}>
                  <Text style={styles.detailsLabel}>Estimated Points</Text>
                  <Text style={[styles.detailsValue, { color: APP_COLORS.primary }]}>
                    {selectedRequest.estimatedPoints} pts
                  </Text>
                </View>
              </View>

              {/* Address */}
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>📍 Location</Text>
                <Text style={styles.sectionValue}>
                  {selectedRequest.location.address}
                </Text>
              </View>

              {/* Materials */}
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>♻️ Materials</Text>
                <View style={styles.materialsGrid}>
                  {selectedRequest.materials.map((material, index) => (
                    <View key={index} style={styles.materialChip}>
                      <Text style={styles.materialChipText}>
                        {material.type}: {material.weight}kg
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Total Weight */}
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>⚖️ Total Weight</Text>
                <Text style={styles.sectionValue}>
                  {selectedRequest.totalWeight}kg
                </Text>
              </View>

              {/* Notes */}
              {selectedRequest.notes && (
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>📝 Notes</Text>
                  <Text style={styles.sectionValue}>{selectedRequest.notes}</Text>
                </View>
              )}

              {/* Actions */}
              <View style={styles.actions}>
                <Button
                  variant="primary"
                  onPress={() => handleAcceptRequest(selectedRequest.id)}
                  style={styles.actionButton}
                >
                  Accept Job
                </Button>
                <Button
                  variant="outline"
                  onPress={() => handleRejectRequest(selectedRequest.id)}
                  style={styles.actionButton}
                >
                  Reject
                </Button>
              </View>
            </View>
          </ScrollView>
        </View>
      )}

      {/* Empty State */}
      {!isLoading && requests.length === 0 && !selectedRequest && (
        <View style={styles.emptyState}>
          <Card variant="elevated" style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No Requests Nearby</Text>
            <Text style={styles.emptyText}>
              Try increasing the search radius or check back later
            </Text>
          </Card>
        </View>
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <Loading type="inline" message="Loading requests..." />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  userMarker: {
    width: 40,
    height: 40,
    backgroundColor: APP_COLORS.primary,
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
  userMarkerIcon: {
    fontSize: 24,
  },
  requestMarker: {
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
    backgroundColor: APP_COLORS.accent,
    transform: [{ scale: 1.2 }],
  },
  requestMarkerIcon: {
    fontSize: 20,
  },
  radiusFilter: {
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
  radiusLabel: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  radiusButtons: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  radiusButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    backgroundColor: APP_COLORS.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    alignItems: 'center',
  },
  radiusButtonActive: {
    backgroundColor: APP_COLORS.primaryLight,
    borderColor: APP_COLORS.primary,
  },
  radiusButtonText: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.text,
    fontWeight: '500',
  },
  radiusButtonTextActive: {
    color: APP_COLORS.primary,
    fontWeight: '600',
  },
  detailsCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: '60%',
    backgroundColor: APP_COLORS.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: APP_COLORS.border,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: APP_COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: APP_COLORS.textSecondary,
  },
  detailsContent: {
    padding: SPACING.md,
  },
  detailsRow: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
    gap: SPACING.md,
  },
  detailsItem: {
    flex: 1,
    backgroundColor: APP_COLORS.surface,
    padding: SPACING.md,
    borderRadius: 12,
  },
  detailsLabel: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  detailsValue: {
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '600',
    color: APP_COLORS.text,
  },
  section: {
    marginBottom: SPACING.md,
  },
  sectionLabel: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  sectionValue: {
    fontSize: TYPOGRAPHY.body1,
    color: APP_COLORS.text,
  },
  materialsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  materialChip: {
    backgroundColor: APP_COLORS.primaryLight,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: 12,
  },
  materialChipText: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.primary,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  actionButton: {
    flex: 1,
  },
  emptyState: {
    position: 'absolute',
    bottom: SPACING.xl,
    left: SPACING.md,
    right: SPACING.md,
  },
  emptyCard: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    textAlign: 'center',
  },
  loadingOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }],
  },
});
