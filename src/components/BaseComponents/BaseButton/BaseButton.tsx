import { ActivityIndicator, StyleSheet, Text, TextStyle, TouchableOpacity, TouchableOpacityProps, View, ViewStyle } from 'react-native'
import React from 'react'
import { Palette } from '@/constants';


type variantProps = 'primary' | 'secondary' | 'danger'
type SizeProps = 'sm' | 'md' | 'full';

declare interface BaseButtonProps extends TouchableOpacityProps {
    label: string;
    isLoading?: boolean;
    variant?: variantProps;
    size?: SizeProps;
}

const variants: Record<variantProps, { button: ViewStyle; text: TextStyle }> = {
    primary: {
        button: { backgroundColor: Palette.primary },
        text: { color: Palette.primaryForeground }
    },
    secondary: {
        button: { backgroundColor: 'rgba(0,0,0,0.0)', borderWidth: 2, borderColor: Palette.secondaryForeground },
        text: { color: Palette.secondaryForeground }
    },
    danger: {
        button: { backgroundColor: Palette.danger },
        text: { color: Palette.dangerForeground }
    }
}

const sizes: Record<SizeProps, ViewStyle> = {
    sm: {
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    md: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        width: '50%',
    },
    full: {
        width: '100%',
        paddingVertical: 15,
    },
} as const;

const BaseButton = ({
    isLoading = false,
    label,
    size = 'sm',
    variant = 'primary',
    style,
    ...props
}: BaseButtonProps) => {
    return (
        <TouchableOpacity
            disabled={isLoading}
            style={[
                styles.baseButton,
                variants[variant].button,
                sizes[size],
                style
            ]}
            {...props}
        >
            <Text
                style={[
                    styles.baseText,
                    variants[variant].text
                ]}
            >{isLoading ? (
                <View style={{ flexDirection: 'row', gap: 8 }}>
                    <Text style={[variants[variant].text]}>Loading</Text>
                    <ActivityIndicator color={variants[variant].text.color} />
                </View>
            ) : label}</Text>
        </TouchableOpacity>
    )
}

export default BaseButton

const styles = StyleSheet.create({
    baseButton: {
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    baseText: {

    },
})
