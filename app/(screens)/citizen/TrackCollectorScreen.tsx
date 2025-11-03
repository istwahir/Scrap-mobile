import { requestsApi } from '@/app/api';
import Button from '@/app/components/common/Button';
import Card from '@/app/components/common/Card';
import Loading from '@/app/components/common/Loading';
import { CollectorMap } from '@/app/components/maps';
import StatusBadge from '@/app/components/requests/StatusBadge';
import { useLocation } from '@/app/hooks/useLocation';
import { useSocket } from '@/app/hooks/useSocket';
import { CollectionRequest, Material } from '@/app/types/models';
import { APP_COLORS, SPACING } from '@/app/utils/constants';
import {
  formatDateTime,
  formatDistance
} from '@/app/utils/helpers';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface CollectorLocation {
  lat: number;
  lng: number;
  heading?: number;
  speed?: number;
}

interface CollectorInfo {
  id: string;
  name: string;
  phone: string;
  vehicle_type: string;
  vehicle_number: string;
  rating: number;
  profile_image?: string;
}

export default function TrackCollectorScreen() {
  const params = useLocalSearchParams();
  const requestId = params.requestId as string;

  const { currentLocation } = useLocation();
  const { isConnected, joinRequestRoom, leaveRequestRoom } = useSocket();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [request, setRequest] = useState<CollectionRequest | null>(null);
  const [collector, setCollector] = useState<CollectorInfo | null>(null);
  const [collectorLocation, setCollectorLocation] =
    useState<CollectorLocation | null>(null);
  const [eta, setEta] = useState<string>('Calculating...');
  const [distance, setDistance] = useState<string>('--');

  // Load request and collector details
  const loadRequestDetails = async () => {
    try {
      setLoading(true);
      const response = await requestsApi.getRequestById(requestId);

      if (response.success && response.data) {
        setRequest(response.data);

        // Load collector details if assigned
        if (response.data.collector_id) {
          await loadCollectorDetails(response.data.collector_id);
        }
      } else {
        Alert.alert('Error', 'Failed to load request details');
      }
    } catch (error) {
      console.error('Load request error:', error);
      Alert.alert('Error', 'Failed to load request details');
    } finally {
      setLoading(false);
    }
  };

  // Load collector details
  const loadCollectorDetails = async (collectorId: string) => {
    try {
      const response = await requestsApi.getCollectorInfo(collectorId);

      if (response.success && response.data) {
        setCollector(response.data);
      }
    } catch (error) {
      console.error('Load collector error:', error);
    }
  };

  // Handle refresh
  const handleRefresh = async () => {
    setRefreshing(true);
    await loadRequestDetails();
    setRefreshing(false);
  };

  // Calculate distance and ETA when collector location updates
  useEffect(() => {
    if (collectorLocation && request) {
      const dist = calculateDistance(
        collectorLocation.lat,
        collectorLocation.lng,
        request.location.lat,
        request.location.lng
      );

      setDistance(formatDistance(dist));

      // Estimate ETA (assuming average speed of 30 km/h)
      const estimatedMinutes = Math.ceil(dist / 500); // 500m per minute
      if (estimatedMinutes < 1) {
        setEta('Arriving now');
      } else if (estimatedMinutes === 1) {
        setEta('1 minute');
      } else {
        setEta(`${estimatedMinutes} minutes`);
      }
    }
  }, [collectorLocation, request]);

  // Socket connection for real-time updates
  useEffect(() => {
    if (isConnected && requestId) {
      // Join the request room for updates
      joinRequestRoom(requestId);

      // Clean up on unmount
      return () => {
        leaveRequestRoom(requestId);
      };
    }
  }, [isConnected, requestId, joinRequestRoom, leaveRequestRoom]);

  // Load initial data
  useEffect(() => {
    loadRequestDetails();
  }, [requestId]);

  // Calculate distance using Haversine formula
  const calculateDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number => {
    const R = 6371e3; // Earth radius in meters
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
  };

  // Handle call collector
  const handleCallCollector = () => {
    if (collector?.phone) {
      Alert.alert(
        'Call Collector',
        `Do you want to call ${collector.name}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Call',
            onPress: () => {
              Linking.openURL(`tel:${collector.phone}`);
            },
          },
        ]
      );
    }
  };

  // Handle cancel request
  const handleCancelRequest = () => {
    Alert.alert(
      'Cancel Request',
      'Are you sure you want to cancel this collection request?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await requestsApi.cancelRequest(requestId);
              if (response.success) {
                Alert.alert('Success', 'Request cancelled successfully', [
                  { text: 'OK', onPress: () => {} },
                ]);
              } else {
                Alert.alert('Error', 'Failed to cancel request');
              }
            } catch (error) {
              console.error('Cancel request error:', error);
              Alert.alert('Error', 'Failed to cancel request');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return <Loading visible={true} message="Loading request details..." />;
  }

  if (!request) {
    return (
      <View style={styles.container}>
        <Card style={styles.emptyCard}>
          <Text style={styles.emptyText}>Request not found</Text>
          <Button title="Go Back" onPress={() => {}} />
        </Card>
      </View>
    );
  }

  const showCollectorInfo =
    request.status !== 'pending' && request.status !== 'cancelled';

  return (
    <View style={styles.container}>
      {/* Map View - 40% of screen */}
      <View style={styles.mapContainer}>
        {currentLocation && request && (
          <CollectorMap
            userLocation={{ lat: currentLocation.latitude, lng: currentLocation.longitude }}
            collectorLocation={collectorLocation || undefined}
          />
        )}

        {/* ETA Info Overlay */}
        {showCollectorInfo && collectorLocation && (
          <Card style={styles.etaCard}>
            <Text style={styles.etaLabel}>Estimated Arrival</Text>
            <Text style={styles.etaValue}>{eta}</Text>
            <Text style={styles.distanceText}>{distance} away</Text>
          </Card>
        )}
      </View>

      {/* Details View - 60% of screen */}
      <ScrollView
        style={styles.detailsContainer}
        contentContainerStyle={styles.detailsContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Request Status */}
        <Card style={styles.card}>
          <View style={styles.statusRow}>
            <Text style={styles.sectionTitle}>Request Status</Text>
            <StatusBadge status={request.status} />
          </View>
          {request.scheduledDate && (
            <Text style={styles.scheduledText}>
              Scheduled for {formatDateTime(request.scheduledDate)}
            </Text>
          )}
        </Card>

        {/* Collector Info */}
        {showCollectorInfo && collector && (
          <Card style={styles.card}>
            <Text style={styles.sectionTitle}>Your Collector</Text>

            <View style={styles.collectorHeader}>
              {/* Collector Avatar */}
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {collector.name.charAt(0).toUpperCase()}
                </Text>
              </View>

              <View style={styles.collectorInfo}>
                <Text style={styles.collectorName}>{collector.name}</Text>
                <View style={styles.ratingRow}>
                  <Text style={styles.ratingStars}>
                    {'⭐'.repeat(Math.floor(collector.rating))}
                  </Text>
                  <Text style={styles.ratingValue}>{collector.rating}</Text>
                </View>
                <Text style={styles.vehicleText}>
                  {collector.vehicle_type} • {collector.vehicle_number}
                </Text>
              </View>
            </View>

            {/* Call Button */}
            <Button
              title={`Call ${collector.name}`}
              onPress={handleCallCollector}
              style={styles.callButton}
            />
          </Card>
        )}

        {/* Collection Point */}
        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Collection Point</Text>
          <Text style={styles.addressText}>{request.location.address}</Text>
          {request.notes && (
            <View style={styles.notesContainer}>
              <Text style={styles.notesText}>{request.notes}</Text>
            </View>
          )}
        </Card>

        {/* Materials */}
        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Materials for Collection</Text>
          {request.materials.map((material: Material, index: number) => (
            <View key={index} style={styles.materialRow}>
              <View style={styles.materialInfo}>
                <Text style={styles.materialType}>
                  {material.type.charAt(0).toUpperCase() +
                    material.type.slice(1)}
                </Text>
              </View>
              <Text style={styles.materialWeight}>
                {material.weight} kg
              </Text>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Weight:</Text>
            <Text style={styles.totalValue}>
              {request.materials.reduce(
                (sum, m: Material) => sum + m.weight,
                0
              )}{' '}
              kg
            </Text>
          </View>

          {request.estimatedPoints && (
            <View style={styles.pointsRow}>
              <Text style={styles.pointsLabel}>Estimated Points:</Text>
              <Text style={styles.pointsValue}>
                {request.estimatedPoints} pts
              </Text>
            </View>
          )}
        </Card>

        {/* Connection Status */}
        {!isConnected && (
          <Card style={styles.warningCard}>
            <Text style={styles.warningText}>
              ⚠️ Real-time updates unavailable. Reconnecting...
            </Text>
          </Card>
        )}

        {/* Cancel Button */}
        {request.status === 'pending' && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancelRequest}
          >
            <Text style={styles.cancelButtonText}>Cancel Request</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APP_COLORS.background,
  },
  mapContainer: {
    height: '40%',
    position: 'relative',
  },
  etaCard: {
    position: 'absolute',
    top: SPACING.lg,
    left: SPACING.md,
    right: SPACING.md,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: SPACING.md,
    alignItems: 'center',
  },
  etaLabel: {
    fontSize: 12,
    color: APP_COLORS.textSecondary,
    marginBottom: 4,
  },
  etaValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: APP_COLORS.primary,
  },
  distanceText: {
    fontSize: 14,
    color: APP_COLORS.textSecondary,
    marginTop: 4,
  },
  detailsContainer: {
    flex: 1,
  },
  detailsContent: {
    padding: SPACING.md,
  },
  card: {
    marginBottom: SPACING.md,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: SPACING.sm,
  },
  scheduledText: {
    fontSize: 14,
    color: APP_COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  collectorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: APP_COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  collectorInfo: {
    flex: 1,
  },
  collectorName: {
    fontSize: 18,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingStars: {
    fontSize: 14,
    marginRight: 4,
  },
  ratingValue: {
    fontSize: 14,
    fontWeight: '600',
    color: APP_COLORS.text,
  },
  vehicleText: {
    fontSize: 14,
    color: APP_COLORS.textSecondary,
  },
  callButton: {
    marginTop: SPACING.sm,
  },
  addressText: {
    fontSize: 14,
    color: APP_COLORS.text,
    lineHeight: 20,
  },
  notesContainer: {
    marginTop: SPACING.sm,
    padding: SPACING.sm,
    backgroundColor: APP_COLORS.backgroundSecondary,
    borderRadius: 8,
  },
  notesLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: APP_COLORS.textSecondary,
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    color: APP_COLORS.text,
    lineHeight: 20,
  },
  materialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: APP_COLORS.border,
  },
  materialInfo: {
    flex: 1,
  },
  materialType: {
    fontSize: 14,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: 2,
  },
  materialDesc: {
    fontSize: 12,
    color: APP_COLORS.textSecondary,
  },
  materialWeight: {
    fontSize: 14,
    fontWeight: '600',
    color: APP_COLORS.primary,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 2,
    borderTopColor: APP_COLORS.border,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: APP_COLORS.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: APP_COLORS.primary,
  },
  pointsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
    padding: SPACING.sm,
    backgroundColor: APP_COLORS.primaryLight,
    borderRadius: 8,
  },
  pointsLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: APP_COLORS.primary,
  },
  pointsValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: APP_COLORS.primary,
  },
  warningCard: {
    backgroundColor: APP_COLORS.warningLight,
    borderColor: APP_COLORS.warning,
    borderWidth: 1,
  },
  warningText: {
    fontSize: 14,
    color: APP_COLORS.warning,
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: APP_COLORS.error,
    borderRadius: 8,
    padding: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: APP_COLORS.error,
  },
  emptyCard: {
    margin: SPACING.md,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
});
