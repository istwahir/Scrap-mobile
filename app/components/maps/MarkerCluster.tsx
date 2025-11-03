import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Marker } from 'react-native-maps';
import { LocationCoordinates } from '../../types/models';
import { APP_COLORS } from '../../utils/constants';

interface ClusterMarkerData {
  id: string;
  location: LocationCoordinates;
  data?: any;
}

interface MarkerClusterProps {
  // Array of markers to cluster
  markers: ClusterMarkerData[];
  
  // Current map region (for clustering calculation)
  region: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
  
  // Cluster radius in pixels
  clusterRadius?: number;
  
  // Minimum points before clustering
  minPointsToCluster?: number;
  
  // Callback when individual marker is pressed
  onMarkerPress?: (marker: ClusterMarkerData) => void;
  
  // Callback when cluster is pressed
  onClusterPress?: (cluster: ClusterMarkerData[]) => void;
  
  // Custom marker renderer
  renderMarker?: (marker: ClusterMarkerData) => React.ReactElement;
  
  // Custom cluster renderer
  renderCluster?: (cluster: ClusterMarkerData[], count: number) => React.ReactElement;
  
  // Cluster color
  clusterColor?: string;
}

interface ClusterGroup {
  location: LocationCoordinates;
  markers: ClusterMarkerData[];
}

export const MarkerCluster: React.FC<MarkerClusterProps> = ({
  markers,
  region,
  clusterRadius = 50,
  minPointsToCluster = 2,
  onMarkerPress,
  onClusterPress,
  renderMarker,
  renderCluster,
  clusterColor = APP_COLORS.secondary,
}) => {
  // Calculate pixel distance between two coordinates
  const getPixelDistance = (
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number
  ): number => {
    const latDiff = Math.abs(lat1 - lat2) / region.latitudeDelta;
    const lngDiff = Math.abs(lng1 - lng2) / region.longitudeDelta;
    
    // Approximate pixel distance (assuming screen height of 800px)
    const pixelHeight = 800;
    const pixelDistance = Math.sqrt(
      Math.pow(latDiff * pixelHeight, 2) + Math.pow(lngDiff * pixelHeight, 2)
    );
    
    return pixelDistance;
  };

  // Cluster markers based on proximity
  const clusterMarkers = (): (ClusterGroup | ClusterMarkerData)[] => {
    if (markers.length === 0) return [];

    const clusters: ClusterGroup[] = [];
    const processed = new Set<string>();

    markers.forEach(marker => {
      if (processed.has(marker.id)) return;

      // Find nearby markers
      const nearbyMarkers = markers.filter(m => {
        if (m.id === marker.id || processed.has(m.id)) return false;

        const distance = getPixelDistance(
          marker.location.lat,
          marker.location.lng,
          m.location.lat,
          m.location.lng
        );

        return distance < clusterRadius;
      });

      if (nearbyMarkers.length >= minPointsToCluster - 1) {
        // Create cluster
        const clusterMarkers = [marker, ...nearbyMarkers];
        
        // Calculate cluster center
        const centerLat =
          clusterMarkers.reduce((sum, m) => sum + m.location.lat, 0) /
          clusterMarkers.length;
        const centerLng =
          clusterMarkers.reduce((sum, m) => sum + m.location.lng, 0) /
          clusterMarkers.length;

        clusters.push({
          location: { lat: centerLat, lng: centerLng },
          markers: clusterMarkers,
        });

        // Mark as processed
        clusterMarkers.forEach(m => processed.add(m.id));
      } else if (!processed.has(marker.id)) {
        // Add as individual marker
        processed.add(marker.id);
        clusters.push(marker);
      }
    });

    return clusters;
  };

  const clusteredData = clusterMarkers();

  // Default marker renderer
  const defaultRenderMarker = (marker: ClusterMarkerData) => (
    <Marker
      key={marker.id}
      coordinate={{
        latitude: marker.location.lat,
        longitude: marker.location.lng,
      }}
      onPress={() => onMarkerPress && onMarkerPress(marker)}
    >
      <View style={styles.defaultMarker}>
        <Text style={styles.defaultMarkerIcon}>📍</Text>
      </View>
    </Marker>
  );

  // Default cluster renderer
  const defaultRenderCluster = (cluster: ClusterMarkerData[], count: number) => {
    const centerMarker = cluster[0];
    
    return (
      <Marker
        key={`cluster-${centerMarker.id}`}
        coordinate={{
          latitude: (cluster as any).location.lat,
          longitude: (cluster as any).location.lng,
        }}
        onPress={() => onClusterPress && onClusterPress(cluster)}
      >
        <View style={[styles.clusterMarker, { backgroundColor: clusterColor }]}>
          <Text style={styles.clusterCount}>{count}</Text>
        </View>
      </Marker>
    );
  };

  return (
    <>
      {clusteredData.map(item => {
        // Check if it's a cluster
        if ('markers' in item) {
          const cluster = item as ClusterGroup;
          return renderCluster
            ? renderCluster(cluster.markers, cluster.markers.length)
            : defaultRenderCluster(cluster.markers, cluster.markers.length);
        }

        // Individual marker
        const marker = item as ClusterMarkerData;
        return renderMarker ? renderMarker(marker) : defaultRenderMarker(marker);
      })}
    </>
  );
};

const styles = StyleSheet.create({
  defaultMarker: {
    width: 32,
    height: 32,
    backgroundColor: APP_COLORS.primary,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: APP_COLORS.background,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  defaultMarkerIcon: {
    fontSize: 18,
  },
  clusterMarker: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: APP_COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: APP_COLORS.background,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  clusterCount: {
    fontSize: 18,
    fontWeight: '700',
    color: APP_COLORS.textLight,
  },
});
