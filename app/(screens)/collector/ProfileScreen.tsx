import React, { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import * as collectorsApi from '../../api/collectors.api';
import { Button, Card, Input } from '../../components/common';
import { useAuth } from '../../hooks/useAuth';
import { APP_COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';

export default function ProfileScreen() {
  const { user, updateProfile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  // Form state
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [vehicleType, setVehicleType] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [specialties, setSpecialties] = useState<string[]>([]);

  // Stats
  const [stats, setStats] = useState({
    rating: 4.8,
    totalCollections: 0,
    completedToday: 0,
  });

  useEffect(() => {
    fetchCollectorProfile();
    fetchCollectorStats();
  }, []);

  const fetchCollectorProfile = async () => {
    try {
      // In real app, fetch full collector profile
      // const response = await collectorsApi.getCollectorById(user?.id);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const fetchCollectorStats = async () => {
    try {
      const response = await collectorsApi.getCollectorStats();
      if (response.success && response.data) {
        setStats({
          rating: response.data.rating || 0,
          totalCollections: response.data.total_collections || 0,
          completedToday: response.data.completed_today || 0,
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleToggleAvailability = async (value: boolean) => {
    try {
      setIsAvailable(value);
      const response = await collectorsApi.updateAvailability(value);
      
      if (response.success) {
        Alert.alert(
          'Success',
          value
            ? 'You are now available for collections'
            : 'You are now unavailable. You won\'t receive new requests.'
        );
      }
    } catch (error) {
      setIsAvailable(!value); // Revert on error
      Alert.alert('Error', 'Failed to update availability');
    }
  };

  const handleSaveProfile = async () => {
    try {
      setIsLoading(true);

      const { success, error } = await updateProfile({
        name,
        phone,
        // vehicleType,
        // vehicleNumber,
        // specialties,
      });

      if (success) {
        setIsEditing(false);
        Alert.alert('Success', 'Profile updated successfully');
      } else {
        Alert.alert('Error', error || 'Failed to update profile');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
          // Navigation will be handled by auth state change
        },
      },
    ]);
  };

  const materialTypes = [
    { id: 'plastic', name: 'Plastic', icon: '♻️' },
    { id: 'paper', name: 'Paper', icon: '📄' },
    { id: 'metal', name: 'Metal', icon: '🔩' },
    { id: 'glass', name: 'Glass', icon: '🍾' },
    { id: 'electronics', name: 'Electronics', icon: '💻' },
    { id: 'organic', name: 'Organic', icon: '🍃' },
  ];

  const toggleSpecialty = (materialId: string) => {
    setSpecialties(prev =>
      prev.includes(materialId)
        ? prev.filter(id => id !== materialId)
        : [...prev, materialId]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Profile Header */}
      <Card variant="elevated" style={styles.headerCard}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0).toUpperCase() || 'C'}
            </Text>
          </View>
          <TouchableOpacity style={styles.editAvatarButton}>
            <Text style={styles.editAvatarButtonText}>📷</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.userName}>{user?.name || 'Collector'}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <Text style={styles.ratingStars}>⭐⭐⭐⭐⭐</Text>
          <Text style={styles.ratingText}>{stats.rating.toFixed(1)} / 5.0</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.totalCollections}</Text>
            <Text style={styles.statLabel}>Collections</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.completedToday}</Text>
            <Text style={styles.statLabel}>Today</Text>
          </View>
        </View>
      </Card>

      {/* Availability Toggle */}
      <Card variant="outlined" style={styles.card}>
        <View style={styles.availabilityRow}>
          <View style={styles.availabilityInfo}>
            <Text style={styles.availabilityTitle}>
              {isAvailable ? '🟢 Available' : '🔴 Unavailable'}
            </Text>
            <Text style={styles.availabilityText}>
              {isAvailable
                ? 'You can receive new collection requests'
                : 'You won\'t receive new requests'}
            </Text>
          </View>
          <Switch
            value={isAvailable}
            onValueChange={handleToggleAvailability}
            trackColor={{ false: APP_COLORS.border, true: APP_COLORS.primaryLight }}
            thumbColor={isAvailable ? APP_COLORS.primary : APP_COLORS.disabled}
          />
        </View>
      </Card>

      {/* Profile Information */}
      <Card variant="outlined" style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Profile Information</Text>
          {!isEditing ? (
            <TouchableOpacity onPress={() => setIsEditing(true)}>
              <Text style={styles.editButton}>✏️ Edit</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => setIsEditing(false)}>
              <Text style={styles.cancelButton}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>

        {isEditing ? (
          <View style={styles.form}>
            <Input
              label="Full Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
            />
            <Input
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholder="+254 XXX XXX XXX"
              keyboardType="phone-pad"
            />
            <Input
              label="Vehicle Type"
              value={vehicleType}
              onChangeText={setVehicleType}
              placeholder="e.g., Truck, Pickup, Van"
            />
            <Input
              label="Vehicle Number"
              value={vehicleNumber}
              onChangeText={setVehicleNumber}
              placeholder="e.g., KXX 123X"
            />

            <Button
              title={isLoading ? 'Saving...' : 'Save Changes'}
              variant="primary"
              onPress={handleSaveProfile}
              disabled={isLoading}
            />
          </View>
        ) : (
          <View style={styles.infoList}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Name</Text>
              <Text style={styles.infoValue}>{name || 'Not set'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>{phone || 'Not set'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Vehicle Type</Text>
              <Text style={styles.infoValue}>{vehicleType || 'Not set'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Vehicle Number</Text>
              <Text style={styles.infoValue}>{vehicleNumber || 'Not set'}</Text>
            </View>
          </View>
        )}
      </Card>

      {/* Specialties */}
      <Card variant="outlined" style={styles.card}>
        <Text style={styles.cardTitle}>Material Specialties</Text>
        <Text style={styles.cardSubtitle}>
          Select materials you specialize in collecting
        </Text>

        <View style={styles.specialtiesGrid}>
          {materialTypes.map(material => (
            <TouchableOpacity
              key={material.id}
              style={[
                styles.specialtyChip,
                specialties.includes(material.id) && styles.specialtyChipActive,
              ]}
              onPress={() => toggleSpecialty(material.id)}
            >
              <Text style={styles.specialtyIcon}>{material.icon}</Text>
              <Text
                style={[
                  styles.specialtyText,
                  specialties.includes(material.id) && styles.specialtyTextActive,
                ]}
              >
                {material.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      {/* Account Actions */}
      <Card variant="outlined" style={styles.card}>
        <TouchableOpacity style={styles.actionRow}>
          <Text style={styles.actionIcon}>🔔</Text>
          <Text style={styles.actionText}>Notification Settings</Text>
          <Text style={styles.actionArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionRow}>
          <Text style={styles.actionIcon}>🔒</Text>
          <Text style={styles.actionText}>Change Password</Text>
          <Text style={styles.actionArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionRow}>
          <Text style={styles.actionIcon}>ℹ️</Text>
          <Text style={styles.actionText}>Help & Support</Text>
          <Text style={styles.actionArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionRow} onPress={handleLogout}>
          <Text style={[styles.actionIcon]}>🚪</Text>
          <Text style={[styles.actionText, { color: APP_COLORS.error }]}>
            Logout
          </Text>
          <Text style={styles.actionArrow}>›</Text>
        </TouchableOpacity>
      </Card>

      {/* App Version */}
      <Text style={styles.versionText}>Version 1.0.0</Text>

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APP_COLORS.surface,
  },
  content: {
    padding: SPACING.md,
  },
  headerCard: {
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: SPACING.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: APP_COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: '700',
    color: APP_COLORS.textLight,
  },
  editAvatarButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: APP_COLORS.background,
    borderWidth: 2,
    borderColor: APP_COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editAvatarButtonText: {
    fontSize: 18,
  },
  userName: {
    fontSize: TYPOGRAPHY.h4,
    fontWeight: '700',
    color: APP_COLORS.text,
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  ratingStars: {
    fontSize: 16,
    marginRight: SPACING.xs,
  },
  ratingText: {
    fontSize: TYPOGRAPHY.body1,
    fontWeight: '600',
    color: APP_COLORS.text,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: APP_COLORS.border,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: TYPOGRAPHY.h4,
    fontWeight: '700',
    color: APP_COLORS.text,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: APP_COLORS.border,
  },
  card: {
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.h6,
    fontWeight: '600',
    color: APP_COLORS.text,
  },
  cardSubtitle: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
  },
  editButton: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.primary,
    fontWeight: '600',
  },
  cancelButton: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    fontWeight: '600',
  },
  availabilityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  availabilityInfo: {
    flex: 1,
    marginRight: SPACING.md,
  },
  availabilityTitle: {
    fontSize: TYPOGRAPHY.body1,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: SPACING.xs,
  },
  availabilityText: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.textSecondary,
  },
  form: {
    gap: SPACING.md,
  },
  infoList: {
    gap: SPACING.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
  },
  infoValue: {
    fontSize: TYPOGRAPHY.body1,
    fontWeight: '500',
    color: APP_COLORS.text,
  },
  specialtiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  specialtyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    backgroundColor: APP_COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  specialtyChipActive: {
    backgroundColor: APP_COLORS.primaryLight,
    borderColor: APP_COLORS.primary,
  },
  specialtyIcon: {
    fontSize: 16,
    marginRight: SPACING.xs,
  },
  specialtyText: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.text,
  },
  specialtyTextActive: {
    color: APP_COLORS.primary,
    fontWeight: '600',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: APP_COLORS.surface,
  },
  actionIcon: {
    fontSize: 20,
    marginRight: SPACING.md,
  },
  actionText: {
    flex: 1,
    fontSize: TYPOGRAPHY.body1,
    color: APP_COLORS.text,
  },
  actionArrow: {
    fontSize: 24,
    color: APP_COLORS.textSecondary,
  },
  versionText: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
});
