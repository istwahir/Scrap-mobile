import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RecyclingTipsScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Tips', icon: '📚' },
    { id: 'preparation', name: 'Preparation', icon: '🧼' },
    { id: 'sorting', name: 'Sorting', icon: '🗂️' },
    { id: 'materials', name: 'Materials', icon: '♻️' },
    { id: 'donts', name: "Don'ts", icon: '⚠️' },
  ];

  const tips = [
    {
      id: '1',
      category: 'preparation',
      title: 'Clean Before Recycling',
      description: 'Rinse all containers thoroughly to remove food residue and contaminants. This prevents contamination of other recyclables.',
      icon: '🧼',
      color: '#E3F2FD',
      details: [
        'Use cold water to rinse containers',
        'Remove all food particles completely',
        'Let containers dry before recycling',
        'No need for soap - just water is fine',
      ],
    },
    {
      id: '2',
      category: 'sorting',
      title: 'Separate by Material Type',
      description: 'Sort your waste by material type for more efficient processing and higher quality recycling.',
      icon: '🗂️',
      color: '#F3E5F5',
      details: [
        'Keep plastic separate from paper',
        'Sort metals by type (aluminum, steel)',
        'Glass should be kept separate',
        'Cardboard in its own pile',
      ],
    },
    {
      id: '3',
      category: 'preparation',
      title: 'Remove Labels & Caps',
      description: 'Detach labels, caps, and lids from bottles before recycling. Different materials require different processing.',
      icon: '🏷️',
      color: '#FFF3E0',
      details: [
        'Remove plastic caps from bottles',
        'Peel off paper labels when possible',
        'Separate pump dispensers',
        'Keep metal caps separate from plastic',
      ],
    },
    {
      id: '4',
      category: 'preparation',
      title: 'Flatten Cardboard Boxes',
      description: 'Break down and flatten all cardboard boxes to save space and make transportation more efficient.',
      icon: '📦',
      color: '#E8F5E9',
      details: [
        'Remove all tape and staples',
        'Flatten boxes completely',
        'Stack similar sizes together',
        'Keep cardboard dry',
      ],
    },
    {
      id: '5',
      category: 'donts',
      title: 'No Food Waste in Recyclables',
      description: 'Keep organic waste completely separate from recyclable plastics and papers to prevent contamination.',
      icon: '🍎',
      color: '#FFEBEE',
      details: [
        'Food contamination ruins recyclables',
        'Compost organic waste separately',
        'Grease-stained paper is not recyclable',
        'Pizza boxes with grease go to compost',
      ],
    },
    {
      id: '6',
      category: 'materials',
      title: 'Check Local Guidelines',
      description: 'Different areas accept different materials. Always verify what your local facility accepts.',
      icon: '📋',
      color: '#E0F2F1',
      details: [
        'Call your local recycling center',
        'Check accepted materials list',
        'Some plastics are not recyclable',
        'Rules vary by location',
      ],
    },
    {
      id: '7',
      category: 'materials',
      title: 'Know Your Plastic Numbers',
      description: 'Understand plastic recycling numbers (1-7) to know what can be recycled in your area.',
      icon: '🔢',
      color: '#FFF9C4',
      details: [
        '#1 PET: Water bottles, soda bottles',
        '#2 HDPE: Milk jugs, detergent bottles',
        '#5 PP: Yogurt containers, bottle caps',
        '#3-7: Check local acceptance',
      ],
    },
    {
      id: '8',
      category: 'donts',
      title: 'Avoid Wishcycling',
      description: "Don't recycle items you're unsure about. When in doubt, throw it out or contact your facility.",
      icon: '🚫',
      color: '#FFEBEE',
      details: [
        'Wishcycling contaminates batches',
        'Ask instead of assuming',
        'Not everything with ♻️ is recyclable',
        'Follow local guidelines strictly',
      ],
    },
    {
      id: '9',
      category: 'materials',
      title: 'Electronics Recycling',
      description: 'Electronic waste requires special handling. Never put electronics in regular recycling bins.',
      icon: '📱',
      color: '#E1F5FE',
      details: [
        'Take to e-waste collection centers',
        'Remove batteries separately',
        'Data should be wiped first',
        'Many retailers offer take-back programs',
      ],
    },
    {
      id: '10',
      category: 'preparation',
      title: 'Dry Paper & Cardboard Only',
      description: 'Wet or damp paper products cannot be recycled. Keep all paper materials dry.',
      icon: '📄',
      color: '#FFF3E0',
      details: [
        'Store paper in dry locations',
        'Wet paper causes mold and contamination',
        'Rain-soaked paper is not recyclable',
        'Protect from moisture during storage',
      ],
    },
    {
      id: '11',
      category: 'sorting',
      title: 'Bag Recycling Separately',
      description: 'Plastic bags and film need special recycling. Return them to store collection bins.',
      icon: '🛍️',
      color: '#F3E5F5',
      details: [
        'Many stores have bag collection bins',
        'Do not put bags in curbside recycling',
        'Bundle bags inside one bag',
        'Clean and dry bags only',
      ],
    },
    {
      id: '12',
      category: 'materials',
      title: 'Metal Recycling Tips',
      description: 'Aluminum and steel are highly recyclable. Clean and separate different metal types.',
      icon: '🥫',
      color: '#E8F5E9',
      details: [
        'Aluminum cans are infinitely recyclable',
        'Remove labels from metal cans',
        'Steel cans are magnetic',
        'Crush cans to save space',
      ],
    },
  ];

  const filteredTips = selectedCategory === 'all' 
    ? tips 
    : tips.filter(tip => tip.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Recycling Tips</Text>
          <Text style={styles.subtitle}>
            Learn best practices for effective recycling
          </Text>
        </View>

        {/* Category Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.categoryTextActive,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Tips List */}
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsCount}>
            {filteredTips.length} {filteredTips.length === 1 ? 'tip' : 'tips'} found
          </Text>
          
          {filteredTips.map((tip, index) => (
            <View key={tip.id} style={[styles.tipCard, { backgroundColor: tip.color }]}>
              <View style={styles.tipHeader}>
                <View style={styles.tipIconContainer}>
                  <Text style={styles.tipIcon}>{tip.icon}</Text>
                </View>
                <View style={styles.tipHeaderText}>
                  <Text style={styles.tipNumber}>Tip #{index + 1}</Text>
                  <Text style={styles.tipTitle}>{tip.title}</Text>
                </View>
              </View>

              <Text style={styles.tipDescription}>{tip.description}</Text>

              <View style={styles.detailsContainer}>
                <Text style={styles.detailsTitle}>Key Points:</Text>
                {tip.details.map((detail, idx) => (
                  <View key={idx} style={styles.detailRow}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.detailText}>{detail}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Bottom Info */}
        <View style={styles.bottomInfo}>
          <Text style={styles.bottomInfoIcon}>💡</Text>
          <Text style={styles.bottomInfoTitle}>Remember</Text>
          <Text style={styles.bottomInfoText}>
            When in doubt about whether something is recyclable, contact your local recycling facility. 
            It's better to ask than to contaminate an entire batch of recyclables!
          </Text>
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
    marginBottom: 8,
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
    lineHeight: 22,
  },
  categoryScroll: {
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  categoryContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 10,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    marginRight: 10,
  },
  categoryButtonActive: {
    backgroundColor: '#4CAF50',
  },
  categoryIcon: {
    fontSize: 18,
    marginRight: 6,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  categoryTextActive: {
    color: '#fff',
  },
  tipsContainer: {
    padding: 20,
  },
  tipsCount: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    fontWeight: '600',
  },
  tipCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  tipIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  tipIcon: {
    fontSize: 28,
  },
  tipHeaderText: {
    flex: 1,
  },
  tipNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: 24,
  },
  tipDescription: {
    fontSize: 15,
    color: '#333',
    lineHeight: 24,
    marginBottom: 20,
  },
  detailsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 12,
    padding: 16,
  },
  detailsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  bullet: {
    fontSize: 16,
    color: '#4CAF50',
    marginRight: 8,
    fontWeight: 'bold',
  },
  detailText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
    lineHeight: 20,
  },
  bottomInfo: {
    margin: 20,
    marginTop: 0,
    marginBottom: 30,
    padding: 24,
    backgroundColor: '#FFF9C4',
    borderRadius: 20,
    alignItems: 'center',
  },
  bottomInfoIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  bottomInfoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  bottomInfoText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
});
