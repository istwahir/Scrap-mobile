import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type UserRole = 'citizen' | 'collector';

export default function RoleSelectionScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const handleContinue = () => {
    if (selectedRole === 'collector') {
      router.replace('/(collector)/dashboard');
    } else {
      router.replace('/(citizen)/home');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Role 🎯</Text>
        <Text style={styles.subtitle}>
          Select how you'd like to participate in the Kiambu Recycling Platform
        </Text>
      </View>

      <View style={styles.rolesContainer}>
        {/* Citizen Role */}
        <TouchableOpacity
          style={[
            styles.roleCard,
            selectedRole === 'citizen' && styles.roleCardSelected,
          ]}
          onPress={() => setSelectedRole('citizen')}
        >
          <View style={styles.roleIcon}>
            <Text style={styles.roleEmoji}>🏠</Text>
          </View>
          <Text style={styles.roleTitle}>Citizen</Text>
          <Text style={styles.roleDescription}>
            Request waste collection, earn rewards for recycling, and track your
            environmental impact
          </Text>
          <View style={styles.featuresList}>
            <Text style={styles.feature}>✓ Schedule pickups</Text>
            <Text style={styles.feature}>✓ Earn points & rewards</Text>
            <Text style={styles.feature}>✓ Track collections</Text>
            <Text style={styles.feature}>✓ Find drop-off points</Text>
          </View>
          {selectedRole === 'citizen' && (
            <View style={styles.selectedBadge}>
              <Text style={styles.selectedBadgeText}>✓ Selected</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Collector Role */}
        <TouchableOpacity
          style={[
            styles.roleCard,
            selectedRole === 'collector' && styles.roleCardSelected,
          ]}
          onPress={() => setSelectedRole('collector')}
        >
          <View style={styles.roleIcon}>
            <Text style={styles.roleEmoji}>🚛</Text>
          </View>
          <Text style={styles.roleTitle}>Collector</Text>
          <Text style={styles.roleDescription}>
            Accept collection requests, earn money for your services, and help keep
            Kiambu clean
          </Text>
          <View style={styles.featuresList}>
            <Text style={styles.feature}>✓ Accept job requests</Text>
            <Text style={styles.feature}>✓ Earn per collection</Text>
            <Text style={styles.feature}>✓ Real-time navigation</Text>
            <Text style={styles.feature}>✓ Track earnings</Text>
          </View>
          {selectedRole === 'collector' && (
            <View style={styles.selectedBadge}>
              <Text style={styles.selectedBadgeText}>✓ Selected</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[
          styles.continueButton,
          !selectedRole && styles.continueButtonDisabled,
        ]}
        onPress={handleContinue}
        disabled={!selectedRole}
      >
        <Text style={styles.continueButtonText}>
          {selectedRole ? 'Continue as ' + selectedRole : 'Select a role to continue'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  rolesContainer: {
    gap: 16,
    marginBottom: 32,
  },
  roleCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    padding: 24,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  roleCardSelected: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  roleIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  roleEmoji: {
    fontSize: 32,
  },
  roleTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  roleDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginBottom: 16,
  },
  featuresList: {
    gap: 8,
  },
  feature: {
    fontSize: 14,
    color: '#1A1A1A',
    lineHeight: 20,
  },
  selectedBadge: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  selectedBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  continueButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
