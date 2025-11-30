import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Notification {
  id: string;
  title: string;
  timestamp: string;
  type: 'urgent' | 'normal' | 'gamification';
  icon: string;
  snoozed?: boolean;
}

const NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Doe Luna is overdue for a checkup',
    timestamp: '5m ago',
    type: 'urgent',
    icon: 'calendar-outline',
  },
  {
    id: '2',
    title: 'Kit #3 is due for weaning tomorrow',
    timestamp: '1h ago',
    type: 'normal',
    icon: 'notifications-outline',
  },
  {
    id: '3',
    title: 'Your 10-day care streak ends in 2 hours!',
    timestamp: '3h ago',
    type: 'gamification',
    icon: 'flame-outline',
  },
  {
    id: '4',
    title: 'Cage cleaning scheduled for today',
    timestamp: 'Yesterday',
    type: 'normal',
    icon: 'construct-outline',
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const { isDark } = useTheme();
  const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS);

  const handleSnooze = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, snoozed: true } : notif
      )
    );
    // Auto-remove after 2 seconds animation
    setTimeout(() => {
      setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
    }, 500);
  };

  const getNotificationIcon = (type: string): string => {
    switch (type) {
      case 'urgent':
        return '#FF9800';
      case 'gamification':
        return '#4CAF50';
      default:
        return '#9CA3AF';
    }
  };

  const getNotificationBackground = (type: string): string => {
    switch (type) {
      case 'urgent':
        return '#FF980010';
      case 'gamification':
        return '#4CAF5010';
      default:
        return isDark ? '#27272A' : '#F3F4F6';
    }
  };

  const getBorderColor = (type: string): string => {
    switch (type) {
      case 'urgent':
        return '#FF9800';
      case 'gamification':
        return '#4CAF50';
      default:
        return 'transparent';
    }
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color={isDark ? '#e3e3e3' : '#1e293b'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>Notifications</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="settings" size={24} color={isDark ? '#e3e3e3' : '#1e293b'} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.notificationsContainer}>
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <View
                key={notif.id}
                style={[
                  styles.notificationCard,
                  isDark && styles.notificationCardDark,
                  {
                    borderLeftColor: getBorderColor(notif.type),
                    backgroundColor: isDark
                      ? styles.notificationCardDark.backgroundColor
                      : '#FFFFFF',
                  },
                ]}
              >
                <View style={styles.notificationContent}>
                  {/* Icon */}
                  <View
                    style={[
                      styles.notificationIcon,
                      {
                        backgroundColor: getNotificationBackground(notif.type),
                      },
                    ]}
                  >
                    <Ionicons
                      name={notif.icon as any}
                      size={24}
                      color={getNotificationIcon(notif.type)}
                    />
                  </View>

                  {/* Text Content */}
                  <View style={styles.textContent}>
                    <Text
                      style={[
                        styles.notificationTitle,
                        isDark && styles.notificationTitleDark,
                      ]}
                      numberOfLines={2}
                    >
                      {notif.title}
                    </Text>
                    <Text
                      style={[
                        styles.notificationTimestamp,
                        isDark && styles.notificationTimestampDark,
                      ]}
                    >
                      {notif.timestamp}
                    </Text>
                  </View>
                </View>

                {/* Snooze Button */}
                <TouchableOpacity
                  style={styles.snoozeButton}
                  onPress={() => handleSnooze(notif.id)}
                >
                  <Text
                    style={[
                      styles.snoozeText,
                      isDark && styles.snoozeTextDark,
                    ]}
                  >
                    Snooze
                  </Text>
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons
                name="notifications-off-outline"
                size={64}
                color={isDark ? '#64748b' : '#cbd5e1'}
              />
              <Text
                style={[
                  styles.emptyStateTitle,
                  isDark && styles.emptyStateTitleDark,
                ]}
              >
                No Notifications
              </Text>
              <Text
                style={[
                  styles.emptyStateSubtitle,
                  isDark && styles.emptyStateSubtitleDark,
                ]}
              >
                You're all caught up!
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f6',
  },
  containerDark: {
    backgroundColor: '#151d15',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
    paddingBottom: 8,
    backgroundColor: '#f6f7f6',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(165, 161, 153, 0.2)',
  },
  headerDark: {
    backgroundColor: '#151d15',
    borderBottomColor: 'rgba(74, 74, 74, 0.2)',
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
    color: '#1e293b',
    flex: 1,
    textAlign: 'center',
  },
  headerTitleDark: {
    color: '#e3e3e3',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 100,
  },
  notificationsContainer: {
    gap: 12,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  notificationCardDark: {
    backgroundColor: '#1e293b',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  notificationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContent: {
    flex: 1,
    justifyContent: 'center',
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
    lineHeight: 20,
  },
  notificationTitleDark: {
    color: '#f1f5f9',
  },
  notificationTimestamp: {
    fontSize: 12,
    color: '#616161',
  },
  notificationTimestampDark: {
    color: '#94a3b8',
  },
  snoozeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  snoozeText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#616161',
  },
  snoozeTextDark: {
    color: '#94a3b8',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateTitleDark: {
    color: '#f1f5f9',
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  emptyStateSubtitleDark: {
    color: '#94a3b8',
  },
});
