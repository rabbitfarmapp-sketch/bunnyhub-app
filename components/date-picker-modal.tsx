import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import {
    Modal,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View,
} from 'react-native';

interface DatePickerModalProps {
  visible: boolean;
  date: Date;
  onClose: () => void;
  onDateChange: (date: Date) => void;
}

export const DatePickerModal: React.FC<DatePickerModalProps> = ({
  visible,
  date,
  onClose,
  onDateChange,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [selectedDate, setSelectedDate] = useState(date);

  const handleConfirm = () => {
    onDateChange(selectedDate);
    onClose();
  };

  if (Platform.OS === 'ios') {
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
          <View style={[styles.modalContainer, isDark && styles.modalContainerDark]}>
            <TouchableOpacity activeOpacity={1}>
              {/* Header */}
              <View style={styles.modalHeader}>
                <TouchableOpacity onPress={onClose}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <Text style={[styles.modalTitle, isDark && styles.modalTitleDark]}>
                  Select Date
                </Text>
                <TouchableOpacity onPress={handleConfirm}>
                  <Text style={styles.confirmText}>Done</Text>
                </TouchableOpacity>
              </View>

              {/* iOS Date Picker */}
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display="spinner"
                onChange={(event, newDate) => {
                  if (newDate) setSelectedDate(newDate);
                }}
                textColor={isDark ? '#E3E3E3' : '#333333'}
                style={styles.datePicker}
              />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    );
  }

  // Android: utilise le picker natif qui se ferme automatiquement
  return visible ? (
    <DateTimePicker
      value={selectedDate}
      mode="date"
      display="default"
      onChange={(event, newDate) => {
        if (event.type === 'set' && newDate) {
          onDateChange(newDate);
        }
        onClose();
      }}
    />
  ) : null;
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F9F9F7',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 32,
  },
  modalContainerDark: {
    backgroundColor: '#242524',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333333',
  },
  modalTitleDark: {
    color: '#E3E3E3',
  },
  cancelText: {
    fontSize: 17,
    color: '#888888',
  },
  confirmText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#4CAF50',
  },
  datePicker: {
    height: 216,
  },
});

export default DatePickerModal;
