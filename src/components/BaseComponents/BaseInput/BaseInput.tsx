import { View, Text, TextInput, TouchableOpacity, StyleSheet, TextInputProps } from 'react-native';
import React, { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react-native';
import { Palette } from '@/constants';
import { wp } from '@/utils/responsive';

interface BaseInputProps extends TextInputProps {
  name: string;
  label?: string;
  isDisabled?: boolean;
  formatAs?: 'cnic' | 'none';
}

const BaseInput = ({
  label,
  name,
  isDisabled = false,
  formatAs = 'none',
  secureTextEntry,
  style,
  ...props
}: BaseInputProps) => {
  const { control, formState: { errors } } = useFormContext();
  const errorMessage = errors?.[name]?.message as string;
  const [showPassword, setShowPassword] = useState(false);

  // CNIC Formatter Logic
  const formatCnic = (text: string) => {
    const digitsOnly = text.replace(/\D/g, '');
    const limited = digitsOnly.slice(0, 13);
    const part1 = limited.slice(0, 5);
    const part2 = limited.slice(5, 12);
    const part3 = limited.slice(12, 13);
    
    let formatted = part1;
    if (part2) formatted += `-${part2}`;
    if (part3) formatted += `-${part3}`;
    return formatted;
  };

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.labelText}>{label}</Text>}
      
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <View style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                errorMessage ? styles.borderError : styles.borderNormal,
                isDisabled && styles.disabledInput,
                style,
                
              ]}
              placeholderTextColor={errorMessage ? styles.errorText.color : '#4B5563'}
              onBlur={onBlur}
              value={value}
              editable={!isDisabled}
              secureTextEntry={secureTextEntry && !showPassword}
              onChangeText={(text) => {
                let val = text;
                if (formatAs === 'cnic') val = formatCnic(text);
                onChange(val);
              }}
              {...props}
            />

            {/* Password Toggle Icon */}
            {secureTextEntry && (
              <TouchableOpacity 
                style={styles.iconContainer} 
                onPress={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={20} color={Palette.mutedForeground} />
                ) : (
                  <Eye size={20} color={Palette.mutedForeground} />
                )}
              </TouchableOpacity>
            )}
          </View>
        )}
      />

      {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
    </View>
  );
};

export default BaseInput;

const styles = StyleSheet.create({
  wrapper: { marginBottom: 15, width: '100%' },
  labelText: { color: '#4B5563', fontSize: 14, marginBottom: 5 },
  inputContainer: { justifyContent: 'center' },
  input: {
    width: wp(90),
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: 'rgba(0,0,0,0)',
    fontSize: 16,
    color: '#1F2937',
  },
  borderNormal: { borderColor: '#9CA3AF' },
  borderError: { borderColor: '#EF4444' },
  disabledInput: { backgroundColor: '#E5E7EB', color: '#9CA3AF' },
  iconContainer: { position: 'absolute', right: 15 },
  errorText: { color: '#EF4444', fontSize: 12, marginTop: 5 },
});