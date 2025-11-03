import React, { useEffect, useState } from 'react';
import {
    Alert,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import * as collectorsApi from '../../api/collectors.api';
import { Button, Card, Loading } from '../../components/common';
import { CollectorMap } from '../../components/maps';
import { StatusBadge } from '../../components/requests';
import { useLocation } from '../../hooks/useLocation';
import { CollectionRequest } from '../../types/models';
import { APP_COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { formatDateTime, formatDistance } from '../../utils/helpers';

interface ActiveJobScreenProps {
  route?: {
    params?: {
      requestId: string;
    };
  };
}

export default function ActiveJobScreen({ route }: ActiveJobScreenProps) {
  const requestId = route?.params?.requestId;
  const { currentLocation, startWatchingLocation, stopWatchingLocation } = useLocation();
  const [request, setRequest] = useState<CollectionRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [jobStatus, setJobStatus] = useState<'assigned' | 'en_route' | 'arrived' | 'collecting'>('assigned');

  // Fetch job details
  const fetchJobDetails = async () => {
    if (!requestId) return;

    try {
      setIsLoading(true);
      // In real app, fetch request details
      // const response = await requestsApi.getRequestById(requestId);
      // setRequest(response.data);
    } catch (error) {
      console.error('Error fetching job details:', error);
      Alert.alert('Error', 'Failed to load job details');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchJobDetails();
    
    // Start tracking location for real-time updates
    startWatchingLocation({
      distanceInterval: 50, // Update every 50 meters
      timeInterval: 10000, // Or every 10 seconds
    });

    return () => {
      stopWatchingLocation();
    };
  }, [requestId]);

  const handleStartCollection = async () => {
    Alert.alert(
      'Start Collection',
      'Are you on your way to the collection point?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Start',
          onPress: async () => {
            try {
              if (requestId) {
                await collectorsApi.startCollection(requestId);
                setJobStatus('en_route');
                Alert.alert('Success', 'Collection started! Drive safely.');
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to start collection');
            }
          },
        },
      ]
    );
  };

  const handleArrived = async () => {
    try {
      if (requestId) {
        await collectorsApi.notifyArrival(requestId);
        setJobStatus('arrived');
        Alert.alert('Success', 'Customer notified of your arrival');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to notify arrival');
    }
  };

  const handleCompleteCollection = () => {
    // Navigate to completion form screen
    Alert.alert(
      'Complete Collection',
      'Have you collected all the materials?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Complete',
          onPress: async () => {
            try {
              if (requestId) {
                await collectorsApi.completeCollection(requestId, {
                  actualWeight: request?.totalWeight,
                  notes: 'Collection completed successfully',
                });
                Alert.alert('Success', 'Collection completed! Points awarded.', [
                  {
                    text: 'OK',
                    onPress: () => {
                      // Navigate back to dashboard
                    },
                  },
                ]);
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to complete collection');
            }
          },
        },
      ]
    );
  };

  const handleCallCustomer = () => {
    if (request?.user?.phone) {
      Linking.openURL(`tel:${request.user.phone}`);
    }
  };

  const handleOpenMaps = () => {
    if (request?.location) {
      const { lat, lng } = request.location;
      const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
      Linking.openURL(url);
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  if (!request) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Job Not Found</Text>
        <Text style={styles.errorText}>This job may have been cancelled or completed.</Text>
        <Button title="Go Back" onPress={() => {}} />
      </View>
    );
  }

  const estimatedArrival = currentLocation && request.location ? {
    distance: calculateDistance(currentLocation, request.location),
    duration: estimateTimeToReach(currentLocation, request.location),
  } : undefined;

  return (
    <View style={styles.container}>
      {/* Map View */}
      {currentLocation && (
        <View style={styles.mapContainer}>
          <CollectorMap
            userLocation={request.location}
            collectorLocation={currentLocation}
            collectorName="You"
            estimatedArrival={estimatedArrival}
            onNavigatePress={handleOpenMaps}
          />
        </View>
      )}

      {/* Job Details Card */}
      <ScrollView style={styles.detailsContainer} showsVerticalScrollIndicator={false}>
        <Card variant="elevated" style={styles.card}>
          {/* Status */}
          <View style={styles.statusRow}>
            <StatusBadge status={request.status} />
            <Text style={styles.jobId}>Job #{request.id.slice(0, 8)}</Text>
          </View>

          {/* Customer Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>👤 Customer</Text>
            <Text style={styles.customerName}>{request.user?.name || 'Unknown'}</Text>
            <TouchableOpacity
              style={styles.callButton}
              onPress={handleCallCustomer}
            >
              <Text style={styles.callButtonIcon}>📞</Text>
              <Text style={styles.callButtonText}>Call Customer</Text>
            </TouchableOpacity>
          </View>

          {/* Location */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📍 Collection Point</Text>
            <Text style={styles.address}>{request.location.address}</Text>
            {estimatedArrival && (
              <View style={styles.etaRow}>
                <Text style={styles.etaText}>
                  {formatDistance(estimatedArrival.distance)} • {estimatedArrival.duration} min
                </Text>
              </View>
            )}
          </View>

          {/* Materials */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>♻️ Materials to Collect</Text>
            {request.materials.map((material, index) => (
              <View key={index} style={styles.materialRow}>
                <View style={styles.materialInfo}>
                  <Text style={styles.materialType}>{material.type}</Text>
                  <Text style={styles.materialWeight}>{material.weight}kg</Text>
                </View>
                <Text style={styles.materialPoints}>
                  {material.estimatedPoints} pts
                </Text>
              </View>
            ))}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Weight</Text>
              <Text style={styles.totalValue}>{request.totalWeight}kg</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Estimated Earnings</Text>
              <Text style={[styles.totalValue, { color: APP_COLORS.primary }]}>
                {request.estimatedPoints} pts
              </Text>
            </View>
          </View>

          {/* Schedule */}
          {request.scheduledDate && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🕐 Scheduled Time</Text>
              <Text style={styles.scheduleText}>
                {formatDateTime(request.scheduledDate)}
              </Text>
            </View>
          )}

          {/* Notes */}
          {request.notes && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📝 Additional Notes</Text>
              <Text style={styles.notesText}>{request.notes}</Text>
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.actions}>
            {jobStatus === 'assigned' && (
              <>
                <Button
                  title="Start Collection"
                  variant="primary"
                  onPress={handleStartCollection}
                  style={styles.actionButton}
                />
                <Button
                  title="Open in Maps"
                  variant="outline"
                  onPress={handleOpenMaps}
                  style={styles.actionButton}
                />
              </>
            )}

            {jobStatus === 'en_route' && (
              <>
                <Button
                  title="I've Arrived"
                  variant="primary"
                  onPress={handleArrived}
                  style={styles.actionButton}
                />
                <Button
                  title="Call Customer"
                  variant="outline"
                  onPress={handleCallCustomer}
                  style={styles.actionButton}
                />
              </>
            )}

            {(jobStatus === 'arrived' || jobStatus === 'collecting') && (
              <Button
                title="Complete Collection"
                variant="success"
                onPress={handleCompleteCollection}
                fullWidth
              />
            )}
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}

// Helper functions
const calculateDistance = (from: { lat: number; lng: number }, to: { lat: number; lng: number }): number => {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = from.lat * Math.PI / 180;
  const φ2 = to.lat * Math.PI / 180;
  const Δφ = (to.lat - from.lat) * Math.PI / 180;
  const Δλ = (to.lng - from.lng) * Math.PI / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) *
    Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // in meters
};

const estimateTimeToReach = (from: { lat: number; lng: number }, to: { lat: number; lng: number }): number => {
  const distance = calculateDistance(from, to);
  const averageSpeed = 30 * 1000 / 60; // 30 km/h in meters per minute
  return Math.round(distance / averageSpeed);
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APP_COLORS.surface,
  },
  mapContainer: {
    height: '40%',
  },
  detailsContainer: {
    flex: 1,
  },
  card: {
    margin: SPACING.md,
    padding: SPACING.md,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  jobId: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    fontFamily: 'monospace',
  },
  section: {
    marginBottom: SPACING.lg,
    paddingBottom: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: APP_COLORS.border,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.body1,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: SPACING.sm,
  },
  customerName: {
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: SPACING.md,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: APP_COLORS.secondaryLight,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  callButtonIcon: {
    fontSize: 16,
    marginRight: SPACING.xs,
  },
  callButtonText: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.secondary,
    fontWeight: '600',
  },
  address: {
    fontSize: TYPOGRAPHY.body1,
    color: APP_COLORS.text,
    lineHeight: 22,
  },
  etaRow: {
    marginTop: SPACING.sm,
    backgroundColor: APP_COLORS.primaryLight,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  etaText: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.primary,
    fontWeight: '600',
  },
  materialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: APP_COLORS.surface,
  },
  materialInfo: {
    flex: 1,
  },
  materialType: {
    fontSize: TYPOGRAPHY.body1,
    color: APP_COLORS.text,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  materialWeight: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    marginTop: 2,
  },
  materialPoints: {
    fontSize: TYPOGRAPHY.body1,
    color: APP_COLORS.primary,
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.sm,
    marginTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: APP_COLORS.border,
  },
  totalLabel: {
    fontSize: TYPOGRAPHY.body1,
    color: APP_COLORS.text,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: TYPOGRAPHY.h5,
    color: APP_COLORS.text,
    fontWeight: '700',
  },
  scheduleText: {
    fontSize: TYPOGRAPHY.body1,
    color: APP_COLORS.text,
  },
  notesText: {
    fontSize: TYPOGRAPHY.body1,
    color: APP_COLORS.textSecondary,
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  actionButton: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
    backgroundColor: APP_COLORS.surface,
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  errorTitle: {
    fontSize: TYPOGRAPHY.h4,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: SPACING.sm,
  },
  errorText: {
    fontSize: TYPOGRAPHY.body1,
    color: APP_COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
});
