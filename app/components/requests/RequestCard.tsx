import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CollectionRequest } from '../../api/requests.api';
import Card from '../common/Card';

interface RequestCardProps {
  request: CollectionRequest;
  onPress?: () => void;
  showActions?: boolean;
  onTrack?: () => void;
  onCancel?: () => void;
}

export default function RequestCard({
  request,
  onPress,
  showActions = false,
  onTrack,
  onCancel,
}: RequestCardProps) {
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: '#FF9800',
      assigned: '#2196F3',
      en_route: '#9C27B0',
      collected: '#00BCD4',
      completed: '#4CAF50',
      cancelled: '#F44336',
    };
    return colors[status] || '#999';
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'PENDING',
      assigned: 'ASSIGNED',
      en_route: 'EN ROUTE',
      collected: 'COLLECTED',
      completed: 'COMPLETED',
      cancelled: 'CANCELLED',
    };
    return labels[status] || status.toUpperCase();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffHours < 48) return 'Yesterday';
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
  };

  return (
    <Card onPress={onPress} style={styles.card}>
      {/* Header with materials and status */}
      <View style={styles.header}>
        <View style={styles.materialsContainer}>
          {request.materials.slice(0, 3).map((material, index) => (
            <View key={index} style={styles.materialBadge}>
              <Text style={styles.materialText}>{material.type}</Text>
            </View>
          ))}
          {request.materials.length > 3 && (
            <Text style={styles.moreText}>+{request.materials.length - 3}</Text>
          )}
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(request.status) }]}>
          <Text style={styles.statusText}>{getStatusLabel(request.status)}</Text>
        </View>
      </View>

      {/* Location */}
      <View style={styles.row}>
        <Text style={styles.icon}>📍</Text>
        <Text style={styles.text} numberOfLines={2}>
          {request.pickup_location.address}
        </Text>
      </View>

      {/* Date */}
      <View style={styles.row}>
        <Text style={styles.icon}>📅</Text>
        <Text style={styles.text}>{formatDate(request.created_at)}</Text>
      </View>

      {/* Weight */}
      {request.actual_weight && (
        <View style={styles.row}>
          <Text style={styles.icon}>⚖️</Text>
          <Text style={styles.text}>{request.actual_weight}kg</Text>
        </View>
      )}

      {/* Points */}
      {request.points_earned && (
        <View style={styles.row}>
          <Text style={styles.icon}>⭐</Text>
          <Text style={[styles.text, styles.pointsText]}>
            {request.points_earned} points earned
          </Text>
        </View>
      )}

      {/* Collector name */}
      {request.collector_name && (
        <View style={styles.row}>
          <Text style={styles.icon}>👤</Text>
          <Text style={styles.text}>Collector: {request.collector_name}</Text>
        </View>
      )}

      {/* Actions */}
      {showActions && (
        <View style={styles.actions}>
          {request.status === 'en_route' && onTrack && (
            <TouchableOpacity style={styles.trackButton} onPress={onTrack}>
              <Text style={styles.trackButtonText}>Track Collector</Text>
            </TouchableOpacity>
          )}
          {(request.status === 'pending' || request.status === 'assigned') && onCancel && (
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  materialsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
    marginRight: 8,
  },
  materialBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  materialText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  moreText: {
    fontSize: 12,
    color: '#666',
    alignSelf: 'center',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 16,
    marginRight: 8,
    width: 20,
  },
  text: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  pointsText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  trackButton: {
    flex: 1,
    backgroundColor: '#9C27B0',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  trackButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#F44336',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
