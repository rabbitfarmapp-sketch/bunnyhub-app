import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

interface LogEventSheetProps {
  visible: boolean;
  onClose: () => void;
  onSelectEvent: (eventType: 'vaccination' | 'treatment' | 'weight' | 'note') => void;
  rabbitName?: string;
}

export const LogEventSheet: React.FC<LogEventSheetProps> = ({ 
  visible, 
  onClose, 
  onSelectEvent,
  rabbitName = 'your rabbit'
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleEventSelect = (eventType: 'vaccination' | 'treatment' | 'weight' | 'note') => {
    onSelectEvent(eventType);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.backdrop} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <View style={[styles.sheetContainer, isDark && styles.sheetContainerDark]}>
          <TouchableOpacity activeOpacity={1}>
            {/* Handle bar */}
            <View style={styles.handleContainer}>
              <View style={[styles.handle, isDark && styles.handleDark]} />
            </View>

            {/* Header */}
            <View style={styles.header}>
              <Text style={[styles.title, isDark && styles.titleDark]}>Log Event</Text>
              <Text style={[styles.subtitle, isDark && styles.subtitleDark]}>
                Choose an event type to log for {rabbitName}.
              </Text>
            </View>

            {/* Event options grid */}
            <View style={styles.gridContainer}>
              <View style={styles.gridRow}>
                <TouchableOpacity 
                  style={[styles.optionCard, isDark && styles.optionCardDark]}
                  onPress={() => handleEventSelect('vaccination')}
                  activeOpacity={0.7}
                >
                  <View style={[styles.iconContainer, { backgroundColor: '#4cae4f20' }]}>
                    <Ionicons name="medical" size={28} color="#4cae4f" />
                  </View>
                  <Text style={[styles.optionLabel, isDark && styles.optionLabelDark]}>
                    Vaccination
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.optionCard, isDark && styles.optionCardDark]}
                  onPress={() => handleEventSelect('treatment')}
                  activeOpacity={0.7}
                >
                  <View style={[styles.iconContainer, { backgroundColor: '#4cae4f20' }]}>
                    <Ionicons name="medkit" size={28} color="#4cae4f" />
                  </View>
                  <Text style={[styles.optionLabel, isDark && styles.optionLabelDark]}>
                    Treatment
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.gridRow}>
                <TouchableOpacity 
                  style={[styles.optionCard, isDark && styles.optionCardDark]}
                  onPress={() => handleEventSelect('weight')}
                  activeOpacity={0.7}
                >
                  <View style={[styles.iconContainer, { backgroundColor: '#4cae4f20' }]}>
                    <Ionicons name="scale" size={28} color="#4cae4f" />
                  </View>
                  <Text style={[styles.optionLabel, isDark && styles.optionLabelDark]}>
                    Weight
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.optionCard, isDark && styles.optionCardDark]}
                  onPress={() => handleEventSelect('note')}
                  activeOpacity={0.7}
                >
                  <View style={[styles.iconContainer, { backgroundColor: '#4cae4f20' }]}>
                    <Ionicons name="document-text" size={28} color="#4cae4f" />
                  </View>
                  <Text style={[styles.optionLabel, isDark && styles.optionLabelDark]}>
                    Note
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: '#f6f7f6',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 32,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: -4 },
    elevation: 10,
  },
  sheetContainerDark: {
    backgroundColor: '#1e293b',
  },
  handleContainer: {
    paddingTop: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  handle: {
    width: 32,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#cbd5e1',
  },
  handleDark: {
    backgroundColor: '#475569',
  },
  header: {
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 4,
  },
  titleDark: {
    color: '#f1f5f9',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
  subtitleDark: {
    color: '#94a3b8',
  },
  gridContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 16,
  },
  optionCard: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#e2e8f0',
  },
  optionCardDark: {
    backgroundColor: '#334155',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'center',
  },
  optionLabelDark: {
    color: '#e2e8f0',
  },
});

export default LogEventSheet;
