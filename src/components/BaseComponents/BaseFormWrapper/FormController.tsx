import { hp, wp } from '@/utils/responsive';
import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

const FormContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <KeyboardAwareScrollView
      bottomOffset={50}
      style={{ flex: 1, width: '100%' }}
      contentContainerStyle={{ 
        paddingHorizontal: wp(5), 
        paddingBottom: hp(5), 
        flexGrow: 1,
        justifyContent: 'center'
    }}
      keyboardShouldPersistTaps="handled" 
    >
      {children}
    </KeyboardAwareScrollView>
  );
};

export default FormContainer;