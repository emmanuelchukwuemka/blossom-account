import React, { useEffect, useRef, useState, useCallback } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const { width } = Dimensions.get("window");

interface CustomPagerProps<T> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  autoScroll?: boolean;
  interval?: number;
  height?: number;
  onIndexChange?: (index: number) => void;
}

const CustomPager = <T,>({
  data,
  renderItem,
  autoScroll = true,
  interval = 5000,
  height = 200,
  onIndexChange,
}: CustomPagerProps<T>) => {
  const scrollX = useSharedValue(0);
  const scrollRef = useRef<Animated.ScrollView>(null);
  const [index, setIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null | any>(null);

  // Auto scroll logic
  const startAutoScroll = useCallback(() => {
    if (!autoScroll) return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      runOnJS(setIndex)((prev) => {
        const next = (prev + 1) % data.length;
        scrollRef.current?.scrollTo({ x: next * width, animated: true });
        onIndexChange?.(next);
        return next;
      });
    }, interval);
  }, [autoScroll, data.length, interval, onIndexChange]);

  // useEffect(() => {
  //   startAutoScroll();
  //   return () => {
  //     if (intervalRef.current) clearInterval(intervalRef.current);
  //   };
  // }, [startAutoScroll]);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleMomentumScrollEnd = (event: any) => {
    const newIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setIndex(newIndex);
    onIndexChange?.(newIndex);
  };

  return (
    <GestureHandlerRootView>
      <View style={[styles.container, { height }]}>
        <Animated.ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          onScroll={scrollHandler}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          scrollEventThrottle={16}
        >
          {data.map((item, i) => (
            <View key={i.toString()} style={{ width:width*0.92, height,marginLeft:5 }}>
              {renderItem(item, i)}
            </View>
          ))}
        </Animated.ScrollView>

        
      </View>
    </GestureHandlerRootView>
  );
};

export default CustomPager;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    overflow: "hidden",
  },
  dotsContainer: {
    position: "absolute",
    bottom: 10,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#fff",
    marginHorizontal: 4,
  },
});
