import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function RewardsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Rewards</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Your Balance</Text>
          <Text style={styles.balanceValue}>0 Points</Text>
          <Text style={styles.balanceSubtext}>Start recycling to earn points</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Redeem Options</Text>
          
          <View style={styles.rewardCard}>
            <Text style={styles.rewardIcon}>💰</Text>
            <View style={styles.rewardContent}>
              <Text style={styles.rewardTitle}>M-Pesa Cash</Text>
              <Text style={styles.rewardDescription}>Convert points to cash</Text>
            </View>
            <View style={styles.rewardPoints}>
              <Text style={styles.rewardPointsText}>100 pts</Text>
            </View>
          </View>

          <View style={styles.rewardCard}>
            <Text style={styles.rewardIcon}>🎟️</Text>
            <View style={styles.rewardContent}>
              <Text style={styles.rewardTitle}>Vouchers</Text>
              <Text style={styles.rewardDescription}>Shop vouchers</Text>
            </View>
            <View style={styles.rewardPoints}>
              <Text style={styles.rewardPointsText}>200 pts</Text>
            </View>
          </View>

          <View style={styles.rewardCard}>
            <Text style={styles.rewardIcon}>❤️</Text>
            <View style={styles.rewardContent}>
              <Text style={styles.rewardTitle}>Donate</Text>
              <Text style={styles.rewardDescription}>Donate to charity</Text>
            </View>
            <View style={styles.rewardPoints}>
              <Text style={styles.rewardPointsText}>50 pts</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Leaderboard</Text>
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🏆</Text>
            <Text style={styles.emptyText}>Start recycling to appear on the leaderboard</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  content: {
    flex: 1,
  },
  balanceCard: {
    backgroundColor: '#4CAF50',
    margin: 16,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 8,
  },
  balanceValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  balanceSubtext: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  rewardCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  rewardIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  rewardContent: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  rewardDescription: {
    fontSize: 14,
    color: '#666666',
  },
  rewardPoints: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  rewardPointsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
  },
});
