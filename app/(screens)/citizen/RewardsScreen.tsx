import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface Reward {
  id: string;
  points: number;
  activity: string;
  date: string;
  redeemed: boolean;
}

export default function RewardsScreen() {
  const totalPoints = 350;
  const redeemedPoints = 100;
  const availablePoints = totalPoints - redeemedPoints;

  const rewards: Reward[] = [
    { id: '1', points: 50, activity: 'Plastic collection', date: 'Nov 1, 2025', redeemed: false },
    { id: '2', points: 100, activity: 'Metal collection', date: 'Oct 28, 2025', redeemed: false },
    { id: '3', points: 75, activity: 'Paper collection', date: 'Oct 25, 2025', redeemed: false },
    { id: '4', points: 125, activity: 'Electronics collection', date: 'Oct 20, 2025', redeemed: false },
    { id: '5', points: 100, activity: 'Bonus points', date: 'Oct 15, 2025', redeemed: true },
  ];

  const redeemOptions = [
    { id: '1', title: 'M-Pesa Transfer', points: 100, amount: 'KES 500', icon: '💰' },
    { id: '2', title: 'Discount Voucher', points: 150, amount: '20% Off', icon: '🎟️' },
    { id: '3', title: 'Charity Donation', points: 200, amount: 'KES 1000', icon: '❤️' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Rewards</Text>
          <Text style={styles.subtitle}>Earn points for every collection</Text>
        </View>

        {/* Points Card */}
        <View style={styles.pointsCard}>
          <View style={styles.pointsHeader}>
            <Text style={styles.pointsTitle}>Available Points</Text>
            <Text style={styles.totalPointsLabel}>Total: {totalPoints}</Text>
          </View>
          <Text style={styles.pointsValue}>{availablePoints}</Text>
          <View style={styles.pointsStats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{totalPoints}</Text>
              <Text style={styles.statLabel}>Earned</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{redeemedPoints}</Text>
              <Text style={styles.statLabel}>Redeemed</Text>
            </View>
          </View>
        </View>

        {/* Redeem Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Redeem Points</Text>
          {redeemOptions.map((option) => (
            <TouchableOpacity key={option.id} style={styles.redeemCard}>
              <Text style={styles.redeemIcon}>{option.icon}</Text>
              <View style={styles.redeemInfo}>
                <Text style={styles.redeemTitle}>{option.title}</Text>
                <Text style={styles.redeemAmount}>{option.amount}</Text>
              </View>
              <View style={styles.redeemPoints}>
                <Text style={styles.redeemPointsValue}>{option.points}</Text>
                <Text style={styles.redeemPointsLabel}>pts</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {rewards.map((reward) => (
            <View key={reward.id} style={styles.activityCard}>
              <View style={styles.activityLeft}>
                <View style={[
                  styles.activityIndicator,
                  { backgroundColor: reward.redeemed ? '#ccc' : '#4CAF50' }
                ]} />
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>{reward.activity}</Text>
                  <Text style={styles.activityDate}>{reward.date}</Text>
                </View>
              </View>
              <View style={styles.activityRight}>
                <Text style={[
                  styles.activityPoints,
                  reward.redeemed && styles.activityPointsRedeemed
                ]}>
                  {reward.redeemed ? '-' : '+'}{reward.points}
                </Text>
                {reward.redeemed && (
                  <Text style={styles.redeemedBadge}>Redeemed</Text>
                )}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 10,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  pointsCard: {
    margin: 20,
    padding: 24,
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  pointsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  pointsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  totalPointsLabel: {
    fontSize: 12,
    color: '#C8E6C9',
  },
  pointsValue: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  pointsStats: {
    flexDirection: 'row',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#66BB6A',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#C8E6C9',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#66BB6A',
  },
  section: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  redeemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  redeemIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  redeemInfo: {
    flex: 1,
  },
  redeemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  redeemAmount: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  redeemPoints: {
    alignItems: 'center',
    paddingLeft: 16,
  },
  redeemPointsValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  redeemPointsLabel: {
    fontSize: 12,
    color: '#999',
  },
  activityCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  activityIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  activityDate: {
    fontSize: 12,
    color: '#999',
  },
  activityRight: {
    alignItems: 'flex-end',
  },
  activityPoints: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  activityPointsRedeemed: {
    color: '#999',
  },
  redeemedBadge: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
  },
});
