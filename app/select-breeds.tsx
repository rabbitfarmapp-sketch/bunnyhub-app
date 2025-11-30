import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform, ScrollView, StyleSheet, Text, TextInput,
    TouchableOpacity, View
} from 'react-native';

const ALL_BREEDS = [
  'Netherland Dwarf',
  'Flemish Giant',
  'Holland Lop',
  'Rex',
  'New Zealand',
  'Lionhead',
  'Mini Lop',
  'Californian',
  'Angora',
  'Dutch',
];

export default function SelectBreedsScreen() {
  const { isDark } = useTheme();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>(['Netherland Dwarf', 'Rex', 'Mini Lop']);

  const filtered = useMemo(() => {
    if (!query.trim()) return ALL_BREEDS;
    return ALL_BREEDS.filter(b => b.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  const toggleBreed = (breed: string) => {
    setSelected(prev => prev.includes(breed) ? prev.filter(b => b !== breed) : [...prev, breed]);
  };

  const handleNext = () => {
    // TODO: persister les races sélectionnées puis passer à l'étape suivante
    console.log('Selected breeds', selected);
    router.push('/set-goal' as any);
  };

  const handleSkip = () => {
    router.push('/(tabs)');
  };

  return (
    <KeyboardAvoidingView style={[styles.container, isDark && styles.containerDark]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, isDark && styles.titleDark]}>Select Your Breeds</Text>
          <Text style={[styles.subtitle, isDark && styles.subtitleDark]}>Choose the breeds you raise or are interested in to personalize your experience.</Text>
        </View>

        {/* Page Indicators (placeholder de progression) */}
        <View style={styles.indicators}>
          {[0,1,2].map(i => {
            const active = i === 1; // deuxième point actif comme maquette
            return (
              <View key={i} style={[styles.dot, active && (isDark ? styles.dotActiveDark : styles.dotActiveLight), isDark && styles.dotDark]} />
            );
          })}
        </View>

        {/* Barre de recherche */}
        <View style={styles.searchWrapper}>
          <View style={[styles.searchContainer, isDark && styles.searchContainerDark]}>          
            <Ionicons name="search" size={20} color={isDark ? '#ccc' : '#555'} style={styles.searchIcon} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search for a breed"
              placeholderTextColor={isDark ? '#999' : '#555'}
              style={[styles.searchInput, isDark && styles.searchInputDark]}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
            />
          </View>
        </View>

        {/* Chips */}
        <View style={styles.chipsContainer}>
          {filtered.map(breed => {
            const isSelected = selected.includes(breed);
            return (
              <TouchableOpacity
                key={breed}
                onPress={() => toggleBreed(breed)}
                activeOpacity={0.7}
                style={[
                  styles.chip,
                  isSelected && styles.chipSelected,
                  isDark && styles.chipDark,
                  isSelected && isDark && styles.chipSelectedDark,
                ]}
              >
                <View style={styles.chipContent}>
                  {isSelected && (
                    <Ionicons name="checkmark" size={16} color={isDark ? '#fff' : '#212121'} style={styles.checkIcon} />
                  )}
                  <Text style={[styles.chipText, isDark && styles.chipTextDark, isSelected && styles.chipTextSelected]}> {breed} </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
      {/* Footer */}
      <View style={[styles.footer, isDark && styles.footerDark]}>
        <TouchableOpacity style={[styles.nextBtn, isDark && styles.nextBtnDark]} activeOpacity={0.8} onPress={handleNext}>
          <Text style={[styles.nextText, isDark && styles.nextTextDark]}>Next</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.skipBtn} activeOpacity={0.7} onPress={handleSkip}>
          <Text style={[styles.skipText, isDark && styles.skipTextDark]}>Skip</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const GREEN = '#4cae4f';
const GREEN_BG = '#E8F5E9';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  containerDark: { backgroundColor: '#151d15' },
  scroll: { paddingHorizontal: 16, paddingTop: 48, paddingBottom: 32 },
  header: { marginBottom: 16 },
  title: { fontSize: 32, fontWeight: '700', color: '#212121' },
  titleDark: { color: '#ffffff' },
  subtitle: { fontSize: 16, lineHeight: 22, color: '#212121', marginTop: 8 },
  subtitleDark: { color: '#d0d0d0' },
  indicators: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12, paddingVertical: 20 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#d1d5db' },
  dotDark: { backgroundColor: '#555' },
  dotActiveLight: { backgroundColor: GREEN_BG, borderWidth: 2, borderColor: GREEN },
  dotActiveDark: { backgroundColor: GREEN, borderWidth: 2, borderColor: GREEN_BG },
  searchWrapper: { marginBottom: 12 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12, height: 48 },
  searchContainerDark: { backgroundColor: '#222', borderColor: '#444' },
  searchIcon: { marginLeft: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 16, color: '#212121', paddingRight: 16 },
  searchInputDark: { color: '#eee' },
  chipsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingVertical: 8 },
  chip: { borderRadius: 9999, backgroundColor: '#f1f2f3', paddingHorizontal: 18, height: 40, justifyContent: 'center' },
  chipDark: { backgroundColor: '#333' },
  chipSelected: { backgroundColor: GREEN_BG, borderWidth: 1, borderColor: GREEN + '80' },
  chipSelectedDark: { backgroundColor: GREEN + '40', borderWidth: 1, borderColor: GREEN_BG },
  chipContent: { flexDirection: 'row', alignItems: 'center' },
  checkIcon: { marginRight: 4 },
  chipText: { fontSize: 14, fontWeight: '500', color: '#212121' },
  chipTextDark: { color: '#fff' },
  chipTextSelected: { fontWeight: '600' },
  footer: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 20, borderTopWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#FAFAFA' },
  footerDark: { borderColor: '#333', backgroundColor: '#151d15' },
  nextBtn: { height: 52, borderRadius: 16, backgroundColor: GREEN_BG, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  nextBtnDark: { backgroundColor: GREEN },
  nextText: { fontSize: 16, fontWeight: '700', color: '#212121' },
  nextTextDark: { color: '#fff' },
  skipBtn: { alignItems: 'center', justifyContent: 'center', height: 40 },
  skipText: { fontSize: 16, fontWeight: '600', color: '#555' },
  skipTextDark: { color: '#aaa' },
});
