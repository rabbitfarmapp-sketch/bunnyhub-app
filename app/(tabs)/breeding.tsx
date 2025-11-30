import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallScreen = SCREEN_WIDTH < 380;

const TIMELINE_EVENTS = [
  {
    id: '1',
    type: 'mating',
    title: 'Mating: Thumper & Daisy',
    date: 'March 1st',
    icon: 'heart',
    color: '#2196F3',
  },
  {
    id: '2',
    type: 'kindling',
    title: 'Kindling Due: Thumper & Daisy',
    date: 'Due in 3 days!',
    icon: 'egg-outline',
    color: '#FF9800',
    urgent: true,
  },
  {
    id: '3',
    type: 'weaning',
    title: 'Weaning: Thumper & Daisy',
    date: 'May 1st',
    icon: 'people-outline',
    color: '#9C27B0',
  },
];

const BUCKS = [
  { id: '1', name: 'Thumper', image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=200' },
  { id: '2', name: 'Oreo', image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=200' },
  { id: '3', name: 'Smokey', image: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=200' },
];

const DOES = [
  { id: '1', name: 'Daisy', image: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=200' },
  { id: '2', name: 'Flopsy', image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=200' },
  { id: '3', name: 'Clover', image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=200' },
];

export default function BreedingScreen() {
  const router = useRouter();
  const { isDark } = useTheme();
  const [viewMode, setViewMode] = useState<'week' | 'month' | 'year'>('month');

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={[styles.header, isDark && styles.headerDark]}>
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

      {/* View Toggle */}
      <View style={styles.toggleWrapper}>
        <View style={[styles.toggleContainer, isDark && styles.toggleContainerDark]}>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'week' && styles.toggleButtonActive, viewMode === 'week' && isDark && styles.toggleButtonActiveDark]}
            onPress={() => setViewMode('week')}
          >
            <Text style={[styles.toggleText, viewMode === 'week' && styles.toggleTextActive, viewMode === 'week' && isDark && styles.toggleTextActiveDark]}>Week</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'month' && styles.toggleButtonActive, viewMode === 'month' && isDark && styles.toggleButtonActiveDark]}
            onPress={() => setViewMode('month')}
          >
            <Text style={[styles.toggleText, viewMode === 'month' && styles.toggleTextActive, viewMode === 'month' && isDark && styles.toggleTextActiveDark]}>Month</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'year' && styles.toggleButtonActive, viewMode === 'year' && isDark && styles.toggleButtonActiveDark]}
            onPress={() => setViewMode('year')}
          >
            <Text style={[styles.toggleText, viewMode === 'year' && styles.toggleTextActive, viewMode === 'year' && isDark && styles.toggleTextActiveDark]}>Year</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Timeline Events */}
        <View style={styles.timeline}>
          {TIMELINE_EVENTS.map((event, index) => (
            <View key={event.id} style={styles.timelineRow}>
              <View style={styles.timelineLeft}>
                <View style={[styles.timelineIcon, { backgroundColor: event.color + '20' }]}>
                  <Ionicons name={event.icon as any} size={20} color={event.color} />
                </View>
                {index < TIMELINE_EVENTS.length - 1 && <View style={[styles.timelineLine, isDark && styles.timelineLineDark]} />}
              </View>
              <View style={styles.timelineContent}>
                <Text style={[styles.timelineTitle, isDark && styles.timelineTitleDark]}>{event.title}</Text>
                <Text style={[styles.timelineDate, event.urgent && styles.timelineDateUrgent, isDark && styles.timelineDateDark]}>
                  {event.date}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* AI Assistant Card */}
        <View style={[styles.aiCard, isDark && styles.aiCardDark]}>
          <View style={styles.aiHeader}>
            <Ionicons name="sparkles" size={24} color="#4cae4f" />
            <Text style={[styles.aiTitle, isDark && styles.aiTitleDark]}>AI Breeding Assistant</Text>
          </View>
          <Text style={[styles.aiDescription, isDark && styles.aiDescriptionDark]}>
            Get intelligent suggestions for optimal pairings and breeding schedules.
          </Text>
          <TouchableOpacity style={styles.aiButton}>
            <Text style={styles.aiButtonText}>View AI Plan</Text>
          </TouchableOpacity>
        </View>

        {/* Pair for Mating */}
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Pair for Mating</Text>
        <View style={[styles.dropZone, isDark && styles.dropZoneDark]}>
          <Text style={[styles.dropZoneTitle, isDark && styles.dropZoneTitleDark]}>Drag a buck and doe here</Text>
          <Text style={[styles.dropZoneSubtitle, isDark && styles.dropZoneSubtitleDark]}>
            Schedule a new mating event by dragging rabbit avatars into this area.
          </Text>
        </View>

        {/* Available Bucks */}
        <Text style={[styles.categoryTitle, isDark && styles.categoryTitleDark]}>AVAILABLE BUCKS</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rabbitScroll}>
          {BUCKS.map((buck) => (
            <TouchableOpacity key={buck.id} style={styles.rabbitItem}>
              <Image source={{ uri: buck.image }} style={styles.rabbitAvatar} />
              <Text style={[styles.rabbitName, isDark && styles.rabbitNameDark]}>{buck.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Available Does */}
        <Text style={[styles.categoryTitle, isDark && styles.categoryTitleDark]}>AVAILABLE DOES</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rabbitScroll}>
          {DOES.map((doe) => (
            <TouchableOpacity key={doe.id} style={styles.rabbitItem}>
              <Image source={{ uri: doe.image }} style={styles.rabbitAvatar} />
              <Text style={[styles.rabbitName, isDark && styles.rabbitNameDark]}>{doe.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f6' },
  containerDark: { backgroundColor: '#151d15' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: Platform.OS === 'ios' ? 50 : 12, paddingBottom: 12, backgroundColor: '#f6f7f6' },
  headerDark: { backgroundColor: '#151d15' },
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
  toggleWrapper: { paddingHorizontal: 16, paddingVertical: 12 },
  toggleContainer: { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: 12, padding: 4 },
  toggleContainerDark: { backgroundColor: 'rgba(255,255,255,0.05)' },
  toggleButton: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8, borderRadius: 8 },
  toggleButtonActive: { backgroundColor: '#f6f7f6', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  toggleButtonActiveDark: { backgroundColor: '#151d15' },
  toggleText: { fontSize: 14, fontWeight: '500', color: '#808080' },
  toggleTextActive: { color: '#111811', fontWeight: '600' },
  toggleTextActiveDark: { color: '#fff' },
  scroll: { paddingHorizontal: 16, paddingBottom: 120 },
  timeline: { marginTop: 8, marginBottom: 24 },
  timelineRow: { flexDirection: 'row', gap: 12 },
  timelineLeft: { alignItems: 'center', width: 40 },
  timelineIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  timelineLine: { width: 2, flex: 1, backgroundColor: '#e0e0e0', marginVertical: 4 },
  timelineLineDark: { backgroundColor: '#2a2a2a' },
  timelineContent: { flex: 1, paddingVertical: 12 },
  timelineTitle: { fontSize: 16, fontWeight: '600', color: '#111811', marginBottom: 4 },
  timelineTitleDark: { color: '#fff' },
  timelineDate: { fontSize: 16, color: '#808080' },
  timelineDateDark: { color: '#a0a0a0' },
  timelineDateUrgent: { color: '#FF9800', fontWeight: '700' },
  aiCard: { backgroundColor: 'rgba(76, 174, 79, 0.1)', borderRadius: 16, padding: 16, marginBottom: 24, borderWidth: 1, borderColor: 'rgba(76, 174, 79, 0.2)' },
  aiCardDark: { backgroundColor: 'rgba(76, 174, 79, 0.2)', borderColor: 'rgba(76, 174, 79, 0.3)' },
  aiHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  aiTitle: { fontSize: 18, fontWeight: '700', color: '#4cae4f' },
  aiTitleDark: { color: '#6dd870' },
  aiDescription: { fontSize: 14, color: '#606060', marginBottom: 16 },
  aiDescriptionDark: { color: '#c0c0c0' },
  aiButton: { backgroundColor: '#4cae4f', borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  aiButtonText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#111811', marginBottom: 16 },
  sectionTitleDark: { color: '#fff' },
  dropZone: { borderWidth: 2, borderStyle: 'dashed', borderColor: '#d0d0d0', borderRadius: 12, padding: 24, alignItems: 'center', marginBottom: 24 },
  dropZoneDark: { borderColor: '#404040' },
  dropZoneTitle: { fontSize: 18, fontWeight: '700', color: '#111811', marginBottom: 8, textAlign: 'center' },
  dropZoneTitleDark: { color: '#fff' },
  dropZoneSubtitle: { fontSize: 14, color: '#808080', textAlign: 'center' },
  dropZoneSubtitleDark: { color: '#a0a0a0' },
  categoryTitle: { fontSize: 12, fontWeight: '700', color: '#808080', letterSpacing: 0.5, marginBottom: 12, marginTop: 8 },
  categoryTitleDark: { color: '#a0a0a0' },
  rabbitScroll: { marginBottom: 16 },
  rabbitItem: { alignItems: 'center', marginRight: 16 },
  rabbitAvatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#e0e0e0', marginBottom: 8 },
  rabbitName: { fontSize: 14, fontWeight: '600', color: '#111811' },
  rabbitNameDark: { color: '#fff' },
});
