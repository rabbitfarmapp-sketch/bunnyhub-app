import LogEventSheet from '@/components/log-event-sheet';
import WeightGrowthChart from '@/components/weight-growth-chart';
import { useTheme } from '@/contexts/theme-context';
import { getRabbitById, RABBITS } from '@/data/rabbits';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Dimensions, Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallScreen = SCREEN_WIDTH < 380;

const BADGES = [
  { id: '1', title: 'Veteran Doe', subtitle: '5+ Litters', icon: 'trophy', color: '#FBBF24' },
  { id: '2', title: 'First Litter', subtitle: 'Milestone', icon: 'ribbon', color: '#FBBF24' },
  { id: '3', title: 'Healthy Hopper', subtitle: 'Up-to-date', icon: 'shield-checkmark', color: '#64B5F6' },
  { id: '4', title: 'Champion Bloodline', subtitle: 'Pedigree', icon: 'medal', color: '#FBBF24' },
];

const LITTERS = [
  {
    id: '1',
    partner: 'Clover',
    date: 'June 15, 2024',
    status: 'active',
    born: 10,
    live: 8,
    stillborn: 2,
    weaned: 6,
    weights: { birth: '55g', day7: '120g', day21: '250g' },
    kits: [
      { id: 'A', color: '#60a5fa', name: 'Kit BH789-01-A', weight: '255g at Day 21' },
      { id: 'B', color: '#f472b6', name: 'Kit BH789-01-B', weight: '248g at Day 21' },
    ],
    expanded: true,
  },
  {
    id: '2',
    partner: 'Hopper Jr.',
    date: 'August 2, 2024',
    status: 'due',
    daysUntil: 5,
    expanded: false,
  },
  {
    id: '3',
    partner: 'Clover',
    date: 'Jan 1, 2024',
    status: 'archived',
    born: 6,
    live: 6,
    stillborn: 0,
    weaned: 6,
    expanded: false,
  },
];

const HEALTH_RECORDS = [
  {
    id: '1',
    type: 'vaccination',
    title: 'RHDV2 Vaccination',
    description: 'Annual booster shot administered.',
    date: 'Sep 01',
    icon: 'medical',
    color: '#60a5fa',
  },
  {
    id: '2',
    type: 'treatment',
    title: 'Parasite Treatment',
    description: 'Preventative treatment for mites.',
    date: 'Aug 15',
    icon: 'medkit',
    color: '#10b981',
  },
  {
    id: '3',
    type: 'note',
    title: 'Check-up Note',
    description: 'Noticed slight decrease in appetite. Monitoring closely.',
    date: 'Jul 20',
    icon: 'document-text',
    color: '#f59e0b',
  },
  {
    id: '4',
    type: 'vaccination',
    title: 'Initial Vaccination',
    description: 'First dose of RHDV2 vaccine.',
    date: 'Apr 05',
    icon: 'medical',
    color: '#60a5fa',
  },
];

const TREATMENTS = [
  {
    id: '1',
    name: 'Ivermectin',
    type: 'Preventative',
    frequency: 'Every 3 months',
    status: 'pending',
  },
  {
    id: '2',
    name: 'Nail Trim',
    type: 'Maintenance',
    frequency: 'Monthly',
    status: 'pending',
  },
  {
    id: '3',
    name: 'Wormer',
    type: 'Preventative',
    frequency: 'Every 6 months',
    status: 'skipped',
    note: '(Skipped)',
  },
  {
    id: '4',
    name: 'Fly Strike Guard',
    type: 'Seasonal',
    frequency: 'May - Oct',
    status: 'completed',
    note: '(Completed)',
  },
];

// Jeu de données poids vs âge (semaines) complet
const WEIGHT_DATA: { week: number; weightKg: number }[] = [
  { week: 0, weightKg: 0.12 },
  { week: 2, weightKg: 0.30 },
  { week: 4, weightKg: 0.55 },
  { week: 6, weightKg: 0.75 },
  { week: 8, weightKg: 0.95 }, // anomalie négative simulée
  { week: 10, weightKg: 1.20 },
  { week: 12, weightKg: 1.50 },
  { week: 14, weightKg: 1.62 },
  { week: 16, weightKg: 1.78 },
  { week: 18, weightKg: 1.90 },
  { week: 20, weightKg: 2.10 }, // anomalie positive simulée
];

function expectedWeightAt(dataset: { week: number; weightKg: number }[], week: number): number {
  const first = dataset[0];
  const last = dataset[dataset.length - 1];
  const slope = (last.weightKg - first.weightKg) / (last.week - first.week);
  return first.weightKg + slope * (week - first.week);
}

function detectAnomalies(dataset: { week: number; weightKg: number }[]): Array<{ week: number; actual: number; expected: number; deviationPct: number; type: 'drop' | 'gain' }> {
  return dataset.filter(p => {
    const expected = expectedWeightAt(dataset, p.week);
    const deviationPct = ((p.weightKg - expected) / expected) * 100;
    return Math.abs(deviationPct) >= 15;
  }).map(p => {
    const expected = expectedWeightAt(dataset, p.week);
    const deviationPct = ((p.weightKg - expected) / expected) * 100;
    return { week: p.week, actual: p.weightKg, expected, deviationPct, type: deviationPct < 0 ? 'drop' : 'gain' as const };
  });
}

export default function RabbitProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const rabbitId = typeof params.id === 'string' ? params.id : undefined;
  const rabbit = useMemo(() => rabbitId ? getRabbitById(rabbitId) : RABBITS[0], [rabbitId]);
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'overview' | 'pedigree' | 'health' | 'litters'>('overview');
  const [expandedLitters, setExpandedLitters] = useState<{ [key: string]: boolean }>({ '1': true });
  const [healthView, setHealthView] = useState<'records' | 'treatments' | 'growth'>('records');
  const [treatments, setTreatments] = useState(TREATMENTS);
  const growthPeriodOptions = ['All', 'Last 8w', 'First 12w'];
  const [growthPeriodIndex, setGrowthPeriodIndex] = useState(0);
  const growthPeriod = growthPeriodOptions[growthPeriodIndex];
  const [chartScale, setChartScale] = useState(1);
  const [chartOffset, setChartOffset] = useState(0);
  const [logEventVisible, setLogEventVisible] = useState(false);
  const filteredWeightData = useMemo(() => {
    if (growthPeriod === 'All') return WEIGHT_DATA;
    if (growthPeriod === 'Last 8w') {
      const maxWeek = Math.max(...WEIGHT_DATA.map(d => d.week));
      return WEIGHT_DATA.filter(d => d.week >= maxWeek - 8);
    }
    if (growthPeriod === 'First 12w') {
      return WEIGHT_DATA.filter(d => d.week <= 12);
    }
    return WEIGHT_DATA;
  }, [growthPeriod]);
  const anomalies = useMemo(() => detectAnomalies(filteredWeightData), [filteredWeightData]);

  const handleTreatmentAction = (treatmentId: string, action: 'skip' | 'done') => {
    setTreatments(prev => prev.map(treatment => 
      treatment.id === treatmentId 
        ? { ...treatment, status: action === 'skip' ? 'skipped' : 'completed' }
        : treatment
    ));
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color={isDark ? '#e3e3e3' : '#1e293b'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>Bunny Profile</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="ellipsis-vertical" size={24} color={isDark ? '#e3e3e3' : '#1e293b'} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400' }}
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="pencil" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={[styles.rabbitName, isDark && styles.rabbitNameDark]}>{rabbit?.name ?? 'Unknown'}</Text>
          <Text style={[styles.rabbitId, isDark && styles.rabbitIdDark]}>ID: {rabbit ? `BH${rabbit.id.padStart(3,'0')}` : 'N/A'}</Text>
        </View>

        {/* Badges */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.badgesScroll}>
          {BADGES.map((badge) => (
            <View key={badge.id} style={styles.badgeItem}>
              <View style={[styles.badgeIcon, { backgroundColor: badge.color + '20' }]}>
                <Ionicons name={badge.icon as any} size={32} color={badge.color} />
              </View>
              <Text style={[styles.badgeTitle, isDark && styles.badgeTitleDark]}>{badge.title}</Text>
              <Text style={[styles.badgeSubtitle, isDark && styles.badgeSubtitleDark]}>{badge.subtitle}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Tabs */}
        <View style={[styles.tabsContainer, isDark && styles.tabsContainerDark]}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'overview' && styles.tabActive]}
            onPress={() => setActiveTab('overview')}
          >
            <Text style={[styles.tabText, activeTab === 'overview' && styles.tabTextActive]}>Overview</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'pedigree' && styles.tabActive]}
            onPress={() => setActiveTab('pedigree')}
          >
            <Text style={[styles.tabText, activeTab === 'pedigree' && styles.tabTextActive]}>Pedigree</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'health' && styles.tabActive]}
            onPress={() => setActiveTab('health')}
          >
            <Text style={[styles.tabText, activeTab === 'health' && styles.tabTextActive]}>Health</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'litters' && styles.tabActive]}
            onPress={() => setActiveTab('litters')}
          >
            <Text style={[styles.tabText, activeTab === 'litters' && styles.tabTextActive]}>Litters</Text>
          </TouchableOpacity>
        </View>

        {/* Pedigree Tab Content */}
        {activeTab === 'pedigree' && (
          <View style={styles.pedigreeContent}>
            {/* Consanguinity Header */}
            <View style={styles.consanguinityHeader}>
              <View>
                <Text style={[styles.consanguinityLabel, isDark && styles.consanguinityLabelDark]}>Consanguinity</Text>
                <View style={styles.consanguinityRow}>
                  <Text style={[styles.consanguinityValue, isDark && styles.consanguinityValueDark]}>2.5%</Text>
                  <View style={styles.riskBadge}>
                    <View style={styles.riskDot} />
                    <Text style={styles.riskText}>Low Risk</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity style={[styles.shareButton, isDark && styles.shareButtonDark]}>
                <Ionicons name="share-outline" size={20} color={isDark ? '#94a3b8' : '#64748b'} />
              </TouchableOpacity>
            </View>

            {/* Pedigree Tree */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pedigreeScroll}>
              <View style={styles.pedigreeTree}>
                {/* Generation 0 - Current Rabbit */}
                <View style={styles.generation}>
                  <View style={[styles.pedigreeCard, styles.pedigreeCardLarge, isDark && styles.pedigreeCardDark]}>
                    <Text style={[styles.pedigreeNameLarge, isDark && styles.pedigreeNameLargeDark]}>{rabbit?.name}</Text>
                    <Text style={[styles.pedigreeId, isDark && styles.pedigreeIdDark]}>BH{rabbit?.id.padStart(3,'0')}</Text>
                    <Text style={[styles.pedigreeGeneration, isDark && styles.pedigreeGenerationDark]}>(G0)</Text>
                  </View>
                </View>

                {/* Generation 1 - Parents */}
                <View style={styles.generation}>
                  <View style={[styles.pedigreeCard, styles.pedigreeCardMedium, isDark && styles.pedigreeCardDark]}>
                    <Text style={[styles.pedigreeNameMedium, isDark && styles.pedigreeNameMediumDark]}>{rabbit?.parents?.sire ?? 'Unknown'}</Text>
                    <Text style={[styles.pedigreeRole, isDark && styles.pedigreeRoleDark]}>Sire (G1)</Text>
                  </View>
                  <View style={[styles.pedigreeCard, styles.pedigreeCardMedium, isDark && styles.pedigreeCardDark, { marginTop: 16 }]}>
                    <Text style={[styles.pedigreeNameMedium, isDark && styles.pedigreeNameMediumDark]}>{rabbit?.parents?.dam ?? 'Unknown'}</Text>
                    <Text style={[styles.pedigreeRole, isDark && styles.pedigreeRoleDark]}>Dam (G1)</Text>
                  </View>
                </View>

                {/* Generation 2 - Grandparents */}
                <View style={styles.generation}>
                  <View style={[styles.pedigreeCard, styles.pedigreeCardSmall, isDark && styles.pedigreeCardDark]}>
                    <Text style={[styles.pedigreeNameSmall, isDark && styles.pedigreeNameSmallDark]}>Bugs</Text>
                    <Text style={[styles.pedigreeRoleSmall, isDark && styles.pedigreeRoleSmallDark]}>Sire (G2)</Text>
                  </View>
                  <View style={[styles.pedigreeCard, styles.pedigreeCardSmall, isDark && styles.pedigreeCardDark, { marginTop: 8 }]}>
                    <Text style={[styles.pedigreeNameSmall, isDark && styles.pedigreeNameSmallDark]}>Lola</Text>
                    <Text style={[styles.pedigreeRoleSmall, isDark && styles.pedigreeRoleSmallDark]}>Dam (G2)</Text>
                  </View>
                  <View style={[styles.pedigreeCard, styles.pedigreeCardSmall, isDark && styles.pedigreeCardDark, { marginTop: 8 }]}>
                    <Text style={[styles.pedigreeNameSmall, isDark && styles.pedigreeNameSmallDark]}>Clover</Text>
                    <Text style={[styles.pedigreeRoleSmall, isDark && styles.pedigreeRoleSmallDark]}>Sire (G2)</Text>
                  </View>
                  <View style={[styles.pedigreeCard, styles.pedigreeCardSmall, isDark && styles.pedigreeCardDark, { marginTop: 8 }]}>
                    <Text style={[styles.pedigreeNameSmall, isDark && styles.pedigreeNameSmallDark]}>Hazel</Text>
                    <Text style={[styles.pedigreeRoleSmall, isDark && styles.pedigreeRoleSmallDark]}>Dam (G2)</Text>
                  </View>
                </View>

                {/* Generation 3 - Great-grandparents */}
                <View style={styles.generation}>
                  {['Peter', 'Flopsy', 'Mopsy', 'Cottontail', 'Benjamin', 'Lily', 'Nutkin', 'Twinkleberry'].map((name, index) => (
                    <View 
                      key={index} 
                      style={[
                        styles.pedigreeCard, 
                        styles.pedigreeCardTiny, 
                        isDark && styles.pedigreeCardDark,
                        index > 0 && { marginTop: 4 }
                      ]}
                    >
                      <Text style={[styles.pedigreeNameTiny, isDark && styles.pedigreeNameTinyDark]} numberOfLines={1}>{name}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </ScrollView>
          </View>
        )}

        {/* Health Tab Content */}
        {activeTab === 'health' && (
          <View style={styles.healthContent}>
            {/* Records/Treatments/Growth Toggle */}
            <View style={[styles.healthToggle, isDark && styles.healthToggleDark]}>
              <TouchableOpacity
                style={[
                  styles.healthToggleButton,
                  healthView === 'records' && styles.healthToggleButtonActive,
                  healthView === 'records' && isDark && styles.healthToggleButtonActiveDark,
                ]}
                onPress={() => setHealthView('records')}
              >
                <Text style={[
                  styles.healthToggleText,
                  healthView === 'records' && styles.healthToggleTextActive,
                  healthView === 'records' && isDark && styles.healthToggleTextActiveDark,
                ]}>Records</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.healthToggleButton,
                  healthView === 'treatments' && styles.healthToggleButtonActive,
                  healthView === 'treatments' && isDark && styles.healthToggleButtonActiveDark,
                ]}
                onPress={() => setHealthView('treatments')}
              >
                <Text style={[
                  styles.healthToggleText,
                  healthView === 'treatments' && styles.healthToggleTextActive,
                  healthView === 'treatments' && isDark && styles.healthToggleTextActiveDark,
                ]}>Treatments</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.healthToggleButton,
                  healthView === 'growth' && styles.healthToggleButtonActive,
                  healthView === 'growth' && isDark && styles.healthToggleButtonActiveDark,
                ]}
                onPress={() => setHealthView('growth')}
              >
                <Text style={[
                  styles.healthToggleText,
                  healthView === 'growth' && styles.healthToggleTextActive,
                  healthView === 'growth' && isDark && styles.healthToggleTextActiveDark,
                ]}>Growth</Text>
              </TouchableOpacity>
            </View>

            {/* Records Timeline */}
            {healthView === 'records' && (
              <View style={styles.timelineContainer}>
                {HEALTH_RECORDS.map((record, index) => (
                  <View key={record.id} style={styles.timelineItem}>
                    {/* Timeline Line */}
                    {index < HEALTH_RECORDS.length - 1 && (
                      <View style={[styles.timelineLine, isDark && styles.timelineLineDark]} />
                    )}

                    {/* Icon and Date */}
                    <View style={styles.timelineLeft}>
                      <View style={[
                        styles.timelineIcon,
                        { backgroundColor: record.color + '20' },
                        isDark && styles.timelineIconDark,
                      ]}>
                        <Ionicons
                          name={record.icon as any}
                          size={20}
                          color={record.color}
                        />
                      </View>
                      <Text style={[styles.timelineDate, isDark && styles.timelineDateDark]}>{record.date}</Text>
                    </View>

                    {/* Content Card */}
                    <View style={[styles.timelineCard, isDark && styles.timelineCardDark]}>
                      <Text style={[styles.timelineTitle, isDark && styles.timelineTitleDark]}>{record.title}</Text>
                      <Text style={[styles.timelineDescription, isDark && styles.timelineDescriptionDark]}>{record.description}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* Treatments View */}
            {healthView === 'treatments' && (
              <View style={styles.treatmentsContainer}>
                {treatments.map((treatment) => (
                  <View
                    key={treatment.id}
                    style={[
                      styles.treatmentCard,
                      isDark && styles.treatmentCardDark,
                      treatment.status !== 'pending' && styles.treatmentCardCompleted,
                      treatment.status !== 'pending' && isDark && styles.treatmentCardCompletedDark,
                    ]}
                  >
                    <View style={styles.treatmentInfo}>
                      <Text style={[
                        styles.treatmentName,
                        isDark && styles.treatmentNameDark,
                        treatment.status !== 'pending' && styles.treatmentNameCompleted,
                      ]}>
                        {treatment.name}
                      </Text>
                      <Text style={[styles.treatmentDetails, isDark && styles.treatmentDetailsDark]}>
                        {treatment.type} | {treatment.frequency} {treatment.note || ''}
                      </Text>
                    </View>
                    <View style={styles.treatmentActions}>
                      <TouchableOpacity
                        style={[
                          styles.treatmentActionButton,
                          styles.treatmentSkipButton,
                          isDark && styles.treatmentSkipButtonDark,
                          treatment.status === 'skipped' && styles.treatmentSkipButtonActive,
                        ]}
                        onPress={() => handleTreatmentAction(treatment.id, 'skip')}
                      >
                        <Ionicons
                          name="close"
                          size={20}
                          color={treatment.status === 'skipped' ? '#ef4444' : (isDark ? '#94a3b8' : '#64748b')}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[
                          styles.treatmentActionButton,
                          styles.treatmentDoneButton,
                          isDark && styles.treatmentDoneButtonDark,
                          treatment.status === 'completed' && styles.treatmentDoneButtonActive,
                        ]}
                        onPress={() => handleTreatmentAction(treatment.id, 'done')}
                      >
                        <Ionicons
                          name="checkmark"
                          size={20}
                          color={treatment.status === 'completed' ? '#10b981' : (isDark ? '#94a3b8' : '#64748b')}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* Growth View */}
            {healthView === 'growth' && (
              <View style={styles.growthView}>
                {/* Period Selector */}
                <TouchableOpacity
                  style={[styles.periodSelector, isDark && styles.periodSelectorDark]}
                  onPress={() => setGrowthPeriodIndex(i => (i + 1) % growthPeriodOptions.length)}
                >
                  <Ionicons name="calendar-outline" size={18} color={isDark ? '#e2e8f0' : '#334155'} />
                  <Text style={[styles.periodText, isDark && styles.periodTextDark]}>{growthPeriod}</Text>
                  <Ionicons name="chevron-down" size={18} color={isDark ? '#64748b' : '#94a3b8'} style={{ marginLeft: 'auto' }} />
                </TouchableOpacity>

                {/* Weight Chart Amélioré */}
                <View style={[styles.chartCard, isDark && styles.chartCardDark]}>
                  <View style={styles.chartHeader}>
                    <View>
                      <Text style={[styles.chartTitleLabel, isDark && styles.chartTitleLabelDark]}>Weight vs Age</Text>
                      <Text style={[styles.chartValue, isDark && styles.chartValueDark]}>{filteredWeightData[filteredWeightData.length - 1].weightKg.toFixed(2)} kg</Text>
                      <Text style={[styles.chartScale, isDark && styles.chartScaleDark]}>Scale {chartScale.toFixed(2)}</Text>
                    </View>
                    <View style={styles.chartZoomButtons}>
                      <TouchableOpacity style={[styles.zoomButton, isDark && styles.zoomButtonDark]} onPress={() => setChartScale(s => Math.min(3, s + 0.25))}>
                        <Ionicons name="add" size={20} color={isDark ? '#94a3b8' : '#64748b'} />
                      </TouchableOpacity>
                      <TouchableOpacity style={[styles.zoomButton, isDark && styles.zoomButtonDark]} onPress={() => setChartScale(s => Math.max(1, s - 0.25))}>
                        <Ionicons name="remove" size={20} color={isDark ? '#94a3b8' : '#64748b'} />
                      </TouchableOpacity>
                      <TouchableOpacity style={[styles.zoomButton, isDark && styles.zoomButtonDark]} onPress={() => {/* TODO: export logic (view-shot) */}}>
                        <Ionicons name="download" size={20} color={isDark ? '#94a3b8' : '#64748b'} />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <WeightGrowthChart
                    data={filteredWeightData}
                    anomalies={anomalies}
                    height={190}
                    onScaleChange={setChartScale}
                    onOffsetChange={setChartOffset}
                  />
                  <View style={styles.xAxisLabels}> 
                    {filteredWeightData.map(pt => (
                      <Text key={pt.week} style={[styles.axisLabel, isDark && styles.axisLabelDark]}>{pt.week}w</Text>
                    ))}
                  </View>
                </View>

                {/* Recent Anomalies dynamiques */}
                <View style={[styles.anomaliesCard, isDark && styles.anomaliesCardDark]}>
                  <Text style={[styles.anomaliesTitle, isDark && styles.anomaliesTitleDark]}>Recent Anomalies</Text>
                  <View style={styles.anomaliesList}>
                    {anomalies.map(a => (
                      <View key={a.week} style={styles.anomalyItem}>
                        <View style={a.type === 'drop' ? styles.anomalyIconWarning : styles.anomalyIconInfo}>
                          <Ionicons name={a.type === 'drop' ? 'warning' : 'information-circle'} size={24} color={a.type === 'drop' ? '#FF9800' : '#64B5F6'} />
                        </View>
                        <View style={styles.anomalyInfo}>
                          <Text style={[styles.anomalyName, isDark && styles.anomalyNameDark]}>{a.type === 'drop' ? 'Weight Drop' : 'Above Avg Gain'}</Text>
                          <Text style={[styles.anomalyDescription, isDark && styles.anomalyDescriptionDark]}>
                            {Math.abs(a.deviationPct).toFixed(0)}% {a.type === 'drop' ? 'below' : 'above'} trend at {a.week}w
                          </Text>
                        </View>
                        <Text style={[styles.anomalyTime, isDark && styles.anomalyTimeDark]}>{a.week}w</Text>
                      </View>
                    ))}
                    {anomalies?.length === 0 && (
                      <Text style={[styles.anomalyMessage, isDark && styles.anomalyMessageDark]}>No anomalies detected.</Text>
                    )}
                  </View>
                </View>
              </View>
            )}

            {/* Add Health Record FAB */}
            <TouchableOpacity 
              style={styles.addHealthFab}
              onPress={() => setLogEventVisible(true)}
            >
              <Ionicons name="add" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        )}

        {/* Litters Tab Content */}
        {activeTab === 'litters' && (
          <View style={styles.littersContent}>
            {LITTERS.map((litter) => {
              const isExpanded = expandedLitters[litter.id];
              return (
                <View key={litter.id} style={[
                  styles.litterCard,
                  isDark && styles.litterCardDark,
                  litter.status === 'archived' && styles.litterCardArchived
                ]}>
                  {/* Litter Header */}
                  <TouchableOpacity
                    style={styles.litterHeader}
                    onPress={() => setExpandedLitters(prev => ({ ...prev, [litter.id]: !prev[litter.id] }))}
                  >
                    <View style={styles.litterHeaderInfo}>
                      <Text style={[styles.litterPartner, isDark && styles.litterPartnerDark]}>
                        {rabbit?.name} & {litter.partner}
                      </Text>
                      <Text style={[styles.litterDate, isDark && styles.litterDateDark]}>
                        {litter.status === 'due' ? 'Due ' : 'Born '}{litter.date}
                      </Text>
                    </View>
                    <Ionicons
                      name={isExpanded ? 'chevron-up' : 'chevron-down'}
                      size={24}
                      color={isDark ? '#94a3b8' : '#64748b'}
                    />
                  </TouchableOpacity>

                  {/* Litter Stats */}
                  <View style={styles.litterStats}>
                    {litter.status === 'due' ? (
                      <View style={styles.litterStatItem}>
                        <Ionicons name="hourglass-outline" size={16} color="#f59e0b" />
                        <Text style={[styles.litterStatText, isDark && styles.litterStatTextDark]}>
                          In {litter.daysUntil} days
                        </Text>
                      </View>
                    ) : (
                      <>
                        <View style={styles.litterStatItem}>
                          <Ionicons name="checkmark-circle" size={16} color="#22c55e" />
                          <Text style={[styles.litterStatText, isDark && styles.litterStatTextDark]}>
                            {litter.live}/{litter.born} live
                          </Text>
                        </View>
                        <View style={styles.litterStatItem}>
                          <Ionicons name="school-outline" size={16} color="#4cae4f" />
                          <Text style={[styles.litterStatText, isDark && styles.litterStatTextDark]}>
                            {litter.weaned} weaned
                          </Text>
                        </View>
                        {litter.status === 'archived' && (
                          <View style={[styles.litterStatItem, { marginLeft: 'auto' }]}>
                            <Ionicons name="archive-outline" size={14} color={isDark ? '#64748b' : '#94a3b8'} />
                            <Text style={[styles.litterArchivedText, isDark && styles.litterArchivedTextDark]}>Archived</Text>
                          </View>
                        )}
                      </>
                    )}
                  </View>

                  {/* Expanded Content */}
                  {isExpanded && litter.status === 'active' && (
                    <View style={[styles.litterExpanded, isDark && styles.litterExpandedDark]}>
                      {/* Birth Stats */}
                      <View style={styles.litterSection}>
                        <Text style={[styles.litterSectionTitle, isDark && styles.litterSectionTitleDark]}>Birth Stats</Text>
                        <View style={styles.litterStatsGrid}>
                          <View style={[styles.litterStatBox, isDark && styles.litterStatBoxDark]}>
                            <Text style={[styles.litterStatBoxValue, isDark && styles.litterStatBoxValueDark]}>{litter.born}</Text>
                            <Text style={[styles.litterStatBoxLabel, isDark && styles.litterStatBoxLabelDark]}>Born</Text>
                          </View>
                          <View style={[styles.litterStatBox, isDark && styles.litterStatBoxDark]}>
                            <Text style={[styles.litterStatBoxValue, styles.litterStatBoxValueGreen]}>{litter.live}</Text>
                            <Text style={[styles.litterStatBoxLabel, isDark && styles.litterStatBoxLabelDark]}>Live</Text>
                          </View>
                          <View style={[styles.litterStatBox, isDark && styles.litterStatBoxDark]}>
                            <Text style={[styles.litterStatBoxValue, styles.litterStatBoxValueRed]}>{litter.stillborn}</Text>
                            <Text style={[styles.litterStatBoxLabel, isDark && styles.litterStatBoxLabelDark]}>Stillborn</Text>
                          </View>
                        </View>
                      </View>

                      {/* Average Weight */}
                      {litter.status === 'active' && litter.weights && (
                      <View style={styles.litterSection}>
                        <Text style={[styles.litterSectionTitle, isDark && styles.litterSectionTitleDark]}>Average Weight</Text>
                        <View style={styles.litterStatsGrid}>
                          <View style={[styles.litterStatBox, isDark && styles.litterStatBoxDark]}>
                            <Text style={[styles.litterWeightValue, isDark && styles.litterWeightValueDark]}>{litter.weights.birth}</Text>
                            <Text style={[styles.litterStatBoxLabel, isDark && styles.litterStatBoxLabelDark]}>at Birth</Text>
                          </View>
                          <View style={[styles.litterStatBox, isDark && styles.litterStatBoxDark]}>
                            <Text style={[styles.litterWeightValue, isDark && styles.litterWeightValueDark]}>{litter.weights.day7}</Text>
                            <Text style={[styles.litterStatBoxLabel, isDark && styles.litterStatBoxLabelDark]}>Day 7</Text>
                          </View>
                          <View style={[styles.litterStatBox, isDark && styles.litterStatBoxDark]}>
                            <Text style={[styles.litterWeightValue, isDark && styles.litterWeightValueDark]}>{litter.weights.day21}</Text>
                            <Text style={[styles.litterStatBoxLabel, isDark && styles.litterStatBoxLabelDark]}>Day 21</Text>
                          </View>
                        </View>
                      </View>
                      )}

                      {/* Individual Kits */}
                      {litter.status === 'active' && litter.kits && (
                      <View style={styles.litterSection}>
                        <Text style={[styles.litterSectionTitle, isDark && styles.litterSectionTitleDark]}>Individual Kits ({litter.kits.length})</Text>
                        <View style={styles.kitsContainer}>
                          {litter.kits.map((kit) => (
                            <TouchableOpacity key={kit.id} style={[styles.kitCard, isDark && styles.kitCardDark]}>
                              <View style={styles.kitInfo}>
                                <View style={[styles.kitColorDot, { backgroundColor: kit.color }]} />
                                <View style={styles.kitDetails}>
                                  <Text style={[styles.kitName, isDark && styles.kitNameDark]}>{kit.name}</Text>
                                  <Text style={[styles.kitWeight, isDark && styles.kitWeightDark]}>{kit.weight}</Text>
                                </View>
                              </View>
                              <Ionicons name="chevron-forward" size={20} color={isDark ? '#64748b' : '#94a3b8'} />
                            </TouchableOpacity>
                          ))}
                        </View>
                      </View>
                      )}

                      {/* Action Buttons */}
                      <View style={[styles.litterActions, isDark && styles.litterActionsDark]}>
                        <TouchableOpacity style={styles.litterActionButton}>
                          <Ionicons name="pencil-outline" size={16} color="#4cae4f" />
                          <Text style={styles.litterActionText}>Edit</Text>
                        </TouchableOpacity>
                        <View style={[styles.litterActionDivider, isDark && styles.litterActionDividerDark]} />
                        <TouchableOpacity style={styles.litterActionButton}>
                          <Ionicons name="school-outline" size={16} color="#4cae4f" />
                          <Text style={styles.litterActionText}>Mark All Weaned</Text>
                        </TouchableOpacity>
                        <View style={[styles.litterActionDivider, isDark && styles.litterActionDividerDark]} />
                        <TouchableOpacity style={styles.litterActionButton}>
                          <Ionicons name="archive-outline" size={16} color={isDark ? '#94a3b8' : '#64748b'} />
                          <Text style={[styles.litterActionTextArchive, isDark && styles.litterActionTextArchiveDark]}>Archive</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </View>
              );
            })}

            {/* Add Litter FAB */}
            <TouchableOpacity style={styles.addLitterFab}>
              <Ionicons name="add" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        )}

        {/* Overview Tab Content */}
        {activeTab === 'overview' && (
          <>
            <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Health Status</Text>

        {/* Vaccination Card */}
        <View style={[styles.card, isDark && styles.cardDark]}>
          <View style={styles.cardRow}>
            <View>
              <Text style={[styles.cardLabel, isDark && styles.cardLabelDark]}>Vaccination</Text>
              <Text style={[styles.cardValue, isDark && styles.cardValueDark]}>RHDV2</Text>
            </View>
            <View style={styles.cardRight}>
              <Text style={[styles.cardLabel, isDark && styles.cardLabelDark]}>Next due</Text>
              <Text style={styles.cardDueDate}>14 Days</Text>
            </View>
          </View>
          <View style={[styles.progressBar, isDark && styles.progressBarDark]}>
            <View style={[styles.progressFillBlue, { width: '85%' }]} />
          </View>
        </View>

        {/* Weight Evolution Card */}
        <View style={[styles.card, isDark && styles.cardDark]}>
          <View style={styles.weightHeader}>
            <Text style={[styles.cardLabel, isDark && styles.cardLabelDark]}>Weight Evolution</Text>
            <View style={styles.weightValues}>
              <Text style={[styles.weightMain, isDark && styles.weightMainDark]}>2.1 kg</Text>
              <View style={styles.weightChange}>
                <Ionicons name="arrow-up" size={14} color="#4cae4f" />
                <Text style={styles.weightChangeText}>0.2 kg</Text>
              </View>
            </View>
          </View>
          <View style={styles.chartContainer}>
            <View style={styles.chartPlaceholder}>
              <Text style={[styles.chartText, isDark && styles.chartTextDark]}>Weight Chart</Text>
            </View>
          </View>
          <View style={styles.chartLabels}>
            <Text style={[styles.chartLabel, isDark && styles.chartLabelDark]}>6 wks ago</Text>
            <Text style={[styles.chartLabel, isDark && styles.chartLabelDark]}>Today</Text>
          </View>
        </View>

        {/* Details List */}
        <View style={styles.detailsList}>
          <View style={[styles.detailRow, isDark && styles.detailRowDark]}>
            <Text style={[styles.detailLabel, isDark && styles.detailLabelDark]}>Breed</Text>
            <Text style={[styles.detailValue, isDark && styles.detailValueDark]}>{rabbit?.breed}</Text>
          </View>
          <View style={[styles.detailRow, isDark && styles.detailRowDark]}>
            <Text style={[styles.detailLabel, isDark && styles.detailLabelDark]}>Sex</Text>
            <Text style={[styles.detailValue, isDark && styles.detailValueDark]}>{rabbit?.sex ?? '—'}</Text>
          </View>
          <View style={[styles.detailRow, isDark && styles.detailRowDark]}>
            <Text style={[styles.detailLabel, isDark && styles.detailLabelDark]}>Date of Birth</Text>
            <Text style={[styles.detailValue, isDark && styles.detailValueDark]}>{rabbit?.dob ?? '—'}</Text>
          </View>
          <View style={[styles.detailRow, isDark && styles.detailRowDark]}>
            <Text style={[styles.detailLabel, isDark && styles.detailLabelDark]}>Color</Text>
            <Text style={[styles.detailValue, isDark && styles.detailValueDark]}>{rabbit?.color ?? '—'}</Text>
          </View>
          <View style={[styles.detailRow, isDark && styles.detailRowDark]}>
            <Text style={[styles.detailLabel, isDark && styles.detailLabelDark]}>Status</Text>
            <View style={styles.statusContainer}>
              <View style={styles.statusDot} />
              <Text style={[styles.detailValue, isDark && styles.detailValueDark]}>{rabbit?.status}</Text>
            </View>
          </View>
          <View style={[styles.detailRow, styles.detailRowLast, isDark && styles.detailRowDark]}>
            <Text style={[styles.detailLabel, isDark && styles.detailLabelDark]}>Parents</Text>
            <View style={styles.parentsContainer}>
              <Text style={styles.parentLink}>Sire: {rabbit?.parents?.sire ?? '—'}</Text>
              <Text style={styles.parentLink}>Dam: {rabbit?.parents?.dam ?? '—'}</Text>
            </View>
          </View>
        </View>
          </>
        )}
      </ScrollView>

      {/* Log Event Bottom Sheet */}
      <LogEventSheet
        visible={logEventVisible}
        onClose={() => setLogEventVisible(false)}
        onSelectEvent={(eventType) => {
          console.log('Selected event type:', eventType);
          if (eventType === 'note') {
            router.push({
              pathname: '/log-note',
              params: { rabbitName: rabbit?.name || 'Unknown' }
            });
          } else if (eventType === 'treatment') {
            router.push({
              pathname: '/log-treatment',
              params: { rabbitId: rabbit?.id || '' }
            });
          } else if (eventType === 'vaccination') {
            router.push({
              pathname: '/log-vaccination',
              params: { rabbitId: rabbit?.id || '' }
            });
          } else if (eventType === 'weight') {
            router.push({
              pathname: '/log-weight',
              params: { rabbitId: rabbit?.id || '' }
            });
          }
        }}
        rabbitName={rabbit?.name}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f6' },
  containerDark: { backgroundColor: '#151d15' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: Platform.OS === 'ios' ? 50 : 12, paddingBottom: 8, backgroundColor: '#f6f7f6' },
  headerDark: { backgroundColor: '#151d15' },
  headerButton: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1e293b', flex: 1, textAlign: 'center' },
  headerTitleDark: { color: '#e3e3e3' },
  scroll: { paddingBottom: 120 },
  profileHeader: { alignItems: 'center', paddingVertical: 24 },
  avatarContainer: { position: 'relative', marginBottom: 16 },
  avatar: { width: 128, height: 128, borderRadius: 64, backgroundColor: '#e0e0e0' },
  editButton: { position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: 16, backgroundColor: '#4cae4f', alignItems: 'center', justifyContent: 'center' },
  rabbitName: { fontSize: 22, fontWeight: '700', color: '#1e293b', marginBottom: 4 },
  rabbitNameDark: { color: '#f1f5f9' },
  rabbitId: { fontSize: 16, color: '#64748b' },
  rabbitIdDark: { color: '#94a3b8' },
  badgesScroll: { paddingHorizontal: 16, marginBottom: 16 },
  badgeItem: { alignItems: 'center', marginRight: 16, width: 100 },
  badgeIcon: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  badgeTitle: { fontSize: 13, fontWeight: '600', color: '#1e293b', textAlign: 'center', marginBottom: 2 },
  badgeTitleDark: { color: '#f1f5f9' },
  badgeSubtitle: { fontSize: 11, color: '#64748b', textAlign: 'center' },
  badgeSubtitleDark: { color: '#94a3b8' },
  tabsContainer: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#e2e8f0', marginBottom: 16 },
  tabsContainerDark: { borderBottomColor: '#334155' },
  tab: { flex: 1, paddingVertical: 16, alignItems: 'center', borderBottomWidth: 3, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: '#4cae4f' },
  tabText: { fontSize: 14, fontWeight: '700', color: '#64748b' },
  tabTextActive: { color: '#1e293b' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1e293b', paddingHorizontal: 16, marginBottom: 12 },
  sectionTitleDark: { color: '#f1f5f9' },
  card: { marginHorizontal: 16, marginBottom: 16, backgroundColor: '#fff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#e2e8f0', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  cardDark: { backgroundColor: '#1e293b', borderColor: '#334155' },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  cardLabel: { fontSize: 14, color: '#64748b', marginBottom: 4 },
  cardLabelDark: { color: '#94a3b8' },
  cardValue: { fontSize: 16, fontWeight: '600', color: '#1e293b' },
  cardValueDark: { color: '#f1f5f9' },
  cardRight: { alignItems: 'flex-end' },
  cardDueDate: { fontSize: 16, fontWeight: '600', color: '#64B5F6' },
  progressBar: { height: 8, borderRadius: 4, backgroundColor: '#e2e8f0', overflow: 'hidden' },
  progressBarDark: { backgroundColor: '#334155' },
  progressFillBlue: { height: '100%', backgroundColor: '#64B5F6', borderRadius: 4 },
  weightHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  weightValues: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  weightMain: { fontSize: 20, fontWeight: '700', color: '#1e293b' },
  weightMainDark: { color: '#f1f5f9' },
  weightChange: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  weightChangeText: { fontSize: 12, fontWeight: '600', color: '#4cae4f' },
  chartContainer: { height: 96, marginBottom: 8 },
  chartPlaceholder: { flex: 1, backgroundColor: '#4cae4f20', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  chartText: { fontSize: 14, color: '#4cae4f' },
  chartTextDark: { color: '#6dd870' },
  chartLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  chartLabel: { fontSize: 12, color: '#94a3b8' },
  chartLabelDark: { color: '#64748b' },
  detailsList: { paddingHorizontal: 16 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#e2e8f0' },
  detailRowDark: { borderTopColor: '#334155' },
  detailRowLast: { borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  detailLabel: { fontSize: 14, color: '#64748b', width: '30%' },
  detailLabelDark: { color: '#94a3b8' },
  detailValue: { fontSize: 14, fontWeight: '600', color: '#1e293b', textAlign: 'right' },
  detailValueDark: { color: '#f1f5f9' },
  statusContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4cae4f' },
  parentsContainer: { alignItems: 'flex-end', gap: 4 },
  parentLink: { fontSize: 14, fontWeight: '600', color: '#4cae4f' },
  // Pedigree styles
  pedigreeContent: { paddingHorizontal: 16, paddingBottom: 16 },
  consanguinityHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  consanguinityLabel: { fontSize: 14, color: '#64748b', marginBottom: 8 },
  consanguinityLabelDark: { color: '#94a3b8' },
  consanguinityRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  consanguinityValue: { fontSize: 20, fontWeight: '700', color: '#1e293b' },
  consanguinityValueDark: { color: '#f1f5f9' },
  riskBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#dcfce7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  riskDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4cae4f' },
  riskText: { fontSize: 12, fontWeight: '600', color: '#16a34a' },
  shareButton: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#f1f5f9', alignItems: 'center', justifyContent: 'center' },
  shareButtonDark: { backgroundColor: '#1e293b' },
  pedigreeScroll: { marginHorizontal: -16, paddingHorizontal: 16, paddingBottom: 8 },
  pedigreeTree: { flexDirection: 'row', gap: 12, minWidth: 700 },
  generation: { flexDirection: 'column', justifyContent: 'center', gap: 8 },
  pedigreeCard: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 16, padding: 12, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  pedigreeCardDark: { backgroundColor: '#1e293b', borderColor: '#334155' },
  pedigreeCardLarge: { width: 120, paddingVertical: 16, borderRadius: 20, borderWidth: 2, borderColor: '#4cae4f' },
  pedigreeCardMedium: { width: 120, paddingVertical: 10 },
  pedigreeCardSmall: { width: 120, paddingVertical: 8, borderRadius: 12 },
  pedigreeCardTiny: { width: 110, paddingVertical: 4, borderRadius: 8, backgroundColor: '#f8fafc' },
  pedigreeNameLarge: { fontSize: 16, fontWeight: '700', color: '#4cae4f', textAlign: 'center', marginBottom: 4 },
  pedigreeNameLargeDark: { color: '#6dd870' },
  pedigreeId: { fontSize: 12, color: '#64748b', textAlign: 'center', marginBottom: 4 },
  pedigreeIdDark: { color: '#94a3b8' },
  pedigreeGeneration: { fontSize: 11, color: '#94a3b8', textAlign: 'center' },
  pedigreeGenerationDark: { color: '#64748b' },
  pedigreeNameMedium: { fontSize: 14, fontWeight: '600', color: '#1e293b', textAlign: 'center', marginBottom: 4 },
  pedigreeNameMediumDark: { color: '#f1f5f9' },
  pedigreeRole: { fontSize: 12, color: '#64748b', textAlign: 'center' },
  pedigreeRoleDark: { color: '#94a3b8' },
  pedigreeNameSmall: { fontSize: 13, fontWeight: '600', color: '#334155', textAlign: 'center', marginBottom: 2 },
  pedigreeNameSmallDark: { color: '#e2e8f0' },
  pedigreeRoleSmall: { fontSize: 11, color: '#94a3b8', textAlign: 'center' },
  pedigreeRoleSmallDark: { color: '#64748b' },
  pedigreeNameTiny: { fontSize: 10, fontWeight: '500', color: '#64748b', textAlign: 'center' },
  pedigreeNameTinyDark: { color: '#94a3b8' },
  // Health styles
  healthContent: { paddingHorizontal: 16, paddingBottom: 80 },
  healthToggle: { flexDirection: 'row', backgroundColor: '#e2e8f0', borderRadius: 12, padding: 4, marginBottom: 16 },
  healthToggleDark: { backgroundColor: '#1e293b' },
  healthToggleButton: { flex: 1, borderRadius: 8, paddingVertical: 6, paddingHorizontal: 12, alignItems: 'center' },
  healthToggleButtonActive: { backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  healthToggleButtonActiveDark: { backgroundColor: '#334155' },
  healthToggleText: { fontSize: 14, fontWeight: '600', color: '#64748b' },
  healthToggleTextActive: { color: '#1e293b', fontWeight: '700' },
  healthToggleTextActiveDark: { color: '#f1f5f9' },
  timelineContainer: { gap: 12 },
  timelineItem: { flexDirection: 'row', gap: 16, position: 'relative' },
  timelineLine: { position: 'absolute', left: 20, top: 50, bottom: -12, width: 2, backgroundColor: '#e2e8f0' },
  timelineLineDark: { backgroundColor: '#334155' },
  timelineLeft: { alignItems: 'center', gap: 6 },
  timelineIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: '#f6f7f6', zIndex: 10 },
  timelineIconDark: { borderColor: '#151d15' },
  timelineDate: { fontSize: 12, fontWeight: '600', color: '#64748b' },
  timelineDateDark: { color: '#94a3b8' },
  timelineCard: { flex: 1, backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: '#e2e8f0', padding: 12, marginTop: 6 },
  timelineCardDark: { backgroundColor: '#1e293b', borderColor: '#334155' },
  timelineTitle: { fontSize: 14, fontWeight: '700', color: '#1e293b', marginBottom: 4 },
  timelineTitleDark: { color: '#e2e8f0' },
  timelineDescription: { fontSize: 14, color: '#64748b', lineHeight: 20 },
  timelineDescriptionDark: { color: '#94a3b8' },
  treatmentsContainer: { gap: 16 },
  treatmentCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: '#e2e8f0', padding: 16 },
  treatmentCardDark: { backgroundColor: '#1e293b', borderColor: '#334155' },
  treatmentCardCompleted: { backgroundColor: '#f1f5f9', opacity: 0.6 },
  treatmentCardCompletedDark: { backgroundColor: '#1e293b' },
  treatmentInfo: { flex: 1 },
  treatmentName: { fontSize: 16, fontWeight: '700', color: '#1e293b', marginBottom: 4 },
  treatmentNameDark: { color: '#e2e8f0' },
  treatmentNameCompleted: { textDecorationLine: 'line-through' },
  treatmentDetails: { fontSize: 14, color: '#64748b' },
  treatmentDetailsDark: { color: '#94a3b8' },
  treatmentActions: { flexDirection: 'row', gap: 8 },
  treatmentActionButton: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  treatmentSkipButton: { backgroundColor: '#f1f5f9' },
  treatmentSkipButtonDark: { backgroundColor: '#334155' },
  treatmentSkipButtonActive: { backgroundColor: '#fee2e2', borderWidth: 2, borderColor: '#ef4444' },
  treatmentDoneButton: { backgroundColor: '#dcfce7' },
  treatmentDoneButtonDark: { backgroundColor: '#064e3b' },
  treatmentDoneButtonActive: { backgroundColor: '#dcfce7', borderWidth: 2, borderColor: '#10b981' },
  growthView: { gap: 16 },
  periodSelector: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#e2e8f0', paddingVertical: 8, paddingHorizontal: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  periodSelectorDark: { backgroundColor: '#1e293b', borderColor: '#334155' },
  periodText: { fontSize: 14, fontWeight: '600', color: '#334155', flex: 1 },
  periodTextDark: { color: '#e2e8f0' },
  chartCard: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: '#e2e8f0', padding: 16 },
  chartCardDark: { backgroundColor: '#1e293b', borderColor: '#334155' },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  chartTitleLabel: { fontSize: 14, color: '#64748b', marginBottom: 4 },
  chartTitleLabelDark: { color: '#94a3b8' },
  chartScale: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  chartScaleDark: { color: '#64748b' },
  chartValue: { fontSize: 20, fontWeight: '700', color: '#1e293b' },
  chartValueDark: { color: '#f1f5f9' },
  chartZoomButtons: { flexDirection: 'row', gap: 8 },
  zoomButton: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#f1f5f9', alignItems: 'center', justifyContent: 'center' },
  zoomButtonDark: { backgroundColor: '#334155' },
  chartSvgContainer: { height: 224 },
  chartPlaceholderGrowth: { flexDirection: 'row', height: 180, marginBottom: 8 },
  yAxisLabels: { width: 32, justifyContent: 'space-between', paddingRight: 8 },
  axisLabel: { fontSize: 12, color: '#94a3b8', textAlign: 'right' },
  axisLabelDark: { color: '#64748b' },
  chartArea: { flex: 1, position: 'relative', backgroundColor: 'transparent' },
  gridLine: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: '#e2e8f0', opacity: 0.5 },
  gridLineDark: { backgroundColor: '#334155' },
  chartLineContainer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  dataPoint: { position: 'absolute', width: 8, height: 8, borderRadius: 4, borderWidth: 2, borderColor: '#fff' },
  dataPointHighlight: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  dataPointOuter: { width: 20, height: 20, borderRadius: 10 },
  xAxisLabels: { flexDirection: 'row', justifyContent: 'space-between', paddingLeft: 40 },
  anomaliesCard: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: '#e2e8f0', padding: 16 },
  anomaliesCardDark: { backgroundColor: '#1e293b', borderColor: '#334155' },
  anomaliesTitle: { fontSize: 16, fontWeight: '700', color: '#1e293b', marginBottom: 12 },
  anomaliesTitleDark: { color: '#f1f5f9' },
  anomaliesList: { gap: 12 },
  anomalyItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  anomalyIconWarning: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FF980020', alignItems: 'center', justifyContent: 'center' },
  anomalyIconInfo: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#64B5F620', alignItems: 'center', justifyContent: 'center' },
  anomalyInfo: { flex: 1 },
  anomalyName: { fontSize: 14, fontWeight: '600', color: '#1e293b', marginBottom: 2 },
  anomalyNameDark: { color: '#e2e8f0' },
  anomalyDescription: { fontSize: 12, color: '#64748b' },
  anomalyDescriptionDark: { color: '#94a3b8' },
  anomalyTime: { fontSize: 14, fontWeight: '600', color: '#475569' },
  anomalyTimeDark: { color: '#cbd5e1' },
  addHealthFab: { position: 'absolute', bottom: 16, right: 16, width: 56, height: 56, borderRadius: 28, backgroundColor: '#4cae4f', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 8 },
  // Litters styles
  littersContent: { paddingHorizontal: 16, paddingBottom: 80 },
  litterCard: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: '#e2e8f0', marginBottom: 16, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  litterCardDark: { backgroundColor: '#1e293b', borderColor: '#334155' },
  litterCardArchived: { opacity: 0.7, backgroundColor: '#fff' },
  litterHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: 16 },
  litterHeaderInfo: { flex: 1 },
  litterPartner: { fontSize: 14, color: '#64748b', marginBottom: 4 },
  litterPartnerDark: { color: '#94a3b8' },
  litterDate: { fontSize: 18, fontWeight: '700', color: '#1e293b' },
  litterDateDark: { color: '#f1f5f9' },
  litterStats: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 16, paddingBottom: 16 },
  litterStatItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  litterStatText: { fontSize: 14, color: '#475569' },
  litterStatTextDark: { color: '#cbd5e1' },
  litterArchivedText: { fontSize: 12, color: '#94a3b8' },
  litterArchivedTextDark: { color: '#64748b' },
  litterExpanded: { backgroundColor: '#f8fafc', paddingTop: 16 },
  litterExpandedDark: { backgroundColor: '#0f172a' },
  litterSection: { paddingHorizontal: 16, paddingBottom: 16 },
  litterSectionTitle: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8 },
  litterSectionTitleDark: { color: '#cbd5e1' },
  litterStatsGrid: { flexDirection: 'row', gap: 8 },
  litterStatBox: { flex: 1, backgroundColor: '#fff', padding: 8, borderRadius: 12, alignItems: 'center' },
  litterStatBoxDark: { backgroundColor: '#1e293b' },
  litterStatBoxValue: { fontSize: 20, fontWeight: '700', color: '#1e293b', marginBottom: 2 },
  litterStatBoxValueDark: { color: '#f1f5f9' },
  litterStatBoxValueGreen: { color: '#22c55e' },
  litterStatBoxValueRed: { color: '#ef4444' },
  litterStatBoxLabel: { fontSize: 12, color: '#64748b' },
  litterStatBoxLabelDark: { color: '#94a3b8' },
  litterWeightValue: { fontSize: 16, fontWeight: '700', color: '#1e293b', marginBottom: 2 },
  litterWeightValueDark: { color: '#f1f5f9' },
  kitsContainer: { gap: 8 },
  kitCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', padding: 12, borderRadius: 12 },
  kitCardDark: { backgroundColor: '#1e293b' },
  kitInfo: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  kitColorDot: { width: 8, height: 8, borderRadius: 4 },
  kitDetails: { flex: 1 },
  kitName: { fontSize: 14, fontWeight: '600', color: '#1e293b', marginBottom: 2 },
  kitNameDark: { color: '#f1f5f9' },
  kitWeight: { fontSize: 12, color: '#64748b' },
  kitWeightDark: { color: '#94a3b8' },
  litterActions: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#e2e8f0' },
  litterActionsDark: { borderTopColor: '#334155' },
  litterActionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12 },
  litterActionText: { fontSize: 14, fontWeight: '600', color: '#4cae4f' },
  litterActionTextArchive: { fontSize: 14, fontWeight: '600', color: '#64748b' },
  litterActionTextArchiveDark: { color: '#94a3b8' },
  litterActionDivider: { width: 1, backgroundColor: '#e2e8f0' },
  litterActionDividerDark: { backgroundColor: '#334155' },
  addLitterFab: { position: 'absolute', bottom: 16, right: 16, width: 56, height: 56, borderRadius: 28, backgroundColor: '#4cae4f', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 8 },
  anomalyMessage: { fontSize: 14, color: '#64748b', textAlign: 'center', paddingVertical: 16 },
  anomalyMessageDark: { color: '#94a3b8' },
});
