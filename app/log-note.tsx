import DatePickerModal from '@/components/date-picker-modal';
import { useTheme } from '@/contexts/theme-context';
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

export default function LogNoteScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const rabbitName = typeof params.rabbitName === 'string' ? params.rabbitName : 'your rabbit';
  const { isDark } = useTheme();

  const [dateObj, setDateObj] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [notes, setNotes] = useState('');
  const maxLength = 500;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleSave = () => {
    if (notes.trim().length === 0) {
      // TODO: Show validation error
      return;
    }
    // TODO: Save to data store
    console.log('Saving note:', { date: dateObj, notes, rabbitName });
    router.back();
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="close" size={24} color={isDark ? '#e3e3e3' : '#333333'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>Log Health Note</Text>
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
            For: {rabbitName}
          </Text>

          {/* Date Field */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>Date</Text>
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
                color={isDark ? '#777777' : '#888888'} 
              />
            </TouchableOpacity>
          </View>

          {/* Notes Field */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel, isDark && styles.fieldLabelDark]}>
              Observations / Notes
            </Text>
            <TextInput
              style={[
                styles.notesInput,
                isDark && styles.notesInputDark,
              ]}
              multiline
              placeholder="Enter your observations..."
              placeholderTextColor={isDark ? '#777777' : '#888888'}
              value={notes}
              onChangeText={(text) => {
                if (text.length <= maxLength) {
                  setNotes(text);
                }
              }}
              textAlignVertical="top"
            />
            <Text style={[styles.charCounter, isDark && styles.charCounterDark]}>
              {notes.length}/{maxLength}
            </Text>
          </View>
        </ScrollView>

        {/* Save Button */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={[
              styles.saveButton,
              notes.trim().length === 0 && styles.saveButtonDisabled
            ]}
            onPress={handleSave}
            disabled={notes.trim().length === 0}
          >
            <Text style={styles.saveButtonText}>Save Note</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Date Picker Modal */}
      <DatePickerModal
        visible={showDatePicker}
        date={dateObj}
        onClose={() => setShowDatePicker(false)}
        onDateChange={(newDate) => setDateObj(newDate)}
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
    backgroundColor: '#181917',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
    paddingBottom: 12,
    backgroundColor: '#F9F9F7',
  },
  headerDark: {
    backgroundColor: '#181917',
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
    color: '#333333',
    flex: 1,
    textAlign: 'center',
  },
  headerTitleDark: {
    color: '#E3E3E3',
  },
  cancelButton: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4CAF50',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  rabbitLabel: {
    fontSize: 16,
    fontWeight: '400',
    color: '#333333',
    marginBottom: 24,
  },
  rabbitLabelDark: {
    color: '#E3E3E3',
  },
  fieldContainer: {
    marginBottom: 24,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  fieldLabelDark: {
    color: '#E3E3E3',
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
  },
  dateInputDark: {
    borderColor: '#444444',
    backgroundColor: '#242524',
  },
  dateText: {
    fontSize: 16,
    color: '#333333',
  },
  dateTextDark: {
    color: '#E3E3E3',
  },
  notesInput: {
    minHeight: 192,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    fontSize: 16,
    color: '#333333',
  },
  notesInputDark: {
    borderColor: '#444444',
    backgroundColor: '#242524',
    color: '#E3E3E3',
  },
  charCounter: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'right',
    marginTop: 8,
  },
  charCounterDark: {
    color: '#777777',
  },
  footer: {
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
  },
  saveButton: {
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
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
