import { Dimensions, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { CarouselType } from '@/types/type';
import Animated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated';

type Props = {
    item: CarouselType;
    index: number;
    scrollX: SharedValue<number>;
    isData: boolean
}

const width = Dimensions.get('screen').width

const SliderScreen = ({ item, index, scrollX, isData }: Props) => {
    const sliderScreenAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    translateX: interpolate(
                        scrollX.value,
                        [(index - 1) * width, index * width, (index + 1) * width],
                        [-width * 0.10, 0, width * 0.10],
                        Extrapolation.CLAMP
                    )
                }
            ]
        }
    })
    return (
        <Animated.View style={[styles.screenContainer, sliderScreenAnimatedStyle]}>
            {
                isData && (
                    <View>
                        <Text style={styles.text}>{item.title}</Text>
                        <Text style={styles.description}>{item.description}</Text>
                    </View>
                )
            }
            <Image source={item.imageURL} style={{ width: width, height: 200 }} />
        </Animated.View>
    )
}

export default SliderScreen

const styles = StyleSheet.create({
    screenContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        width: width,
    },
    forground: {
        position: 'absolute',
        width: width,
        height: 200,
        backgroundColor: 'rgba(0, 0, 0, 0.3)'
    },
    text: {
        fontSize: 25,
        color: 'white',
        fontWeight: '600',
    },
    description: {
        fontSize: 16,
        color: 'white',
        marginVertical: 10
    },
})