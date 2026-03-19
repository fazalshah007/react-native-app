import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Modal, 
  FlatList, 
  StyleSheet, 
  TouchableWithoutFeedback 
} from 'react-native';
import { Controller, useFormContext } from 'react-hook-form';
import { ChevronDown } from 'lucide-react-native'; // Lucide icons use kar rahe hain
import { Palette } from '@/constants';
import { wp } from '@/utils/responsive';
// import axiosInstance from '@/utils/axiosInstance';

interface BaseSelectProps {
  name: string;
  label?: string;
  placeholder?: string;
  url?: string;
  data?: any[];
  textValue: string; // Display key
  valueField: string; // ID/Value key
  defaultValue?: any;
  isDisabled?: boolean;
  onSelect?: (item: any) => void;
}

const BaseSelect = ({
  name,
  label,
  placeholder = "Select Option",
  url,
  data,
  textValue,
  valueField,
  defaultValue = null,
  isDisabled = false,
  onSelect,
}: BaseSelectProps) => {
  const [options, setOptions] = useState<any[]>(data || []);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState("");

  const { control, formState: { errors } } = useFormContext();
  const errorMessage = errors?.[name]?.message as string;

  // Fetch Data from API
  useEffect(() => {
    if (!url) return;
    const fetchData = async () => {
      try {
        // const response = await axiosInstance.get(url, { params: { paginate: false } });
        // setOptions(response?.data?.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, [url]);

  // Handle Selection
  const handleItemPress = (item: any, onChange: (val: any) => void) => {
    setSelectedLabel(item[textValue]);
    onChange(item[valueField]);
    setModalVisible(false);
    if (onSelect) onSelect(item);
  };

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.labelText}>{label}</Text>}

      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field: { onChange, value } }) => {
          // Sync label if value exists (for edit screens)
          useEffect(() => {
            if (value && options.length > 0) {
              const found = options.find(opt => opt[valueField] === value);
              if (found) setSelectedLabel(found[textValue]);
            }
          }, [value, options]);

          return (
            <>
              <TouchableOpacity
                activeOpacity={0.7}
                disabled={isDisabled}
                style={[
                  styles.selectBox,
                  errorMessage ? styles.borderError : styles.borderNormal,
                  isDisabled && styles.disabledInput
                ]}
                onPress={() => setModalVisible(true)}
              >
                <Text style={[styles.valueText, !value && { color: '#9CA3AF' }]}>
                  {selectedLabel || placeholder}
                </Text>
                <ChevronDown size={20} color={Palette.mutedForeground || '#4B5563'} />
              </TouchableOpacity>

              {/* Dropdown Modal */}
              <Modal
                transparent={true}
                visible={modalVisible}
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
              >
                <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
                  <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                      <FlatList
                        data={options}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                          <TouchableOpacity
                            style={styles.optionItem}
                            onPress={() => handleItemPress(item, onChange)}
                          >
                            <Text style={styles.optionText}>{item[textValue]}</Text>
                          </TouchableOpacity>
                        )}
                        ItemSeparatorComponent={() => <View style={styles.separator} />}
                      />
                    </View>
                  </View>
                </TouchableWithoutFeedback>
              </Modal>
            </>
          );
        }}
      />

      {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
    </View>
  );
};

export default BaseSelect;

const styles = StyleSheet.create({
  wrapper: { marginBottom: 15, width: '100%' },
  labelText: { color: '#4B5563', fontSize: 14, marginBottom: 5 },
  selectBox: {
    width: wp(90),
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFB',
  },
  valueText: { fontSize: 16, color: '#1F2937' },
  borderNormal: { borderColor: '#9CA3AF' },
  borderError: { borderColor: '#EF4444' },
  disabledInput: { backgroundColor: '#E5E7EB' },
  errorText: { color: '#EF4444', fontSize: 12, marginTop: 5 },
  
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    maxHeight: '50%',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  optionItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  optionText: {
    fontSize: 16,
    color: '#374151',
  },
  separator: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
});