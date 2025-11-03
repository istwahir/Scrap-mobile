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
import { Button, Card, Loading } from '../../components/common';
import { useAuth } from '../../hooks/useAuth';
import { Transaction } from '../../types/models';
import { APP_COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/helpers';

interface EarningsData {
  total: number;
  pending: number;
  paid: number;
  transactions: Transaction[];
}

export default function EarningsScreen() {
  const { user } = useAuth();
  const [earnings, setEarnings] = useState<EarningsData>({
    total: 0,
    pending: 0,
    paid: 0,
    transactions: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'all'>('month');

  // Fetch earnings data
  const fetchEarnings = async () => {
    try {
      setIsLoading(true);
      
      const response = await collectorsApi.getEarnings();
      if (response.success && response.data) {
        setEarnings({
          total: response.data.total_earnings || 0,
          pending: response.data.pending_earnings || 0,
          paid: response.data.paid_earnings || 0,
          transactions: response.data.transactions || [],
        });
      }
    } catch (error) {
      console.error('Error fetching earnings:', error);
      Alert.alert('Error', 'Failed to load earnings data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEarnings();
  }, [selectedPeriod]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchEarnings();
    setRefreshing(false);
  };

  const handleWithdraw = () => {
    Alert.alert(
      'Withdraw to M-Pesa',
      `Withdraw ${formatCurrency(earnings.pending)} to your M-Pesa number?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Withdraw',
          onPress: () => {
            // Navigate to withdrawal screen or show M-Pesa input
            Alert.alert(
              'Coming Soon',
              'M-Pesa withdrawal will be available soon. Your earnings are safe!'
            );
          },
        },
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
      case 'paid':
        return APP_COLORS.success;
      case 'pending':
        return APP_COLORS.warning;
      case 'failed':
        return APP_COLORS.error;
      default:
        return APP_COLORS.textSecondary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
      case 'paid':
        return '✅';
      case 'pending':
        return '⏳';
      case 'failed':
        return '❌';
      default:
        return '📝';
    }
  };

  if (isLoading) {
    return <Loading visible={true} />;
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
      {/* Earnings Summary */}
      <Card variant="elevated" style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Total Earnings</Text>
        <Text style={styles.summaryAmount}>{formatCurrency(earnings.total)}</Text>

        <View style={styles.summaryGrid}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryItemLabel}>Pending</Text>
            <Text style={[styles.summaryItemValue, { color: APP_COLORS.warning }]}>
              {formatCurrency(earnings.pending)}
            </Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryItemLabel}>Paid Out</Text>
            <Text style={[styles.summaryItemValue, { color: APP_COLORS.success }]}>
              {formatCurrency(earnings.paid)}
            </Text>
          </View>
        </View>

        {earnings.pending > 0 && (
          <Button
            title="Withdraw to M-Pesa"
            variant="primary"
            onPress={handleWithdraw}
            style={styles.withdrawButton}
          />
        )}
      </Card>

      {/* Period Filter */}
      <View style={styles.periodFilter}>
        <TouchableOpacity
          style={[
            styles.periodButton,
            selectedPeriod === 'week' && styles.periodButtonActive,
          ]}
          onPress={() => setSelectedPeriod('week')}
        >
          <Text
            style={[
              styles.periodButtonText,
              selectedPeriod === 'week' && styles.periodButtonTextActive,
            ]}
          >
            This Week
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.periodButton,
            selectedPeriod === 'month' && styles.periodButtonActive,
          ]}
          onPress={() => setSelectedPeriod('month')}
        >
          <Text
            style={[
              styles.periodButtonText,
              selectedPeriod === 'month' && styles.periodButtonTextActive,
            ]}
          >
            This Month
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.periodButton,
            selectedPeriod === 'all' && styles.periodButtonActive,
          ]}
          onPress={() => setSelectedPeriod('all')}
        >
          <Text
            style={[
              styles.periodButtonText,
              selectedPeriod === 'all' && styles.periodButtonTextActive,
            ]}
          >
            All Time
          </Text>
        </TouchableOpacity>
      </View>

      {/* Transaction History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Transaction History</Text>

        {earnings.transactions.length === 0 ? (
          <Card variant="outlined" style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>💰</Text>
            <Text style={styles.emptyTitle}>No Transactions Yet</Text>
            <Text style={styles.emptyText}>
              Complete collections to start earning
            </Text>
          </Card>
        ) : (
          earnings.transactions.map((transaction) => (
            <Card
              key={transaction.id}
              variant="outlined"
              style={styles.transactionCard}
            >
              <View style={styles.transactionHeader}>
                <View style={styles.transactionInfo}>
                  <View style={styles.transactionTitleRow}>
                    <Text style={styles.transactionIcon}>
                      {getStatusIcon(transaction.status)}
                    </Text>
                    <Text style={styles.transactionType}>
                      {transaction.type === 'payment' ? 'Collection Payment' : 'Withdrawal'}
                    </Text>
                  </View>
                  <Text style={styles.transactionDate}>
                    {formatDate(transaction.createdAt, 'long')}
                  </Text>
                  {transaction.reference && (
                    <Text style={styles.transactionRef}>
                      Ref: {transaction.reference}
                    </Text>
                  )}
                </View>
                <View style={styles.transactionAmount}>
                  <Text
                    style={[
                      styles.transactionAmountText,
                      { color: transaction.type === 'payment' ? APP_COLORS.success : APP_COLORS.text },
                    ]}
                  >
                    {transaction.type === 'payment' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </Text>
                  <View
                    style={[
                      styles.transactionStatus,
                      { backgroundColor: getStatusColor(transaction.status) + '20' },
                    ]}
                  >
                    <Text
                      style={[
                        styles.transactionStatusText,
                        { color: getStatusColor(transaction.status) },
                      ]}
                    >
                      {transaction.status}
                    </Text>
                  </View>
                </View>
              </View>
            </Card>
          ))
        )}
      </View>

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
  summaryCard: {
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  summaryLabel: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  summaryAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: APP_COLORS.primary,
    marginBottom: SPACING.lg,
  },
  summaryGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  summaryItem: {
    flex: 1,
  },
  summaryItemLabel: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  summaryItemValue: {
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '600',
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: APP_COLORS.border,
    marginHorizontal: SPACING.md,
  },
  withdrawButton: {
    marginTop: SPACING.sm,
  },
  periodFilter: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  periodButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    backgroundColor: APP_COLORS.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: APP_COLORS.primaryLight,
    borderColor: APP_COLORS.primary,
  },
  periodButtonText: {
    fontSize: TYPOGRAPHY.body2,
    color: APP_COLORS.text,
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: APP_COLORS.primary,
    fontWeight: '600',
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: SPACING.md,
  },
  transactionCard: {
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  transactionInfo: {
    flex: 1,
    marginRight: SPACING.md,
  },
  transactionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  transactionIcon: {
    fontSize: 16,
    marginRight: SPACING.xs,
  },
  transactionType: {
    fontSize: TYPOGRAPHY.body1,
    fontWeight: '600',
    color: APP_COLORS.text,
  },
  transactionDate: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  transactionRef: {
    fontSize: TYPOGRAPHY.caption,
    color: APP_COLORS.textSecondary,
    fontFamily: 'monospace',
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  transactionAmountText: {
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  transactionStatus: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: 12,
  },
  transactionStatusText: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '600',
    textTransform: 'capitalize',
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
  bottomSpacing: {
    height: SPACING.xl,
  },
});
