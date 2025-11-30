import DatePickerModal from '@/components/date-picker-modal';
import { useTheme } from '@/contexts/theme-context';
import { getRabbitById } from '@/data/rabbits';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,

    View,
} from 'react-native';

export default function LogWeightScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const rabbitId = typeof params.rabbitId === 'string' ? params.rabbitId : undefined;
  const rabbit = rabbitId ? getRabbitById(rabbitId) : null;
  const { isDark } = useTheme();

  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState<'kg' | 'lb'>('kg');
  const [dateObj, setDateObj] = useState(new Date());
  const [notes, setNotes] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const isFormValid = () => {
    const weightNum = parseFloat(weight);
    return !isNaN(weightNum) && weightNum > 0;
  };

  const handleSave = () => {
    if (!isFormValid()) {
      return;
    }
    // TODO: Save to data store
    console.log('Saving weight:', {
      rabbitId,
      weight: parseFloat(weight),
      unit,
      date: dateObj,
      notes,
    });
    router.back();
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="close" size={24} color={isDark ? '#e0e0e0' : '#3e3a3a'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>Log New Weight</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Text style={styles.cancelButton}>Cancel</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Rabbit Identifier */}
          <Text style={[styles.rabbitLabel, isDark && styles.rabbitLabelDark]}>
            For: <Text style={styles.rabbitName}>{rabbit?.name || 'Unknown'}</Text>
          </Text>

          {/* Weight Input with Unit Selector */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Weight
            </Text>
            <View style={styles.weightInputContainer}>
              <TextInput
                style={[styles.weightInput, isDark && styles.weightInputDark]}
                placeholder="0.00"
                placeholderTextColor={isDark ? '#888888' : '#a5a199'}
                value={weight}
                onChangeText={setWeight}
                keyboardType="decimal-pad"
              />
              <View style={[styles.unitSelector, isDark && styles.unitSelectorDark]}>
                <TouchableOpacity
                  style={[
                    styles.unitButton,
                    unit === 'kg' && styles.unitButtonActive,
                    unit === 'kg' && isDark && styles.unitButtonActiveDark,
                  ]}
                  onPress={() => setUnit('kg')}
                >
                  <Text style={[
                    styles.unitText,
                    isDark && styles.unitTextDark,
                    unit === 'kg' && styles.unitTextActive,
                  ]}>
                    kg
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.unitButton,
                    unit === 'lb' && styles.unitButtonActive,
                    unit === 'lb' && isDark && styles.unitButtonActiveDark,
                  ]}
                  onPress={() => setUnit('lb')}
                >
                  <Text style={[
                    styles.unitText,
                    isDark && styles.unitTextDark,
                    unit === 'lb' && styles.unitTextActive,
                  ]}>
                    lb
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Date */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Date
            </Text>
            <TouchableOpacity 
              style={[styles.dateInput, isDark && styles.dateInputDark]}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={[styles.dateText, isDark && styles.dateTextDark]}>
                {formatDate(dateObj)}
              </Text>
              <Ionicons 
                name="calendar-outline" 
                size={20} 
                color={isDark ? '#888888' : '#a5a199'} 
              />
            </TouchableOpacity>
          </View>

          {/* Notes */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Notes
            </Text>
            <TextInput
              style={[styles.notesInput, isDark && styles.notesInputDark]}
              multiline
              placeholder="Add any notes (e.g., post-feeding, looks healthy)..."
              placeholderTextColor={isDark ? '#888888' : '#a5a199'}
              value={notes}
              onChangeText={setNotes}
              textAlignVertical="top"
            />
          </View>
        </ScrollView>

        {/* Save Button */}
        <View style={[styles.footer, isDark && styles.footerDark]}>
          <TouchableOpacity 
            style={[
              styles.saveButton,
              !isFormValid() && styles.saveButtonDisabled
            ]}
            onPress={handleSave}
            disabled={!isFormValid()}
          >
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Date Picker Modal */}
      <DatePickerModal
        visible={showDatePicker}
        date={dateObj}
        onClose={() => setShowDatePicker(false)}
        onDateChange={setDateObj}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f7',
  },
  containerDark: {
    backgroundColor: '#141e15',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
    paddingBottom: 8,
    backgroundColor: '#f9f9f7',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(165, 161, 153, 0.2)',
  },
  headerDark: {
    backgroundColor: '#141e15',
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
    color: '#3e3a3a',
    flex: 1,
    textAlign: 'center',
  },
  headerTitleDark: {
    color: '#e0e0e0',
  },
  cancelButton: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4bbe4f',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  rabbitLabel: {
    fontSize: 16,
    fontWeight: '400',
    color: '#3e3a3a',
    marginBottom: 12,
    paddingVertical: 12,
  },
  rabbitLabelDark: {
    color: '#e0e0e0',
  },
  rabbitName: {
    fontWeight: '600',
  },
  fieldContainer: {
    marginBottom: 12,
    paddingVertical: 12,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3e3a3a',
    marginBottom: 8,
  },
  fieldLabelDark: {
    color: '#e0e0e0',
  },
  weightInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weightInput: {
    flex: 1,
    height: 56,
    paddingHorizontal: 15,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    borderWidth: 1,
    borderRightWidth: 0,
    borderColor: '#a5a199',
    backgroundColor: '#ffffff',
    fontSize: 16,
    color: '#3e3a3a',
  },
  weightInputDark: {
    borderColor: '#4a4a4a',
    backgroundColor: '#1f2923',
    color: '#e0e0e0',
  },
  unitSelector: {
    height: 56,
    width: 128,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    borderWidth: 1,
    borderLeftWidth: 0,
    borderColor: '#a5a199',
    backgroundColor: '#f0f0ed',
    padding: 4,
    gap: 4,
  },
  unitSelectorDark: {
    borderColor: '#4a4a4a',
    backgroundColor: '#2a342e',
  },
  unitButton: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  unitButtonActive: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  unitButtonActiveDark: {
    backgroundColor: '#1f2923',
  },
  unitText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(62, 58, 58, 0.7)',
  },
  unitTextDark: {
    color: 'rgba(224, 224, 224, 0.7)',
  },
  unitTextActive: {
    color: '#4bbe4f',
    fontWeight: '600',
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#a5a199',
    backgroundColor: '#ffffff',
  },
  dateInputDark: {
    borderColor: '#4a4a4a',
    backgroundColor: '#1f2923',
  },
  dateText: {
    fontSize: 16,
    color: '#3e3a3a',
  },
  dateTextDark: {
    color: '#e0e0e0',
  },
  notesInput: {
    minHeight: 120,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#a5a199',
    backgroundColor: '#ffffff',
    fontSize: 16,
    color: '#3e3a3a',
  },
  notesInputDark: {
    borderColor: '#4a4a4a',
    backgroundColor: '#1f2923',
    color: '#e0e0e0',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#f9f9f7',
    borderTopWidth: 1,
    borderTopColor: 'rgba(165, 161, 153, 0.2)',
    padding: 16,
    paddingTop: 24,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
  },
  footerDark: {
    backgroundColor: '#141e15',
    borderTopColor: 'rgba(74, 74, 74, 0.2)',
  },
  saveButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#A5D6A7',
    opacity: 0.6,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
