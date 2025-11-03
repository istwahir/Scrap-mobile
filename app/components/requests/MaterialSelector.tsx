import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export interface MaterialType {
  id: string;
  name: string;
  icon: string;
  color: string;
  pointsPerKg: number;
}

interface MaterialSelectorProps {
  selectedMaterials: string[];
  onSelect: (materialId: string) => void;
  onDeselect: (materialId: string) => void;
  multiSelect?: boolean;
}

const MATERIAL_TYPES: MaterialType[] = [
  { id: 'plastic', name: 'Plastic', icon: '♻️', color: '#2196F3', pointsPerKg: 10 },
  { id: 'paper', name: 'Paper', icon: '📄', color: '#FF9800', pointsPerKg: 5 },
  { id: 'metal', name: 'Metal', icon: '🔩', color: '#9E9E9E', pointsPerKg: 15 },
  { id: 'glass', name: 'Glass', icon: '🍾', color: '#00BCD4', pointsPerKg: 8 },
  { id: 'electronics', name: 'Electronics', icon: '📱', color: '#9C27B0', pointsPerKg: 20 },
  { id: 'organic', name: 'Organic', icon: '🌱', color: '#4CAF50', pointsPerKg: 3 },
  { id: 'textile', name: 'Textile', icon: '👕', color: '#E91E63', pointsPerKg: 7 },
  { id: 'battery', name: 'Battery', icon: '🔋', color: '#FFC107', pointsPerKg: 25 },
];

export default function MaterialSelector({
  selectedMaterials,
  onSelect,
  onDeselect,
  multiSelect = true,
}: MaterialSelectorProps) {
  const handlePress = (materialId: string) => {
    if (selectedMaterials.includes(materialId)) {
      onDeselect(materialId);
    } else {
      if (!multiSelect && selectedMaterials.length > 0) {
        // If single select and something is already selected, deselect it first
        onDeselect(selectedMaterials[0]);
      }
      onSelect(materialId);
    }
  };

  const isSelected = (materialId: string) => selectedMaterials.includes(materialId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Select Materials</Text>
        {multiSelect && selectedMaterials.length > 0 && (
          <Text style={styles.count}>{selectedMaterials.length} selected</Text>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {MATERIAL_TYPES.map((material) => {
          const selected = isSelected(material.id);
          
          return (
            <TouchableOpacity
              key={material.id}
              style={[
                styles.chip,
                selected && { backgroundColor: material.color },
              ]}
              onPress={() => handlePress(material.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.icon}>{material.icon}</Text>
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {material.name}
              </Text>
              {selected && (
                <View style={styles.checkmark}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {selectedMaterials.length > 0 && (
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Estimated Points</Text>
          <View style={styles.pointsList}>
            {selectedMaterials.map((materialId) => {
              const material = MATERIAL_TYPES.find((m) => m.id === materialId);
              if (!material) return null;
              
              return (
                <View key={materialId} style={styles.pointsRow}>
                  <Text style={styles.pointsIcon}>{material.icon}</Text>
                  <Text style={styles.pointsName}>{material.name}</Text>
                  <Text style={styles.pointsValue}>
                    {material.pointsPerKg} pts/kg
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
}

export { MATERIAL_TYPES };

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  count: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  scrollContent: {
    paddingRight: 16,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  icon: {
    fontSize: 20,
    marginRight: 6,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  chipTextSelected: {
    color: '#fff',
  },
  checkmark: {
    marginLeft: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  infoContainer: {
    marginTop: 16,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  pointsList: {
    gap: 8,
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pointsIcon: {
    fontSize: 16,
    marginRight: 8,
    width: 24,
  },
  pointsName: {
    flex: 1,
    fontSize: 14,
    color: '#666',
  },
  pointsValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
});
