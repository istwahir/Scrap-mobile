import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const MATERIALS = ['Plastic', 'Paper', 'Metal', 'Glass', 'Electronics', 'Organic'];

export default function CreateRequestScreen() {
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [estimatedWeight, setEstimatedWeight] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);

  const toggleMaterial = (material: string) => {
    setSelectedMaterials(prev =>
      prev.includes(material)
        ? prev.filter(m => m !== material)
        : [...prev, material]
    );
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (selectedMaterials.length === 0) {
      Alert.alert('Error', 'Please select at least one material type');
      return;
    }

    if (!address.trim()) {
      Alert.alert('Error', 'Please enter your pickup address');
      return;
    }

    Alert.alert(
      'Success',
      'Your collection request has been submitted!',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Request Collection</Text>
            <Text style={styles.subtitle}>Tell us what you'd like to recycle</Text>
          </View>

          {/* Material Selection */}
          <View style={styles.section}>
            <Text style={styles.label}>Material Types *</Text>
            <View style={styles.materialsGrid}>
              {MATERIALS.map((material) => (
                <TouchableOpacity
                  key={material}
                  style={[
                    styles.materialChip,
                    selectedMaterials.includes(material) && styles.materialChipSelected
                  ]}
                  onPress={() => toggleMaterial(material)}
                >
                  <Text style={[
                    styles.materialText,
                    selectedMaterials.includes(material) && styles.materialTextSelected
                  ]}>
                    {material}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Address */}
          <View style={styles.section}>
            <Text style={styles.label}>Pickup Address *</Text>
            <TextInput
              style={styles.textArea}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter your full pickup address"
              placeholderTextColor="#999"
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Estimated Weight */}
          <View style={styles.section}>
            <Text style={styles.label}>Estimated Weight (kg)</Text>
            <TextInput
              style={styles.input}
              value={estimatedWeight}
              onChangeText={setEstimatedWeight}
              placeholder="e.g., 5"
              placeholderTextColor="#999"
              keyboardType="numeric"
            />
          </View>

          {/* Additional Notes */}
          <View style={styles.section}>
            <Text style={styles.label}>Additional Notes (Optional)</Text>
            <TextInput
              style={styles.textArea}
              value={notes}
              onChangeText={setNotes}
              placeholder="Any special instructions or details..."
              placeholderTextColor="#999"
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Photo Upload */}
          <View style={styles.section}>
            <Text style={styles.label}>Photo (Optional)</Text>
            <TouchableOpacity style={styles.photoButton} onPress={pickImage}>
              {photo ? (
                <Image source={{ uri: photo }} style={styles.photoPreview} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Text style={styles.photoIcon}>📷</Text>
                  <Text style={styles.photoText}>Add Photo</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Submit Request</Text>
          </TouchableOpacity>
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
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  materialsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  materialChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  materialChipSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  materialText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  materialTextSelected: {
    color: '#fff',
  },
  input: {
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textArea: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  photoButton: {
    height: 200,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#e0e0e0',
    overflow: 'hidden',
  },
  photoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  photoText: {
    fontSize: 16,
    color: '#999',
  },
  photoPreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  submitButton: {
    height: 56,
    backgroundColor: '#4CAF50',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});
