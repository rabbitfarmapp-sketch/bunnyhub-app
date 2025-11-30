import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View
} from 'react-native';

export interface PickerOption {
  label: string;
  value: string;
}

interface PickerModalProps {
  visible: boolean;
  title: string;
  options: PickerOption[];
  selectedValue: string;
  onClose: () => void;
  onValueChange: (value: string) => void;
}

export const PickerModal: React.FC<PickerModalProps> = ({
  visible,
  title,
  options,
  selectedValue,
  onClose,
  onValueChange,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [tempValue, setTempValue] = useState(selectedValue);

  const handleConfirm = () => {
    onValueChange(tempValue);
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
        <View style={[styles.modalContainer, isDark && styles.modalContainerDark]}>
          <TouchableOpacity activeOpacity={1}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={onClose}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <Text style={[styles.modalTitle, isDark && styles.modalTitleDark]}>
                {title}
              </Text>
              <TouchableOpacity onPress={handleConfirm}>
                <Text style={styles.confirmText}>Done</Text>
              </TouchableOpacity>
            </View>

            {/* Options List */}
            <ScrollView style={styles.optionsList} showsVerticalScrollIndicator={false}>
              {options.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.optionItem,
                    isDark && styles.optionItemDark,
                    tempValue === option.value && styles.optionItemSelected,
                  ]}
                  onPress={() => setTempValue(option.value)}
                >
                  <Text 
                    style={[
                      styles.optionText,
                      isDark && styles.optionTextDark,
                      tempValue === option.value && styles.optionTextSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                  {tempValue === option.value && (
                    <Ionicons name="checkmark" size={24} color="#4CAF50" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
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
  modalContainer: {
    backgroundColor: '#F9F9F7',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '70%',
  },
  modalContainerDark: {
    backgroundColor: '#212320',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E2DE',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#3E403D',
  },
  modalTitleDark: {
    color: '#E1E3DF',
  },
  cancelText: {
    fontSize: 17,
    color: '#747873',
  },
  confirmText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#4CAF50',
  },
  optionsList: {
    maxHeight: 400,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E2DE',
  },
  optionItemDark: {
    borderBottomColor: '#454744',
  },
  optionItemSelected: {
    backgroundColor: '#4CAF5010',
  },
  optionText: {
    fontSize: 16,
    color: '#3E403D',
  },
  optionTextDark: {
    color: '#E1E3DF',
  },
  optionTextSelected: {
    fontWeight: '600',
    color: '#4CAF50',
  },
});

export default PickerModal;
