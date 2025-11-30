import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallScreen = SCREEN_WIDTH < 380;

const CHALLENGES = [
  { id: '1', title: 'Log 5 health checks', xp: 50, progress: 3, total: 5 },
  { id: '2', title: 'Add new unique breed', xp: 100, progress: 0, total: 1 },
  { id: '3', title: 'Complete 3 pedigrees', xp: 75, progress: 1, total: 3 },
];

const BADGES = [
  { id: '1', title: 'First Litter', icon: 'paw', earned: true },
  { id: '2', title: 'Genetic Master', icon: 'git-network', earned: true },
  { id: '3', title: '100% Vaccinated', icon: 'shield-checkmark', earned: true },
  { id: '4', title: 'Champion Bloodline', icon: 'trophy', earned: false },
  { id: '5', title: 'Decade of Dedication', icon: 'calendar', earned: false },
  { id: '6', title: 'Top Seller', icon: 'cash', earned: false },
];

export default function GoalsScreen() {
  const router = useRouter();
  const { isDark } = useTheme();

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
            style={styles.settingsButton}
            onPress={() => router.push('/settings')}
          >
            <Ionicons name="settings-outline" size={24} color={isDark ? '#e3e3e3' : '#1e293b'} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={[styles.pageTitle, isDark && styles.pageTitleDark]}>Achievements</Text>

        {/* Level Card */}
        <View style={styles.levelSection}>
          <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Level 12: Warren Architect</Text>
          <View style={[styles.levelCard, isDark && styles.levelCardDark]}>
            <View style={styles.levelRow}>
              <Text style={[styles.levelLabel, isDark && styles.levelLabelDark]}>Next Reward: New Cage Theme</Text>
              <Text style={[styles.levelXP, isDark && styles.levelXPDark]}>1500 / 2000 XP</Text>
            </View>
            <View style={[styles.progressBar, isDark && styles.progressBarDark]}>
              <View style={[styles.progressFill, { width: '75%' }]} />
            </View>
          </View>
        </View>

        {/* Weekly Challenges */}
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Weekly Challenges</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.challengesScroll}>
          {CHALLENGES.map((challenge) => (
            <View key={challenge.id} style={[styles.challengeCard, isDark && styles.challengeCardDark]}>
              <View style={styles.challengeContent}>
                <Text style={[styles.challengeTitle, isDark && styles.challengeTitleDark]}>{challenge.title}</Text>
                <View style={styles.xpBadge}>
                  <Ionicons name="star" size={16} color="#FF9800" />
                  <Text style={styles.xpText}>+{challenge.xp} XP</Text>
                </View>
              </View>
              <View style={styles.challengeProgress}>
                <View style={styles.challengeProgressHeader}>
                  <Text style={[styles.progressLabel, isDark && styles.progressLabelDark]}>Progress</Text>
                  <Text style={[styles.progressValue, isDark && styles.progressValueDark]}>
                    {challenge.progress} / {challenge.total}
                  </Text>
                </View>
                <View style={[styles.progressBar, isDark && styles.progressBarDark]}>
                  <View style={[styles.progressFillOrange, { width: `${(challenge.progress / challenge.total) * 100}%` }]} />
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Badges Earned */}
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Badges Earned</Text>
        <View style={styles.badgesGrid}>
          {BADGES.map((badge) => (
            <View key={badge.id} style={[styles.badgeItem, !badge.earned && styles.badgeItemLocked]}>
              <View style={[
                styles.badgeCircle,
                badge.earned ? styles.badgeCircleEarned : (isDark ? styles.badgeCircleLockedDark : styles.badgeCircleLocked)
              ]}>
                <Ionicons 
                  name={badge.icon as any} 
                  size={40} 
                  color={badge.earned ? '#4CAF50' : (isDark ? '#44413E' : '#E0E0E0')} 
                />
              </View>
              <Text style={[
                styles.badgeTitle,
                isDark && styles.badgeTitleDark,
                !badge.earned && styles.badgeTitleLocked
              ]}>
                {badge.title}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f6' },
  containerDark: { backgroundColor: '#151d15' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: Platform.OS === 'ios' ? 50 : 12, paddingBottom: 12 },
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
  settingsButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  scroll: { paddingHorizontal: 16, paddingBottom: 100 },
  pageTitle: { fontSize: 32, fontWeight: '800', color: '#1e293b', marginBottom: 16, letterSpacing: -0.5 },
  pageTitleDark: { color: '#e3e3e3' },
  levelSection: { marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1e293b', marginBottom: 12, marginTop: 8 },
  sectionTitleDark: { color: '#e3e3e3' },
  levelCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  levelCardDark: { backgroundColor: '#1f2821' },
  levelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  levelLabel: { fontSize: 16, fontWeight: '600', color: '#1e293b', flex: 1 },
  levelLabelDark: { color: '#e3e3e3' },
  levelXP: { fontSize: 14, fontWeight: '500', color: '#64748b' },
  levelXPDark: { color: '#94a3b8' },
  progressBar: { height: 10, borderRadius: 5, backgroundColor: '#e2e8f0', overflow: 'hidden' },
  progressBarDark: { backgroundColor: '#334155' },
  progressFill: { height: '100%', backgroundColor: '#4CAF50', borderRadius: 5 },
  progressFillOrange: { height: '100%', backgroundColor: '#FF9800', borderRadius: 5 },
  challengesScroll: { marginBottom: 16 },
  challengeCard: { width: SCREEN_WIDTH - 100, marginRight: 12, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  challengeCardDark: { backgroundColor: '#1f2821' },
  challengeContent: { marginBottom: 16 },
  challengeTitle: { fontSize: 16, fontWeight: '700', color: '#1e293b', marginBottom: 8 },
  challengeTitleDark: { color: '#e3e3e3' },
  xpBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FF9800', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', opacity: 0.15 },
  xpText: { fontSize: 14, fontWeight: '600', color: '#FF9800' },
  challengeProgress: {},
  challengeProgressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  progressLabel: { fontSize: 12, color: '#64748b' },
  progressLabelDark: { color: '#94a3b8' },
  progressValue: { fontSize: 12, color: '#64748b' },
  progressValueDark: { color: '#94a3b8' },
  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginBottom: 24 },
  badgeItem: { width: (SCREEN_WIDTH - 64) / 3, alignItems: 'center' },
  badgeItemLocked: { opacity: 0.4 },
  badgeCircle: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  badgeCircleEarned: { backgroundColor: '#4CAF5010' },
  badgeCircleLocked: { backgroundColor: '#e2e8f0' },
  badgeCircleLockedDark: { backgroundColor: '#334155' },
  badgeTitle: { fontSize: 14, fontWeight: '600', color: '#1e293b', textAlign: 'center' },
  badgeTitleDark: { color: '#e3e3e3' },
  badgeTitleLocked: { opacity: 0.5 },
});
