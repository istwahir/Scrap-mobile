import React, { useEffect, useState } from 'react';
import {
    Alert,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import * as collectorsApi from '../../api/collectors.api';
import  Button  from '../../components/common/Button';
import  Card  from '../../components/common/Card';
import  Loading  from '../../components/common/Loading';
import { useAuth } from '../../hooks/useAuth';
import { useRequests } from '../../hooks/useRequests';
import { CollectorStats } from '../../types/models';
import { APP_COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { formatCurrency } from '../../utils/helpers';

export default function DashboardScreen() {
  const { user } = useAuth();
  const { requests, loadRequests, isLoading: requestsLoading } = useRequests();
  const [stats, setStats] = useState<CollectorStats | null>(null);
  const [earnings, setEarnings] = useState({ total: 0, pending: 0, paid: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);

      // Fetch stats
      const statsResponse = await collectorsApi.getCollectorStats();
      if (statsResponse.success && statsResponse.data) {
        setStats(statsResponse.data);
      }

      // Fetch earnings
      const earningsResponse = await collectorsApi.getEarnings();
      if (earningsResponse.success && earningsResponse.data) {
        setEarnings(earningsResponse.data);
      }

      // Fetch assigned requests
      await loadRequests(1, 'assigned');
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      Alert.alert('Error', 'Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
  };

  const activeJobs = requests.filter(
    r => r.status === 'assigned' || r.status === 'en_route'
  );

  if (isLoading && !refreshing) {
    return <Loading type="fullscreen" message="Loading dashboard..." />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={APP_COLORS.primary}
        />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello,</Text>
          <Text style={styles.name}>{user?.name || 'Collector'}</Text>
        </View>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingIcon}>⭐</Text>
          <Text style={styles.ratingText}>
            {stats?.rating?.toFixed(1) || '5.0'}
          </Text>
        </View>
      </View>

      {/* Earnings Summary Card */}
      <Card variant="elevated" style={styles.earningsCard}>
        <Text style={styles.cardTitle}>Today's Earnings</Text>
        <Text style={styles.earningsAmount}>
          {formatCurrency(earnings.pending)}
        </Text>
        <View style={styles.earningsDetails}>
          <View style={styles.earningsDetailItem}>
            <Text style={styles.earningsDetailLabel}>Total</Text>
            <Text style={styles.earningsDetailValue}>
              {formatCurrency(earnings.total)}
            </Text>
          </View>
          <View style={styles.earningsDivider} />
          <View style={styles.earningsDetailItem}>
            <Text style={styles.earningsDetailLabel}>Paid</Text>
            <Text style={styles.earningsDetailValue}>
              {formatCurrency(earnings.paid)}
            </Text>
          </View>
        </View>
      </Card>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <Card variant="outlined" style={styles.statCard}>
          <Text style={styles.statIcon}>📦</Text>
          <Text style={styles.statValue}>{activeJobs.length}</Text>
          <Text style={styles.statLabel}>Active Jobs</Text>
        </Card>

        <Card variant="outlined" style={styles.statCard}>
          <Text style={styles.statIcon}>✅</Text>
          <Text style={styles.statValue}>{stats?.completedToday || 0}</Text>
          <Text style={styles.statLabel}>Completed Today</Text>
        </Card>

        <Card variant="outlined" style={styles.statCard}>
          <Text style={styles.statIcon}>🎯</Text>
          <Text style={styles.statValue}>{stats?.totalCollections || 0}</Text>
          <Text style={styles.statLabel}>Total Collections</Text>
        </Card>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionButtonContent}>
              <Text style={styles.actionButtonIcon}>🗺️</Text>
              <Text style={styles.actionButtonText}>View Map</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionButtonContent}>
              <Text style={styles.actionButtonIcon}>📋</Text>
              <Text style={styles.actionButtonText}>My Jobs</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionButtonContent}>
              <Text style={styles.actionButtonIcon}>💰</Text>
              <Text style={styles.actionButtonText}>Earnings</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionButtonContent}>
              <Text style={styles.actionButtonIcon}>👤</Text>
              <Text style={styles.actionButtonText}>Profile</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Active Jobs Section */}
      {activeJobs.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Jobs</Text>
            <TouchableOpacity>
              <Text style={styles.sectionLink}>View All</Text>
            </TouchableOpacity>
          </View>

          {activeJobs.slice(0, 3).map(request => (
            <Card
              key={request.id}
              variant="elevated"
              style={styles.jobCard}
              onPress={() => {
                // Navigate to active job screen
              }}
            >
              <View style={styles.jobHeader}>
                <View style={styles.jobStatus}>
                  <View
                    style={[
                      styles.jobStatusDot,
                      {
                        backgroundColor:
                          request.status === 'en_route'
                            ? APP_COLORS.warning
                            : APP_COLORS.info,
                      },
                    ]}
                  />
                  <Text style={styles.jobStatusText}>
                    {request.status === 'en_route' ? 'En Route' : 'Assigned'}
                  </Text>
                </View>
                <Text style={styles.jobPoints}>
                  {request.estimatedPoints} pts
                </Text>
              </View>

              <Text style={styles.jobAddress} numberOfLines={1}>
                📍 {request.location.address}
              </Text>

              <View style={styles.jobMaterials}>
                {request.materials.map((material, index) => (
                  <View key={index} style={styles.materialChip}>
                    <Text style={styles.materialChipText}>
                      {material.type} ({material.weight}kg)
                    </Text>
                  </View>
                ))}
              </View>

              <Button
                variant="primary"
                size="small"
                onPress={() => {
                  // Navigate to active job
                }}
              >
                {request.status === 'en_route' ? 'Continue' : 'Start'}
              </Button>
            </Card>
          ))}
        </View>
      )}

      {/* No Active Jobs */}
      {activeJobs.length === 0 && (
        <Card variant="outlined" style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>📦</Text>
          <Text style={styles.emptyTitle}>No Active Jobs</Text>
          <Text style={styles.emptyText}>
            Check the map for nearby collection requests
          </Text>
          <Button
            variant="primary"
            onPress={() => {
              // Navigate to requests map
            }}
          >
            View Available Jobs
          </Button>
        </Card>
      )}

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  greeting: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
  },
  name: {
    fontSize: TYPOGRAPHY.h3,
    fontWeight: '700',
    color: APP_COLORS.text,
    marginTop: SPACING.xs,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: APP_COLORS.primaryLight,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 20,
  },
  ratingIcon: {
    fontSize: 20,
    marginRight: SPACING.xs,
  },
  ratingText: {
    fontSize: TYPOGRAPHY.body1,
    fontWeight: '600',
    color: APP_COLORS.primary,
  },
  earningsCard: {
    marginBottom: SPACING.lg,
    padding: SPACING.lg,
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  earningsAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: APP_COLORS.primary,
    marginBottom: SPACING.md,
  },
  earningsDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  earningsDetailItem: {
    flex: 1,
  },
  earningsDetailLabel: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  earningsDetailValue: {
    fontSize: TYPOGRAPHY.body1,
    fontWeight: '600',
    color: APP_COLORS.text,
  },
  earningsDivider: {
    width: 1,
    height: 40,
    backgroundColor: APP_COLORS.border,
    marginHorizontal: SPACING.md,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: SPACING.md,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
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
    textAlign: 'center',
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '600',
    color: APP_COLORS.text,
  },
  sectionLink: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.primary,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  actionButton: {
    width: '48%',
    aspectRatio: 1.5,
  },
  actionButtonContent: {
    flex: 1,
    backgroundColor: APP_COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.md,
  },
  actionButtonIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  actionButtonText: {
    fontSize: TYPOGRAPHY.body2,
    fontWeight: '500',
    color: APP_COLORS.text,
  },
  jobCard: {
    marginBottom: SPACING.md,
    padding: SPACING.md,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  jobStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  jobStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: SPACING.xs,
  },
  jobStatusText: {
    fontSize: TYPOGRAPHY.body2,
    fontWeight: '500',
    color: APP_COLORS.text,
  },
  jobPoints: {
    fontSize: TYPOGRAPHY.body1,
    fontWeight: '600',
    color: APP_COLORS.primary,
  },
  jobAddress: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  jobMaterials: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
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
    marginBottom: SPACING.lg,
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
});
