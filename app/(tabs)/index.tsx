import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallScreen = SCREEN_WIDTH < 380;

export default function HomeScreen() {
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
        {/* Hero Card with Streak */}
        <View style={[styles.heroCard, isDark && styles.heroCardDark]}>
          <Image 
            source={require('../../assets/images/logo-elevage.png')}
            style={[styles.heroImage, { height: undefined, aspectRatio: 16/9 }]}
            resizeMode="contain"
          />
          <View style={styles.heroContent}>
            <Text style={styles.streakText}>🔥 7-day streak!</Text>
            <View style={styles.progressRow}>
              <Text style={[styles.progressLabel, isDark && styles.progressLabelDark]}>Colony Growth</Text>
              <View style={styles.progressRight}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '66%' }]} />
                </View>
                <Text style={[styles.progressValue, isDark && styles.progressValueDark]}>8/12</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Achievement Banner */}
        <View style={[styles.achievementCard, isDark && styles.achievementCardDark]}>
          <View style={styles.achievementLeft}>
            <Text style={styles.achievementTitle}>Today's Achievement!</Text>
            <Text style={[styles.achievementText, isDark && styles.achievementTextDark]}>First Litter Born!</Text>
          </View>
          <Ionicons name="ribbon" size={isSmallScreen ? 32 : 36} color="#4cae4f" />
        </View>

        {/* Tasks Section */}
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Upcoming Tasks</Text>
        
        <TaskCard
          icon="trash-outline"
          title="Clean Cage B4"
          subtitle="Associated with Doe #A1"
          badge="OVERDUE"
          badgeColor="#E53935"
          isDark={isDark}
        />
        <TaskCard
          icon="leaf-outline"
          title="Check Nest Box"
          subtitle="Litter #3 due today"
          badge="TODAY"
          badgeColor="#FB8C00"
          isDark={isDark}
        />
        <TaskCard
          icon="scale-outline"
          title="Weigh Kits"
          subtitle="From Doe #A1"
          badge="Tomorrow"
          badgeColor="#616161"
          isDark={isDark}
        />
        <TaskCard
          icon="flower-outline"
          title="Feed Clover"
          subtitle="Entire colony"
          badge="In 3 days"
          badgeColor="#616161"
          isDark={isDark}
        />
      </ScrollView>
    </View>
  );
}

function TaskCard({ icon, title, subtitle, badge, badgeColor, isDark }: {
  icon: any; title: string; subtitle: string; badge: string; badgeColor: string; isDark: boolean;
}) {
  return (
    <TouchableOpacity activeOpacity={0.7} style={[styles.taskCard, isDark && styles.taskCardDark]}>
      <View style={[styles.taskIndicator, { backgroundColor: badgeColor }]} />
      <View style={[styles.taskIcon, { backgroundColor: badgeColor + '1A' }]}>
        <Ionicons name={icon} size={isSmallScreen ? 20 : 22} color={badgeColor} />
      </View>
      <View style={styles.taskContent}>
        <Text style={[styles.taskTitle, isDark && styles.taskTitleDark]} numberOfLines={1}>{title}</Text>
        <Text style={[styles.taskSubtitle, isDark && styles.taskSubtitleDark]} numberOfLines={1}>{subtitle}</Text>
      </View>
      <Text style={[styles.taskBadge, { color: badgeColor }]}>{badge}</Text>
    </TouchableOpacity>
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
  settingsButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  scroll: { paddingHorizontal: isSmallScreen ? 12 : 16, paddingTop: isSmallScreen ? 12 : 16, paddingBottom: 100 },
  heroCard: { borderRadius: isSmallScreen ? 12 : 16, overflow: 'hidden', backgroundColor: '#fff', marginBottom: isSmallScreen ? 10 : 12, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  heroCardDark: { backgroundColor: '#212821' },
  // Hero image container without background (gradient removed)
  heroImage: { width: '100%' },
  heroContent: { padding: isSmallScreen ? 12 : 16 },
  streakText: { fontSize: isSmallScreen ? 16 : 18, fontWeight: '700', color: '#FF9800', marginBottom: isSmallScreen ? 6 : 8 },
  progressRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  progressLabel: { fontSize: isSmallScreen ? 13 : 14, color: '#616161' },
  progressLabelDark: { color: '#a1a1a1' },
  progressRight: { flexDirection: 'row', alignItems: 'center', gap: isSmallScreen ? 6 : 8 },
  progressBar: { width: isSmallScreen ? 65 : 80, height: isSmallScreen ? 7 : 8, backgroundColor: '#4cae4f30', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#4cae4f', borderRadius: 4 },
  progressValue: { fontSize: isSmallScreen ? 13 : 14, fontWeight: '600', color: '#212121' },
  progressValueDark: { color: '#f0f0f0' },
  achievementCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#4cae4f15', borderRadius: isSmallScreen ? 12 : 16, padding: isSmallScreen ? 12 : 16, marginBottom: isSmallScreen ? 12 : 16, borderWidth: 1, borderColor: '#4cae4f30', elevation: 2 },
  achievementCardDark: { backgroundColor: '#4cae4f20', borderColor: '#4cae4f40' },
  achievementLeft: { flex: 1 },
  achievementTitle: { fontSize: isSmallScreen ? 14 : 16, fontWeight: '700', color: '#4cae4f', marginBottom: 4 },
  achievementText: { fontSize: isSmallScreen ? 13 : 14, color: '#616161' },
  achievementTextDark: { color: '#a1a1a1' },
  sectionTitle: { fontSize: isSmallScreen ? 18 : 22, fontWeight: '700', color: '#212121', marginBottom: isSmallScreen ? 10 : 12, marginTop: isSmallScreen ? 6 : 8 },
  sectionTitleDark: { color: '#f0f0f0' },
  taskCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: isSmallScreen ? 12 : 16, padding: isSmallScreen ? 10 : 12, marginBottom: isSmallScreen ? 10 : 12, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  taskCardDark: { backgroundColor: '#212821' },
  taskIndicator: { width: isSmallScreen ? 3 : 4, height: '100%', borderRadius: 2, marginRight: isSmallScreen ? 10 : 12 },
  taskIcon: { width: isSmallScreen ? 42 : 48, height: isSmallScreen ? 42 : 48, borderRadius: isSmallScreen ? 10 : 12, alignItems: 'center', justifyContent: 'center', marginRight: isSmallScreen ? 10 : 12 },
  taskContent: { flex: 1 },
  taskTitle: { fontSize: isSmallScreen ? 14 : 16, fontWeight: '600', color: '#212121', marginBottom: 2 },
  taskTitleDark: { color: '#f0f0f0' },
  taskSubtitle: { fontSize: isSmallScreen ? 12 : 14, color: '#616161' },
  taskSubtitleDark: { color: '#a1a1a1' },
  taskBadge: { fontSize: isSmallScreen ? 10 : 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginLeft: isSmallScreen ? 4 : 8 },
});
