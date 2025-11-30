import DatePickerModal from '@/components/date-picker-modal';
import PickerModal, { PickerOption } from '@/components/picker-modal';
import { useTheme } from '@/contexts/theme-context';
import { RABBITS } from '@/data/rabbits';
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

const UNIT_OPTIONS: PickerOption[] = [
  { label: 'ml', value: 'ml' },
  { label: 'mg', value: 'mg' },
  { label: 'drops', value: 'drops' },
  { label: 'cc', value: 'cc' },
];

const DURATION_UNIT_OPTIONS: PickerOption[] = [
  { label: 'days', value: 'days' },
  { label: 'weeks', value: 'weeks' },
  { label: 'months', value: 'months' },
];

export default function LogTreatmentScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const preSelectedRabbitId = typeof params.rabbitId === 'string' ? params.rabbitId : undefined;
  const { isDark } = useTheme();

  const [treatmentName, setTreatmentName] = useState('');
  const [selectedRabbitId, setSelectedRabbitId] = useState(preSelectedRabbitId || '');
  const [dosage, setDosage] = useState('');
  const [unit, setUnit] = useState('ml');
  const [dateObj, setDateObj] = useState(new Date());
  const [duration, setDuration] = useState('');
  const [durationUnit, setDurationUnit] = useState('days');
  const [notes, setNotes] = useState('');

  const [showRabbitPicker, setShowRabbitPicker] = useState(false);
  const [showUnitPicker, setShowUnitPicker] = useState(false);
  const [showDurationUnitPicker, setShowDurationUnitPicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const rabbitOptions: PickerOption[] = RABBITS.map(rabbit => ({
    label: `${rabbit.name} - ID: BH${rabbit.id.padStart(3, '0')}`,
    value: rabbit.id,
  }));

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getSelectedRabbitLabel = () => {
    const rabbit = RABBITS.find(r => r.id === selectedRabbitId);
    return rabbit ? `${rabbit.name} - ID: BH${rabbit.id.padStart(3, '0')}` : 'Choose a rabbit';
  };

  const isFormValid = () => {
    return treatmentName.trim().length > 0 && 
           selectedRabbitId.length > 0 && 
           dosage.trim().length > 0;
  };

  const handleSave = () => {
    if (!isFormValid()) {
      return;
    }
    // TODO: Save to data store
    console.log('Saving treatment:', {
      treatmentName,
      rabbitId: selectedRabbitId,
      dosage,
      unit,
      date: dateObj,
      duration,
      durationUnit,
      notes,
    });
    router.back();
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color={isDark ? '#E1E3DF' : '#3E403D'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>Log New Treatment</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="close" size={24} color={isDark ? '#E1E3DF' : '#3E403D'} />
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
          {/* Treatment Name */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Treatment Name
            </Text>
            <TextInput
              style={[styles.input, isDark && styles.inputDark]}
              placeholder="e.g., Panacur Dewormer"
              placeholderTextColor={isDark ? '#8E918F' : '#747873'}
              value={treatmentName}
              onChangeText={setTreatmentName}
            />
          </View>

          {/* Select Rabbit */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Select Rabbit
            </Text>
            <TouchableOpacity 
              style={[styles.pickerInput, isDark && styles.pickerInputDark]}
              onPress={() => setShowRabbitPicker(true)}
            >
              <Text style={[
                styles.pickerText,
                isDark && styles.pickerTextDark,
                !selectedRabbitId && styles.pickerPlaceholder,
                !selectedRabbitId && isDark && styles.pickerPlaceholderDark,
              ]}>
                {getSelectedRabbitLabel()}
              </Text>
              <Ionicons 
                name="chevron-down" 
                size={20} 
                color={isDark ? '#8E918F' : '#747873'} 
              />
            </TouchableOpacity>
          </View>

          {/* Dosage & Unit */}
          <View style={styles.rowContainer}>
            <View style={[styles.fieldContainer, styles.flexField]}>
              <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
                Dosage
              </Text>
              <TextInput
                style={[styles.input, isDark && styles.inputDark]}
                placeholder="e.g., 0.5"
                placeholderTextColor={isDark ? '#8E918F' : '#747873'}
                value={dosage}
                onChangeText={setDosage}
                keyboardType="decimal-pad"
              />
            </View>
            <View style={[styles.fieldContainer, styles.unitField]}>
              <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
                Unit
              </Text>
              <TouchableOpacity 
                style={[styles.pickerInput, isDark && styles.pickerInputDark]}
                onPress={() => setShowUnitPicker(true)}
              >
                <Text style={[styles.pickerText, isDark && styles.pickerTextDark]}>
                  {unit}
                </Text>
                <Ionicons 
                  name="chevron-down" 
                  size={20} 
                  color={isDark ? '#8E918F' : '#747873'} 
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Date Administered */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Date Administered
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
                color={isDark ? '#8E918F' : '#747873'} 
              />
            </TouchableOpacity>
          </View>

          {/* Duration */}
          <View style={styles.rowContainer}>
            <View style={[styles.fieldContainer, styles.flexField]}>
              <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
                Duration
              </Text>
              <TextInput
                style={[styles.input, isDark && styles.inputDark]}
                placeholder="e.g., 5"
                placeholderTextColor={isDark ? '#8E918F' : '#747873'}
                value={duration}
                onChangeText={setDuration}
                keyboardType="number-pad"
              />
            </View>
            <View style={[styles.fieldContainer, styles.unitField]}>
              <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark, styles.hiddenLabel]}>
                Unit
              </Text>
              <TouchableOpacity 
                style={[styles.pickerInput, isDark && styles.pickerInputDark]}
                onPress={() => setShowDurationUnitPicker(true)}
              >
                <Text style={[styles.pickerText, isDark && styles.pickerTextDark]}>
                  {durationUnit}
                </Text>
                <Ionicons 
                  name="chevron-down" 
                  size={20} 
                  color={isDark ? '#8E918F' : '#747873'} 
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Notes */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Notes
            </Text>
            <TextInput
              style={[styles.notesInput, isDark && styles.notesInputDark]}
              multiline
              placeholder="Enter any observations..."
              placeholderTextColor={isDark ? '#8E918F' : '#747873'}
              value={notes}
              onChangeText={setNotes}
              textAlignVertical="top"
            />
          </View>
        </ScrollView>

        {/* Action Buttons */}
        <View style={[styles.footer, isDark && styles.footerDark]}>
          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={[styles.cancelButton, isDark && styles.cancelButtonDark]}
              onPress={() => router.back()}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.saveButton,
                !isFormValid() && styles.saveButtonDisabled
              ]}
              onPress={handleSave}
              disabled={!isFormValid()}
            >
              <Text style={styles.saveButtonText}>Save Treatment</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>

      {/* Modals */}
      <PickerModal
        visible={showRabbitPicker}
        title="Select Rabbit"
        options={rabbitOptions}
        selectedValue={selectedRabbitId}
        onClose={() => setShowRabbitPicker(false)}
        onValueChange={setSelectedRabbitId}
      />
      <PickerModal
        visible={showUnitPicker}
        title="Select Unit"
        options={UNIT_OPTIONS}
        selectedValue={unit}
        onClose={() => setShowUnitPicker(false)}
        onValueChange={setUnit}
      />
      <PickerModal
        visible={showDurationUnitPicker}
        title="Select Duration Unit"
        options={DURATION_UNIT_OPTIONS}
        selectedValue={durationUnit}
        onClose={() => setShowDurationUnitPicker(false)}
        onValueChange={setDurationUnit}
      />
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
    backgroundColor: '#F9F9F7',
  },
  containerDark: {
    backgroundColor: '#181A17',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
    paddingBottom: 8,
    backgroundColor: '#F9F9F7',
  },
  headerDark: {
    backgroundColor: '#181A17',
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
    color: '#3E403D',
    flex: 1,
    textAlign: 'center',
  },
  headerTitleDark: {
    color: '#E1E3DF',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 120,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3E403D',
    marginBottom: 8,
  },
  fieldLabelDark: {
    color: '#E1E3DF',
  },
  hiddenLabel: {
    opacity: 0,
  },
  input: {
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E2DE',
    backgroundColor: '#FFFFFF',
    fontSize: 16,
    color: '#3E403D',
  },
  inputDark: {
    borderColor: '#454744',
    backgroundColor: '#212320',
    color: '#E1E3DF',
  },
  pickerInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E2DE',
    backgroundColor: '#FFFFFF',
  },
  pickerInputDark: {
    borderColor: '#454744',
    backgroundColor: '#212320',
  },
  pickerText: {
    fontSize: 16,
    color: '#3E403D',
  },
  pickerTextDark: {
    color: '#E1E3DF',
  },
  pickerPlaceholder: {
    color: '#747873',
  },
  pickerPlaceholderDark: {
    color: '#8E918F',
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E2DE',
    backgroundColor: '#FFFFFF',
  },
  dateInputDark: {
    borderColor: '#454744',
    backgroundColor: '#212320',
  },
  dateText: {
    fontSize: 16,
    color: '#3E403D',
  },
  dateTextDark: {
    color: '#E1E3DF',
  },
  rowContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  flexField: {
    flex: 1,
    minWidth: 160,
  },
  unitField: {
    width: 100,
  },
  notesInput: {
    minHeight: 120,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E2DE',
    backgroundColor: '#FFFFFF',
    fontSize: 16,
    color: '#3E403D',
  },
  notesInputDark: {
    borderColor: '#454744',
    backgroundColor: '#212320',
    color: '#E1E3DF',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(249, 249, 247, 0.8)',
    backdropFilter: 'blur(10px)',
    borderTopWidth: 1,
    borderTopColor: '#E0E2DE',
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
  },
  footerDark: {
    backgroundColor: 'rgba(24, 26, 23, 0.8)',
    borderTopColor: '#454744',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 16,
  },
  cancelButton: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonDark: {
    borderColor: '#4CAF50',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4CAF50',
  },
  saveButton: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4CAF50',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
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
