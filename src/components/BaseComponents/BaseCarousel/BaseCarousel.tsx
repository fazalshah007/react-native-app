import { Dimensions, StyleSheet, View, ViewToken } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import SliderScreen from './SliderScreen'
import { CarouselType } from '@/types/type'
import Animated, { scrollTo, useAnimatedRef, useAnimatedScrollHandler, useDerivedValue, useSharedValue } from 'react-native-reanimated'
import CarouselPaginatation from './CarouselPaginatation'

type Props = {
  itemList: CarouselType[];
  isData: boolean;
}
const { width } = Dimensions.get('screen')

const BaseCarousel = ({ itemList, isData }: Props) => {

  const [paginationIndex, setPaginationIndex] = useState(1)
  const [data, setdata] = useState(itemList)
  const scrollX = useSharedValue(0)
  const ref = useAnimatedRef<Animated.FlatList<any>>()
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const interval = useRef<NodeJS.Timeout>(undefined)
  const offset = useSharedValue(0)

  useEffect(() => {
    if (isAutoPlay === true) {
      interval.current = setInterval(() => {
        offset.value = offset.value + width
      }, 5000)
    } else {
      clearInterval(interval.current)
    }
    return () => {
      clearInterval(interval.current)
    }
  }, [isAutoPlay, offset, width])

  useDerivedValue(() => {
    scrollTo(ref, offset.value, 0, true)
  })

  const onScrollHandler = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = e.contentOffset.x;
    },
    onMomentumEnd: (e) => {
      offset.value = e.contentOffset.x;
    }
  })

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50
  }
  const onViewableItemsChanged = ({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems[0].index !== undefined && viewableItems[0].index !== null) {
      setPaginationIndex(viewableItems[0].index % itemList.length)
    }
  }

  const viewabilityConfigCallbackPairs = useRef([
    { viewabilityConfig, onViewableItemsChanged }
  ])

  return (
    <View style={[styles.container]}>
      <Animated.FlatList
        ref={ref}
        data={data}
        keyExtractor={(item, index) => `${item.id || index}-${index}`}
        renderItem={
          ({ item, index }) => (
            < SliderScreen item={item} index={index} scrollX={scrollX} isData={isData} />
          )}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onScroll={onScrollHandler}
        scrollEventThrottle={16}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
        onEndReached={() => setdata([...data, ...itemList])}
        onEndReachedThreshold={0.5}
        onScrollBeginDrag={() => {
          setIsAutoPlay(false)
        }}
        onScrollEndDrag={() => {
          setIsAutoPlay(true)
        }}
      />
      <CarouselPaginatation items={itemList} paginationIndex={paginationIndex} scrollX={scrollX} />
    </View>
  )
}

export default BaseCarousel

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center'
  }
})