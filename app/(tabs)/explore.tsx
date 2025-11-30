import { useTheme } from '@/contexts/theme-context';
import { RABBITS } from '@/data/rabbits';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Dimensions, Image, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallScreen = SCREEN_WIDTH < 380;

// Filtrage simple par nom via barre de recherche

export default function MyRabbitsScreen() {
  const { isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const router = useRouter();

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return RABBITS;
    return RABBITS.filter(r => r.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="paw" size={isSmallScreen ? 28 : 32} color="#4cae4f" />
          <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>BunnyHub</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.syncBadge}>
            <Ionicons name="cloud-done-outline" size={isSmallScreen ? 14 : 16} color="#4cae4f" />
            <Text style={styles.syncText}>Synced</Text>
          </View>
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => router.push('/notifications')}
          >
            <Ionicons name="notifications-outline" size={24} color={isDark ? '#e3e3e3' : '#1e293b'} />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>4</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.headerIcon}
            onPress={() => router.push('/settings')}
          >
            <Ionicons name="settings-outline" size={24} color={isDark ? '#e3e3e3' : '#1e293b'} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={[styles.searchContainer, isDark && styles.searchContainerDark]}>
          <Ionicons name="search" size={20} color="#4cae4f" style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, isDark && styles.searchInputDark]}
            placeholder="Search by name..."
            placeholderTextColor={isDark ? '#8fc990' : '#4c9a4e'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsContainer}>
          <TouchableOpacity style={[styles.chip, isDark && styles.chipDark]}>
            <Ionicons name="heart-outline" size={16} color={isDark ? '#f0f0f0' : '#212121'} />
            <Text style={[styles.chipText, isDark && styles.chipTextDark]}>Status</Text>
            <Ionicons name="chevron-down" size={16} color={isDark ? '#f0f0f0' : '#212121'} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.chip, isDark && styles.chipDark]}>
            <Ionicons name="calendar-outline" size={16} color={isDark ? '#f0f0f0' : '#212121'} />
            <Text style={[styles.chipText, isDark && styles.chipTextDark]}>Age</Text>
            <Ionicons name="chevron-down" size={16} color={isDark ? '#f0f0f0' : '#212121'} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.chip, isDark && styles.chipDark]}>
            <Ionicons name="male-female-outline" size={16} color={isDark ? '#f0f0f0' : '#212121'} />
            <Text style={[styles.chipText, isDark && styles.chipTextDark]}>Gender</Text>
            <Ionicons name="chevron-down" size={16} color={isDark ? '#f0f0f0' : '#212121'} />
          </TouchableOpacity>
        </ScrollView>

        {/* View Toggle */}
        <View style={[styles.toggleContainer, isDark && styles.toggleContainerDark]}>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'grid' && styles.toggleButtonActive, viewMode === 'grid' && isDark && styles.toggleButtonActiveDark]}
            onPress={() => setViewMode('grid')}
          >
            <Text style={[styles.toggleText, viewMode === 'grid' && styles.toggleTextActive, viewMode === 'grid' && isDark && styles.toggleTextActiveDark]}>Grid</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'list' && styles.toggleButtonActive, viewMode === 'list' && isDark && styles.toggleButtonActiveDark]}
            onPress={() => setViewMode('list')}
          >
            <Text style={[styles.toggleText, viewMode === 'list' && styles.toggleTextActive, viewMode === 'list' && isDark && styles.toggleTextActiveDark]}>List</Text>
          </TouchableOpacity>
        </View>

        {/* Rabbits Grid/List */}
        {viewMode === 'grid' ? (
          <View style={styles.grid}>
            {filtered.map((rabbit) => (
              <TouchableOpacity
                key={rabbit.id}
                style={styles.rabbitCard}
                activeOpacity={0.7}
                onPress={() => router.push({ pathname: '/rabbit-profile', params: { id: rabbit.id } })}
              >
                <Image source={{ uri: rabbit.image }} style={styles.rabbitImage} />
                <View style={styles.rabbitInfo}>
                  <Text style={[styles.rabbitName, isDark && styles.rabbitNameDark]}>{rabbit.name}</Text>
                  <Text style={[styles.rabbitDetails, isDark && styles.rabbitDetailsDark]}>
                    {rabbit.breed} • {rabbit.age}
                  </Text>
                  <View style={styles.statusBadge}>
                    <View style={[styles.statusDot, { backgroundColor: rabbit.statusColor }]} />
                    <Text style={[styles.statusText, isDark && styles.statusTextDark]}>{rabbit.status}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.listWrapper}>
            {filtered.map((rabbit) => (
              <TouchableOpacity
                key={rabbit.id}
                style={[styles.listCard, isDark && styles.listCardDark]}
                activeOpacity={0.7}
                onPress={() => router.push({ pathname: '/rabbit-profile', params: { id: rabbit.id } })}
              >
                <Image source={{ uri: rabbit.image }} style={styles.listImage} />
                <View style={styles.listInfo}>
                  <Text style={[styles.listName, isDark && styles.listNameDark]}>{rabbit.name}</Text>
                  <Text style={[styles.listDetails, isDark && styles.listDetailsDark]}>
                    {rabbit.breed} • {rabbit.age}
                  </Text>
                  <View style={styles.listStatusRow}>
                    <View style={[styles.statusDot, { backgroundColor: rabbit.statusColor }]} />
                    <Text style={[styles.listStatusText, isDark && styles.listStatusTextDark]}>{rabbit.status}</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={22} color={isDark ? '#8fc990' : '#4c9a4e'} />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f6' },
  containerDark: { backgroundColor: '#151d15' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: Platform.OS === 'ios' ? 50 : 12, paddingBottom: 12 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1e293b' },
  headerTitleDark: { color: '#e3e3e3' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  syncBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#4cae4f20', borderRadius: 16, paddingHorizontal: isSmallScreen ? 8 : 10, paddingVertical: isSmallScreen ? 3 : 4, borderWidth: 1, borderColor: '#4cae4f40' },
  syncText: { fontSize: isSmallScreen ? 11 : 12, fontWeight: '600', color: '#4cae4f' },
  notificationButton: { position: 'relative', width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  notificationBadge: { position: 'absolute', top: 4, right: 4, backgroundColor: '#FF9800', width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  notificationBadgeText: { fontSize: 10, fontWeight: '700', color: '#fff' },
  headerIcon: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  scroll: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 100 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#e7f3e7', borderRadius: 12, paddingHorizontal: 12, height: 48, marginBottom: 12 },
  searchContainerDark: { backgroundColor: '#203d21' },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 16, color: '#212121' },
  searchInputDark: { color: '#f0f0f0' },
  chipsContainer: { marginBottom: 12 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#e7f3e7', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8 },
  chipDark: { backgroundColor: '#203d21' },
  chipText: { fontSize: 14, fontWeight: '500', color: '#212121' },
  chipTextDark: { color: '#f0f0f0' },
  toggleContainer: { flexDirection: 'row', backgroundColor: '#e7f3e7', borderRadius: 12, padding: 4, marginBottom: 16 },
  toggleContainerDark: { backgroundColor: '#203d21' },
  toggleButton: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8, borderRadius: 8 },
  toggleButtonActive: { backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  toggleButtonActiveDark: { backgroundColor: '#182c19' },
  toggleText: { fontSize: 14, fontWeight: '500', color: '#4c9a4e' },
  toggleTextActive: { color: '#212121', fontWeight: '600' },
  toggleTextActiveDark: { color: '#f0f0f0' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  rabbitCard: { width: (SCREEN_WIDTH - 48) / 2, backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 3 },
  rabbitImage: { width: '100%', height: (SCREEN_WIDTH - 48) / 2, backgroundColor: '#e0e0e0' },
  rabbitInfo: { padding: 12 },
  rabbitName: { fontSize: 16, fontWeight: '700', color: '#212121', marginBottom: 4 },
  rabbitNameDark: { color: '#f0f0f0' },
  rabbitDetails: { fontSize: 13, color: '#4c9a4e', marginBottom: 8 },
  rabbitDetailsDark: { color: '#8fc990' },
  statusBadge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: 12, color: '#4c9a4e' },
  statusTextDark: { color: '#8fc990' },
  // List view styles
  listWrapper: { gap: 16 },
  listCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, padding: 12, gap: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  listCardDark: { backgroundColor: '#182c19' },
  listImage: { width: 80, height: 80, borderRadius: 12, backgroundColor: '#e0e0e0' },
  listInfo: { flex: 1 },
  listName: { fontSize: 18, fontWeight: '700', color: '#212121', marginBottom: 4 },
  listNameDark: { color: '#f0f0f0' },
  listDetails: { fontSize: 14, color: '#4c9a4e', marginBottom: 6 },
  listDetailsDark: { color: '#8fc990' },
  listStatusRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  listStatusText: { fontSize: 13, color: '#4c9a4e' },
  listStatusTextDark: { color: '#8fc990' },
});
