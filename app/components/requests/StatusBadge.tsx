import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

interface StatusBadgeProps {
  status: 'pending' | 'assigned' | 'en_route' | 'collected' | 'completed' | 'cancelled';
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

export default function StatusBadge({ status, size = 'medium', style }: StatusBadgeProps) {
  const getStatusConfig = () => {
    const configs = {
      pending: {
        label: 'PENDING',
        color: '#FF9800',
        icon: '⏳',
        description: 'Awaiting assignment',
      },
      assigned: {
        label: 'ASSIGNED',
        color: '#2196F3',
        icon: '👤',
        description: 'Collector assigned',
      },
      en_route: {
        label: 'EN ROUTE',
        color: '#9C27B0',
        icon: '🚛',
        description: 'Collector on the way',
      },
      collected: {
        label: 'COLLECTED',
        color: '#00BCD4',
        icon: '✅',
        description: 'Materials collected',
      },
      completed: {
        label: 'COMPLETED',
        color: '#4CAF50',
        icon: '🎉',
        description: 'Collection completed',
      },
      cancelled: {
        label: 'CANCELLED',
        color: '#F44336',
        icon: '❌',
        description: 'Request cancelled',
      },
    };

    return configs[status] || configs.pending;
  };

  const config = getStatusConfig();

  const getSizeStyle = () => {
    switch (size) {
      case 'small':
        return styles.small;
      case 'large':
        return styles.large;
      default:
        return styles.medium;
    }
  };

  const getTextSizeStyle = () => {
    switch (size) {
      case 'small':
        return styles.textSmall;
      case 'large':
        return styles.textLarge;
      default:
        return styles.textMedium;
    }
  };

  return (
    <View
      style={[
        styles.badge,
        getSizeStyle(),
        { backgroundColor: config.color },
        style,
      ]}
    >
      {size !== 'small' && <Text style={styles.icon}>{config.icon}</Text>}
      <Text style={[styles.text, getTextSizeStyle()]}>{config.label}</Text>
    </View>
  );
}

// Extended version with description
export function StatusBadgeExtended({
  status,
  showDescription = true,
  style,
}: {
  status: StatusBadgeProps['status'];
  showDescription?: boolean;
  style?: ViewStyle;
}) {
  const getStatusConfig = () => {
    const configs = {
      pending: {
        label: 'PENDING',
        color: '#FF9800',
        icon: '⏳',
        description: 'Awaiting assignment',
      },
      assigned: {
        label: 'ASSIGNED',
        color: '#2196F3',
        icon: '👤',
        description: 'Collector assigned',
      },
      en_route: {
        label: 'EN ROUTE',
        color: '#9C27B0',
        icon: '🚛',
        description: 'Collector on the way',
      },
      collected: {
        label: 'COLLECTED',
        color: '#00BCD4',
        icon: '✅',
        description: 'Materials collected',
      },
      completed: {
        label: 'COMPLETED',
        color: '#4CAF50',
        icon: '🎉',
        description: 'Collection completed',
      },
      cancelled: {
        label: 'CANCELLED',
        color: '#F44336',
        icon: '❌',
        description: 'Request cancelled',
      },
    };

    return configs[status] || configs.pending;
  };

  const config = getStatusConfig();

  return (
    <View style={[styles.extendedContainer, style]}>
      <View style={[styles.extendedBadge, { backgroundColor: config.color }]}>
        <Text style={styles.extendedIcon}>{config.icon}</Text>
        <View style={styles.extendedTextContainer}>
          <Text style={styles.extendedLabel}>{config.label}</Text>
          {showDescription && (
            <Text style={styles.extendedDescription}>{config.description}</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  small: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  medium: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  large: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  icon: {
    marginRight: 4,
    fontSize: 14,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textSmall: {
    fontSize: 10,
  },
  textMedium: {
    fontSize: 11,
  },
  textLarge: {
    fontSize: 13,
  },
  // Extended styles
  extendedContainer: {
    marginVertical: 8,
  },
  extendedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 12,
  },
  extendedIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  extendedTextContainer: {
    flex: 1,
  },
  extendedLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  extendedDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
  },
});
