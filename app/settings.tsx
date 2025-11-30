import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

const BREEDS = [
  { id: '1', name: 'New Zealand White' },
  { id: '2', name: 'Californian' },
  { id: '3', name: 'Flemish Giant' },
];

export default function SettingsScreen() {
  const router = useRouter();
  const { preference, setPreference, isDark } = useTheme();
  const [darkModeEnabled, setDarkModeEnabled] = useState(preference === 'dark');
  const [breeds, setBreeds] = useState(BREEDS);

  const handleBackupData = () => {
    // TODO: Implement backup functionality
    console.log('Exporting data...');
  };

  const handleImportData = () => {
    // TODO: Implement import functionality
    console.log('Importing data...');
  };

  const handleEditBreed = (breedId: string) => {
    // TODO: Navigate to breed edit screen
    console.log('Editing breed:', breedId);
  };

  const handleAddBreed = () => {
    // TODO: Navigate to add breed screen
    console.log('Adding new breed');
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color={isDark ? '#e0e0e0' : '#212121'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>Settings & Export</Text>
        <View style={styles.headerButton} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Appearance</Text>
          <View style={[styles.card, isDark && styles.cardDark]}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: isDark ? '#374151' : '#F3F4F6' }]}>
                  <Ionicons name="moon-outline" size={24} color={isDark ? '#e0e0e0' : '#212121'} />
                </View>
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, isDark && styles.settingTitleDark]}>Dark Mode</Text>
                  <Text style={[styles.settingDescription, isDark && styles.settingDescriptionDark]}>
                    Switch between light and dark themes
                  </Text>
                </View>
              </View>
              <Switch
                value={darkModeEnabled}
                onValueChange={(val) => {
                  setDarkModeEnabled(val);
                  setPreference(val ? 'dark' : 'light');
                }}
                trackColor={{ false: '#D1D5DB', true: '#4CAF50' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#D1D5DB"
              />
            </View>
          </View>
        </View>

        {/* Data Management Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Data Management</Text>
          <View style={[styles.card, isDark && styles.cardDark]}>
            {/* Backup Data */}
            <TouchableOpacity
              style={[styles.settingRow, styles.settingRowBorder, isDark && styles.settingRowBorderDark]}
              onPress={handleBackupData}
            >
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#FF980010' }]}>
                  <Ionicons name="download-outline" size={24} color="#FF9800" />
                </View>
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, isDark && styles.settingTitleDark]}>Backup Data</Text>
                  <Text style={[styles.settingDescription, isDark && styles.settingDescriptionDark]}>
                    Export colony data to a local CSV/JSON file
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
            </TouchableOpacity>

            {/* Import Data */}
            <TouchableOpacity
              style={styles.settingRow}
              onPress={handleImportData}
            >
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#4CAF5010' }]}>
                  <Ionicons name="cloud-upload-outline" size={24} color="#4CAF50" />
                </View>
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, isDark && styles.settingTitleDark]}>Import Data</Text>
                  <Text style={[styles.settingDescription, isDark && styles.settingDescriptionDark]}>
                    Import a previously saved backup file
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Breed Database Section */}
        <View style={styles.section}>
          <View style={[styles.card, isDark && styles.cardDark]}>
            <View style={[styles.breedHeader, styles.settingRowBorder, isDark && styles.settingRowBorderDark]}>
              <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Breed Database</Text>
              <Text style={[styles.breedDescription, isDark && styles.breedDescriptionDark]}>
                Manage your custom rabbit breeds to use across the app. All data is stored locally on your device.
              </Text>
            </View>

            {/* Breed List */}
            {breeds.map((breed, index) => (
              <View
                key={breed.id}
                style={[
                  styles.breedRow,
                  index < breeds.length - 1 && styles.settingRowBorder,
                  index < breeds.length - 1 && isDark && styles.settingRowBorderDark,
                ]}
              >
                <View style={styles.breedLeft}>
                  <Ionicons name="paw" size={24} color={isDark ? '#e0e0e0' : '#212121'} />
                  <Text style={[styles.breedName, isDark && styles.breedNameDark]}>{breed.name}</Text>
                </View>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleEditBreed(breed.id)}
                >
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>
            ))}

            {/* Add New Breed Button */}
            <View style={styles.addBreedContainer}>
              <TouchableOpacity
                style={styles.addBreedButton}
                onPress={handleAddBreed}
              >
                <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
                <Text style={styles.addBreedButtonText}>Add New Breed</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  containerDark: {
    backgroundColor: '#121212',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
    paddingBottom: 12,
    backgroundColor: '#F8F9FA',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerDark: {
    backgroundColor: '#121212',
    borderBottomColor: '#374151',
  },
  headerButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
    flex: 1,
    textAlign: 'center',
  },
  headerTitleDark: {
    color: '#e0e0e0',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 100,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 12,
  },
  sectionTitleDark: {
    color: '#e0e0e0',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardDark: {
    backgroundColor: '#1E1E1E',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  settingRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingRowBorderDark: {
    borderBottomColor: '#374151',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  settingTitleDark: {
    color: '#e0e0e0',
  },
  settingDescription: {
    fontSize: 14,
    color: '#616161',
    lineHeight: 20,
  },
  settingDescriptionDark: {
    color: '#BDBDBD',
  },
  breedHeader: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
  },
  breedDescription: {
    fontSize: 14,
    color: '#616161',
    marginTop: 4,
    lineHeight: 20,
  },
  breedDescriptionDark: {
    color: '#BDBDBD',
  },
  breedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  breedLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  breedName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#212121',
  },
  breedNameDark: {
    color: '#e0e0e0',
  },
  editButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4CAF50',
  },
  addBreedContainer: {
    padding: 16,
    paddingTop: 8,
  },
  addBreedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  addBreedButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
