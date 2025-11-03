import React from 'react';
import {
    ActivityIndicator,
    Dimensions,
    Modal,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

interface LoadingProps {
  visible: boolean;
  message?: string;
  overlay?: boolean;
}

export default function Loading({
  visible,
  message = 'Loading...',
  overlay = true,
}: LoadingProps) {
  if (!visible) return null;

  if (overlay) {
    return (
      <Modal
        transparent
        animationType="fade"
        visible={visible}
        statusBarTranslucent
      >
        <View style={styles.overlay}>
          <View style={styles.container}>
            <ActivityIndicator size="large" color="#4CAF50" />
            {message && <Text style={styles.message}>{message}</Text>}
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <View style={styles.inline}>
      <ActivityIndicator size="large" color="#4CAF50" />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

// Additional loading components for different use cases
export function LoadingSpinner({ size = 'small', color = '#4CAF50' }: {
  size?: 'small' | 'large';
  color?: string;
}) {
  return <ActivityIndicator size={size} color={color} />;
}

export function LoadingFullScreen({ message = 'Loading...' }: { message?: string }) {
  return (
    <View style={styles.fullScreen}>
      <ActivityIndicator size="large" color="#4CAF50" />
      <Text style={styles.fullScreenMessage}>{message}</Text>
    </View>
  );
}

export function LoadingSkeleton({
  width: skeletonWidth = '100%',
  height = 20,
  borderRadius = 8,
  style,
}: {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
}) {
  return (
    <View
      style={[
        styles.skeleton,
        {
          width: skeletonWidth,
          height,
          borderRadius,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    minWidth: width * 0.6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  inline: {
    padding: 20,
    alignItems: 'center',
  },
  message: {
    marginTop: 16,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  fullScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  fullScreenMessage: {
    marginTop: 16,
    fontSize: 18,
    color: '#333',
    fontWeight: '500',
  },
  skeleton: {
    backgroundColor: '#e0e0e0',
    overflow: 'hidden',
  },
});
