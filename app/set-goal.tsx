import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SetGoalScreen() {
  const { isDark } = useTheme();
  const router = useRouter();

  const [goal, setGoal] = useState<GoalValue>('meat_production');

  const finish = () => {
    // TODO: persister le but choisi, puis aller à l'app
    router.replace('/(tabs)');
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* AppBar simple */}
      <View style={styles.appBar}>
        <TouchableOpacity onPress={() => router.back()} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="arrow-back" size={24} color={isDark ? '#EDE7E0' : APP_TEXT} />
        </TouchableOpacity>
        <Text style={[styles.appTitle, isDark && styles.appTitleDark]}>BunnyHub</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Dots */}
      <View style={styles.indicators}>
        <View style={[styles.dot, isDark ? styles.dotDark : styles.dotLight]} />
        <View style={[styles.dot, isDark ? styles.dotDark : styles.dotLight]} />
        <View style={[styles.dot, styles.dotActive]} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, isDark && styles.titleDark]}>What's Your Goal?</Text>
        <Text style={[styles.subtitle, isDark && styles.subtitleDark]}>Select your primary focus. You can always change this later.</Text>

        <View style={styles.cards}>
          <GoalCard
            icon="paw-outline"
            label="Pet Breeding"
            value="pet_breeding"
            selected={goal === 'pet_breeding'}
            onPress={() => setGoal('pet_breeding')}
            isDark={isDark}
          />
          <GoalCard
            icon="fast-food-outline"
            label="Meat Production"
            value="meat_production"
            selected={goal === 'meat_production'}
            onPress={() => setGoal('meat_production')}
            isDark={isDark}
          />
          <GoalCard
            icon="ribbon-outline"
            label="Show Rabbits"
            value="show_rabbits"
            selected={goal === 'show_rabbits'}
            onPress={() => setGoal('show_rabbits')}
            isDark={isDark}
          />
          <GoalCard
            icon="leaf-outline"
            label="Fiber (Angora)"
            value="fiber"
            selected={goal === 'fiber'}
            onPress={() => setGoal('fiber')}
            isDark={isDark}
          />
          <GoalCard
            icon="heart-outline"
            label="Just for Fun / Hobby"
            value="hobby"
            selected={goal === 'hobby'}
            onPress={() => setGoal('hobby')}
            isDark={isDark}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity onPress={finish} activeOpacity={0.85} style={styles.finishBtn}>
          <Text style={styles.finishText}>Finish</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Types
export type GoalValue = 'pet_breeding' | 'meat_production' | 'show_rabbits' | 'fiber' | 'hobby';

function GoalCard({ icon, label, value, selected, onPress, isDark }: {
  icon: any; label: string; value: GoalValue; selected: boolean; onPress: () => void; isDark: boolean;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.card, selected && styles.cardSelected, isDark && styles.cardDark, selected && styles.cardSelectedRing]}
    >
      <View style={styles.cardLeft}>
        <Ionicons name={icon} size={22} color={isDark ? '#D9CFC9' : APP_TEXT + 'B3'} />
        <Text style={[styles.cardLabel, isDark && styles.cardLabelDark]}>{label}</Text>
      </View>
      <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
        {selected && <View style={styles.radioInner} />}
      </View>
    </TouchableOpacity>
  );
}

// Palette inspirée de la maquette
const APP_BG = '#FDFBF6';
const APP_TEXT = '#4E443A';
const APP_ACCENT = '#FF9800';
const APP_NEUTRAL = '#D7CCC8';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: APP_BG },
  containerDark: { backgroundColor: '#151d15' },
  appBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12 },
  appTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700', color: APP_TEXT },
  appTitleDark: { color: '#EDE7E0' },
  indicators: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, paddingVertical: 12 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotLight: { backgroundColor: APP_NEUTRAL },
  dotDark: { backgroundColor: '#665C56' },
  dotActive: { backgroundColor: APP_ACCENT },
  content: { paddingHorizontal: 16, paddingBottom: 16 },
  title: { fontSize: 32, fontWeight: '800', color: APP_TEXT, paddingTop: 12, paddingBottom: 6 },
  titleDark: { color: '#EDE7E0' },
  subtitle: { color: APP_TEXT + 'CC', fontSize: 16 },
  subtitleDark: { color: '#DACFC8' },
  cards: { marginTop: 16, gap: 12 },
  card: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#FFFFFF', borderColor: APP_NEUTRAL, borderWidth: 2, borderRadius: 16, padding: 14,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
  },
  cardDark: { backgroundColor: '#1e221e', borderColor: '#3b3a39' },
  cardSelected: { borderColor: APP_ACCENT },
  cardSelectedRing: { shadowColor: APP_ACCENT, shadowOpacity: 0.25, shadowRadius: 10 },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardLabel: { fontSize: 16, fontWeight: '600', color: APP_TEXT },
  cardLabelDark: { color: '#EDE7E0' },
  radioOuter: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: APP_NEUTRAL, alignItems: 'center', justifyContent: 'center' },
  radioOuterSelected: { borderColor: APP_ACCENT, backgroundColor: '#fff' },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: APP_ACCENT },
  footer: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 20 },
  finishBtn: { height: 56, borderRadius: 16, backgroundColor: APP_ACCENT, alignItems: 'center', justifyContent: 'center' },
  finishText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
