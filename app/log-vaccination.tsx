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

export default function LogVaccinationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const rabbitId = typeof params.rabbitId === 'string' ? params.rabbitId : undefined;
  const rabbit = rabbitId ? getRabbitById(rabbitId) : null;
  const { isDark } = useTheme();

  const [vaccineName, setVaccineName] = useState('');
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
    return vaccineName.trim().length > 0;
  };

  const handleSave = () => {
    if (!isFormValid()) {
      return;
    }
    // TODO: Save to data store
    console.log('Saving vaccination:', {
      rabbitId,
      vaccineName,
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
          <Ionicons name="close" size={24} color={isDark ? '#e2e8f0' : '#1e293b'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>Log Vaccination</Text>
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
          {/* Rabbit Identifier Card */}
          <View style={[styles.rabbitCard, isDark && styles.rabbitCardDark]}>
            <View style={styles.rabbitCardLeft}>
              <View style={styles.rabbitIcon}>
                <Ionicons name="paw" size={24} color="#4cae4f" />
              </View>
              <Text style={[styles.rabbitLabel, isDark && styles.rabbitLabelDark]}>
                For: {rabbit?.name || 'Unknown'}
              </Text>
            </View>
            <View style={styles.statusDot} />
          </View>

          {/* Vaccine Name */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Vaccine
            </Text>
            <TextInput
              style={[styles.input, isDark && styles.inputDark]}
              placeholder="Enter vaccine name"
              placeholderTextColor={isDark ? '#64748b' : '#94a3b8'}
              value={vaccineName}
              onChangeText={setVaccineName}
            />
          </View>

          {/* Date of Vaccination */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Date of Vaccination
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
                color={isDark ? '#64748b' : '#94a3b8'} 
              />
            </TouchableOpacity>
          </View>

          {/* Notes */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Notes (Optional)
            </Text>
            <TextInput
              style={[styles.notesInput, isDark && styles.notesInputDark]}
              multiline
              placeholder="e.g., Vet administered, booster due in 6 months"
              placeholderTextColor={isDark ? '#64748b' : '#94a3b8'}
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
            <Text style={styles.saveButtonText}>Save Vaccination</Text>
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
  },
  headerDark: {
    backgroundColor: '#151d15',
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
    color: '#f1f5f9',
  },
  cancelButton: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4cae4f',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  rabbitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f6f7f6',
    paddingVertical: 16,
    paddingHorizontal: 4,
    marginBottom: 16,
    minHeight: 56,
  },
  rabbitCardDark: {
    backgroundColor: '#151d15',
  },
  rabbitCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  rabbitIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#4cae4f20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rabbitLabel: {
    fontSize: 16,
    fontWeight: '400',
    color: '#1e293b',
    flex: 1,
  },
  rabbitLabelDark: {
    color: '#f1f5f9',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4cae4f',
  },
  fieldContainer: {
    marginBottom: 12,
    paddingVertical: 12,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  fieldLabelDark: {
    color: '#f1f5f9',
  },
  input: {
    height: 56,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#f6f7f6',
    fontSize: 16,
    color: '#1e293b',
  },
  inputDark: {
    borderColor: '#334155',
    backgroundColor: '#151d15',
    color: '#f1f5f9',
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#f6f7f6',
  },
  dateInputDark: {
    borderColor: '#334155',
    backgroundColor: '#151d15',
  },
  dateText: {
    fontSize: 16,
    color: '#1e293b',
  },
  dateTextDark: {
    color: '#f1f5f9',
  },
  notesInput: {
    minHeight: 144,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#f6f7f6',
    fontSize: 16,
    color: '#1e293b',
  },
  notesInputDark: {
    borderColor: '#334155',
    backgroundColor: '#151d15',
    color: '#f1f5f9',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#f6f7f6',
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
  },
  footerDark: {
    backgroundColor: '#151d15',
  },
  saveButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#4cae4f',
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
