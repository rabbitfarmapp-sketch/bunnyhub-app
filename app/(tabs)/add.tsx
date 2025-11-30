import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallScreen = SCREEN_WIDTH < 380;

export default function AddRabbitScreen() {
  const router = useRouter();
  const { isDark } = useTheme();

  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [idTag, setIdTag] = useState('');
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [dateOfBirth, setDateOfBirth] = useState('08/15/2023');
  const [sire, setSire] = useState('');
  const [dam, setDam] = useState('');
  const [status, setStatus] = useState('Active');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    // TODO: Implement save logic
    router.back();
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color={isDark ? '#e3e3e3' : '#111811'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>Add New Rabbit</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Profile Photo */}
        <View style={styles.photoContainer}>
          <View style={[styles.photoPlaceholder, isDark && styles.photoPlaceholderDark]}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400' }}
              style={styles.photoImage}
            />
          </View>
          <TouchableOpacity style={styles.cameraButton}>
            <Ionicons name="camera" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Basic Info */}
        <View style={styles.section}>
          <Text style={[styles.label, isDark && styles.labelDark]}>Name</Text>
          <TextInput
            style={[styles.input, isDark && styles.inputDark]}
            placeholder="Enter rabbit's name"
            placeholderTextColor={isDark ? '#8a9a8a' : '#608562'}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, isDark && styles.labelDark]}>Breed</Text>
          <View style={[styles.input, styles.selectInput, isDark && styles.inputDark]}>
            <Text style={[styles.selectText, !breed && styles.selectPlaceholder, isDark && !breed && styles.selectPlaceholderDark]}>
              {breed || 'Select a breed'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={isDark ? '#8a9a8a' : '#608562'} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, isDark && styles.labelDark]}>ID/Tag</Text>
          <TextInput
            style={[styles.input, isDark && styles.inputDark]}
            placeholder="Optional"
            placeholderTextColor={isDark ? '#8a9a8a' : '#608562'}
            value={idTag}
            onChangeText={setIdTag}
          />
        </View>

        {/* Vital Details */}
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Vital Details</Text>

        <View style={styles.section}>
          <Text style={[styles.label, isDark && styles.labelDark]}>Sex</Text>
          <View style={[styles.segmentedControl, isDark && styles.segmentedControlDark]}>
            <TouchableOpacity
              style={[styles.segmentButton, sex === 'male' && styles.segmentButtonActive]}
              onPress={() => setSex('male')}
            >
              <Ionicons name="male" size={20} color={sex === 'male' ? '#4cae4f' : (isDark ? '#8a9a8a' : '#608562')} />
              <Text style={[styles.segmentText, sex === 'male' && styles.segmentTextActive]}>Male</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.segmentButton, sex === 'female' && styles.segmentButtonActive]}
              onPress={() => setSex('female')}
            >
              <Ionicons name="female" size={20} color={sex === 'female' ? '#4cae4f' : (isDark ? '#8a9a8a' : '#608562')} />
              <Text style={[styles.segmentText, sex === 'female' && styles.segmentTextActive]}>Female</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, isDark && styles.labelDark]}>Date of Birth</Text>
          <View style={[styles.input, isDark && styles.inputDark, styles.dateInput]}>
            <Ionicons name="calendar-outline" size={20} color={isDark ? '#8a9a8a' : '#608562'} style={styles.dateIcon} />
            <TextInput
              style={[styles.dateTextInput, isDark && styles.dateTextInputDark]}
              placeholder="Select date"
              placeholderTextColor={isDark ? '#8a9a8a' : '#608562'}
              value={dateOfBirth}
              onChangeText={setDateOfBirth}
            />
          </View>
        </View>

        {/* Genealogy */}
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Genealogy</Text>

        <View style={styles.section}>
          <Text style={[styles.label, isDark && styles.labelDark]}>Sire (Father)</Text>
          <View style={[styles.input, styles.selectInput, isDark && styles.inputDark]}>
            <Text style={[styles.selectText, styles.selectPlaceholder, isDark && styles.selectPlaceholderDark]}>
              Link to existing rabbit (Optional)
            </Text>
            <Ionicons name="chevron-down" size={20} color={isDark ? '#8a9a8a' : '#608562'} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, isDark && styles.labelDark]}>Dam (Mother)</Text>
          <View style={[styles.input, styles.selectInput, isDark && styles.inputDark]}>
            <Text style={[styles.selectText, styles.selectPlaceholder, isDark && styles.selectPlaceholderDark]}>
              Link to existing rabbit (Optional)
            </Text>
            <Ionicons name="chevron-down" size={20} color={isDark ? '#8a9a8a' : '#608562'} />
          </View>
        </View>

        {/* Status & Notes */}
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Status & Notes</Text>

        <View style={styles.section}>
          <Text style={[styles.label, isDark && styles.labelDark]}>Status</Text>
          <View style={[styles.input, styles.selectInput, isDark && styles.inputDark]}>
            <Text style={[styles.selectText, isDark && styles.selectTextDark]}>Active</Text>
            <Ionicons name="chevron-down" size={20} color={isDark ? '#8a9a8a' : '#608562'} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, isDark && styles.labelDark]}>Notes</Text>
          <TextInput
            style={[styles.input, styles.textArea, isDark && styles.inputDark]}
            placeholder="Add any extra details..."
            placeholderTextColor={isDark ? '#8a9a8a' : '#608562'}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      {/* Bottom Action Button */}
      <View style={[styles.bottomBar, isDark && styles.bottomBarDark]}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Rabbit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f6' },
  containerDark: { backgroundColor: '#151d15' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: Platform.OS === 'ios' ? 50 : 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#d6e1d6', backgroundColor: '#f9fbf9' },
  headerButton: { width: 60, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#111811', flex: 1, textAlign: 'center' },
  headerTitleDark: { color: '#e3e3e3' },
  cancelText: { fontSize: 16, fontWeight: '700', color: '#4cae4f' },
  scroll: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 120 },
  photoContainer: { alignItems: 'center', marginBottom: 24 },
  photoPlaceholder: { width: 120, height: 120, borderRadius: 60, borderWidth: 2, borderStyle: 'dashed', borderColor: '#d6e1d6', backgroundColor: '#f6f7f6', overflow: 'hidden' },
  photoPlaceholderDark: { borderColor: '#2a342a', backgroundColor: '#1a221a' },
  photoImage: { width: '100%', height: '100%' },
  cameraButton: { position: 'absolute', bottom: 0, right: (SCREEN_WIDTH / 2) - 60 + 80, width: 40, height: 40, borderRadius: 20, backgroundColor: '#4cae4f', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 4 },
  section: { marginBottom: 16 },
  label: { fontSize: 16, fontWeight: '600', color: '#111811', marginBottom: 8 },
  labelDark: { color: '#e3e3e3' },
  input: { height: 56, borderRadius: 12, borderWidth: 1, borderColor: '#d6e1d6', backgroundColor: '#f9fbf9', paddingHorizontal: 16, fontSize: 16, color: '#111811' },
  inputDark: { borderColor: '#2a342a', backgroundColor: '#1a221a', color: '#e3e3e3' },
  selectInput: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingRight: 12 },
  selectText: { fontSize: 16, color: '#111811' },
  selectTextDark: { color: '#e3e3e3' },
  selectPlaceholder: { color: '#608562' },
  selectPlaceholderDark: { color: '#8a9a8a' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#111811', marginTop: 16, marginBottom: 12 },
  sectionTitleDark: { color: '#e3e3e3' },
  segmentedControl: { flexDirection: 'row', gap: 8, padding: 4, borderRadius: 12, backgroundColor: '#f6f7f6', borderWidth: 1, borderColor: '#d6e1d6' },
  segmentedControlDark: { backgroundColor: '#1a221a', borderColor: '#2a342a' },
  segmentButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 12, borderRadius: 8 },
  segmentButtonActive: { backgroundColor: '#4cae4f20' },
  segmentText: { fontSize: 16, fontWeight: '600', color: '#608562' },
  segmentTextActive: { color: '#4cae4f' },
  dateInput: { flexDirection: 'row', alignItems: 'center', paddingLeft: 48 },
  dateIcon: { position: 'absolute', left: 16 },
  dateTextInput: { flex: 1, fontSize: 16, color: '#111811' },
  dateTextInputDark: { color: '#e3e3e3' },
  textArea: { height: 112, paddingTop: 16 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: 'transparent' },
  bottomBarDark: { backgroundColor: 'transparent' },
  saveButton: { height: 56, borderRadius: 12, backgroundColor: '#4cae4f', alignItems: 'center', justifyContent: 'center', shadowColor: '#4cae4f', shadowOpacity: 0.3, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 6 },
  saveButtonText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});
