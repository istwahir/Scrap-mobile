import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const dropoffPoints = [
    {
      id: '1',
      name: 'Kiambu Town Recycling Center',
      address: '123 Central Ave, Kiambu',
      distance: '1.2 km',
      materials: ['Plastic', 'Paper', 'Metal', 'Glass'],
      hours: 'Mon-Sat: 8AM - 6PM',
      phone: '+254 712 345 678',
      status: 'Open',
      rating: 4.5,
    },
    {
      id: '2',
      name: 'Ruiru Waste Collection Point',
      address: '456 Market Rd, Ruiru',
      distance: '3.5 km',
      materials: ['Electronics', 'Metal', 'Batteries'],
      hours: 'Mon-Fri: 9AM - 5PM',
      phone: '+254 723 456 789',
      status: 'Open',
      rating: 4.2,
    },
    {
      id: '3',
      name: 'Thika Green Hub',
      address: '789 Industrial Area, Thika',
      distance: '8.7 km',
      materials: ['Plastic', 'Paper', 'Organic', 'Textiles'],
      hours: 'Daily: 7AM - 7PM',
      phone: '+254 734 567 890',
      status: 'Closed',
      rating: 4.8,
    },
  ];

  const tips = [
    {
      id: '1',
      title: 'Clean Before Recycling',
      description: 'Rinse containers to remove food residue and contaminants',
      icon: '🧼',
      color: '#E3F2FD',
    },
    {
      id: '2',
      title: 'Separate Materials',
      description: 'Sort waste by material type for efficient processing',
      icon: '🗂️',
      color: '#F3E5F5',
    },
    {
      id: '3',
      title: 'Remove Labels & Caps',
      description: 'Detach labels and caps from bottles before recycling',
      icon: '🏷️',
      color: '#FFF3E0',
    },
    {
      id: '4',
      title: 'Flatten Cardboard',
      description: 'Break down boxes to save space and transport efficiently',
      icon: '📦',
      color: '#E8F5E9',
    },
    {
      id: '5',
      title: 'No Food Waste in Plastic',
      description: 'Keep organic waste separate from recyclable plastics',
      icon: '🍎',
      color: '#FFEBEE',
    },
    {
      id: '6',
      title: 'Check Local Guidelines',
      description: 'Different areas accept different materials',
      icon: '📋',
      color: '#E0F2F1',
    },
  ];

  const handleGetDirections = (address: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    Linking.openURL(url);
  };

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const filteredDropoffs = dropoffPoints.filter(point =>
    point.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    point.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    point.materials.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>Discover drop-off points & recycling tips</Text>
        </View>

        {/* Recycling Tips */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recycling Tips & Best Practices</Text>
            <TouchableOpacity 
              style={styles.viewAllButton}
              onPress={() => router.push('/(screens)/recycling-tips')}
            >
              <Text style={styles.viewAllText}>View All</Text>
              <Text style={styles.viewAllArrow}>→</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.tipsGrid}>
            {tips.slice(0, 4).map((tip) => (
              <TouchableOpacity 
                key={tip.id} 
                style={[styles.tipCard, { backgroundColor: tip.color }]}
                onPress={() => router.push('/(screens)/recycling-tips')}
                activeOpacity={0.7}
              >
                <Text style={styles.tipIcon}>{tip.icon}</Text>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.tipDescription}>{tip.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {/* View More Button */}
          <TouchableOpacity 
            style={styles.viewMoreButton}
            onPress={() => router.push('/(screens)/recycling-tips')}
          >
            <Text style={styles.viewMoreText}>📚 View All Recycling Tips</Text>
          </TouchableOpacity>
        </View>

        {/* Impact Info */}
        <View style={styles.impactCard}>
          <Text style={styles.impactTitle}>Environmental Impact</Text>
          <Text style={styles.impactText}>
            Kiambu County recycling efforts have saved:
          </Text>
          <View style={styles.impactStats}>
            <View style={styles.impactStat}>
              <Text style={styles.impactValue}>2,450</Text>
              <Text style={styles.impactLabel}>Tons Recycled</Text>
            </View>
            <View style={styles.impactStat}>
              <Text style={styles.impactValue}>5,800</Text>
              <Text style={styles.impactLabel}>Trees Saved</Text>
            </View>
            <View style={styles.impactStat}>
              <Text style={styles.impactValue}>12,000</Text>
              <Text style={styles.impactLabel}>CO₂ Reduced (kg)</Text>
            </View>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search locations, materials..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Text style={styles.clearIcon}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{filteredDropoffs.length}</Text>
            <Text style={styles.statLabel}>Locations</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>24/7</Text>
            <Text style={styles.statLabel}>Support</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>5+</Text>
            <Text style={styles.statLabel}>Materials</Text>
          </View>
        </View>

        {/* Drop-off Points */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Drop-off Points</Text>
            <Text style={styles.sectionCount}>{filteredDropoffs.length} nearby</Text>
          </View>
          {filteredDropoffs.map((point) => (
            <View key={point.id} style={styles.dropoffCard}>
              <View style={styles.dropoffHeader}>
                <View style={styles.dropoffIconContainer}>
                  <Text style={styles.dropoffIcon}>📍</Text>
                </View>
                <View style={styles.dropoffInfo}>
                  <View style={styles.nameRow}>
                    <Text style={styles.dropoffName}>{point.name}</Text>
                    <View style={[styles.statusBadge, point.status === 'Open' ? styles.statusOpen : styles.statusClosed]}>
                      <Text style={styles.statusText}>{point.status}</Text>
                    </View>
                  </View>
                  <View style={styles.ratingRow}>
                    <Text style={styles.ratingStar}>⭐</Text>
                    <Text style={styles.ratingText}>{point.rating}</Text>
                    <Text style={styles.dropoffDistance}> • {point.distance} away</Text>
                  </View>
                </View>
              </View>

              <View style={styles.dropoffBody}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>📍</Text>
                  <Text style={styles.infoText}>{point.address}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>🕐</Text>
                  <Text style={styles.infoText}>{point.hours}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>📞</Text>
                  <TouchableOpacity onPress={() => handleCall(point.phone)}>
                    <Text style={[styles.infoText, styles.phoneText]}>{point.phone}</Text>
                  </TouchableOpacity>
                </View>
                
                <View style={styles.materialsContainer}>
                  <Text style={styles.materialsLabel}>Accepts:</Text>
                  <View style={styles.materialsWrap}>
                    {point.materials.map((material, index) => (
                      <View key={index} style={styles.materialTag}>
                        <Text style={styles.materialTagText}>{material}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.callButton}
                  onPress={() => handleCall(point.phone)}
                >
                  <Text style={styles.callButtonText}>📞 Call</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.directionsButton}
                  onPress={() => handleGetDirections(point.address)}
                >
                  <Text style={styles.directionsButtonText}>🗺️ Directions</Text>
                </TouchableOpacity>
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
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
  },
  searchSection: {
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 12,
    paddingBottom: 12,
    marginBottom: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  clearIcon: {
    fontSize: 18,
    color: '#999',
    paddingHorizontal: 8,
  },
  quickStats: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 4,
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 8,
  },
  section: {
    padding: 20,
    paddingTop: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    flex: 1,
  },
  sectionCount: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#E8F5E9',
    borderRadius: 20,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4CAF50',
    marginRight: 4,
  },
  viewAllArrow: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  dropoffCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  dropoffHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  dropoffIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  dropoffIcon: {
    fontSize: 26,
  },
  dropoffInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  dropoffName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a1a',
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusOpen: {
    backgroundColor: '#E8F5E9',
  },
  statusClosed: {
    backgroundColor: '#FFEBEE',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingStar: {
    fontSize: 14,
    marginRight: 2,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  dropoffDistance: {
    fontSize: 14,
    color: '#666',
  },
  dropoffBody: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoIcon: {
    fontSize: 16,
    marginRight: 10,
    width: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  phoneText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  materialsContainer: {
    marginTop: 8,
  },
  materialsLabel: {
    fontSize: 13,
    color: '#999',
    fontWeight: '600',
    marginBottom: 8,
  },
  materialsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  materialTag: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  materialTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2E7D32',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  callButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  callButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },
  directionsButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  directionsButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  tipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  tipCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tipIcon: {
    fontSize: 36,
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  tipDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  viewMoreButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  viewMoreText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
  impactCard: {
    margin: 20,
    marginTop: 0,
    marginBottom: 30,
    padding: 24,
    backgroundColor: '#2E7D32',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  impactTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  impactText: {
    fontSize: 14,
    color: '#C8E6C9',
    marginBottom: 20,
    lineHeight: 20,
  },
  impactStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  impactStat: {
    alignItems: 'center',
    flex: 1,
  },
  impactValue: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
  },
  impactLabel: {
    fontSize: 11,
    color: '#C8E6C9',
    textAlign: 'center',
    lineHeight: 14,
  },
});
