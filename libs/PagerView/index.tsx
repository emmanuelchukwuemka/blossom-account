import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useCallback,
  Children,
  ReactElement,
} from 'react';
import { View, StyleSheet, LayoutChangeEvent } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  withTiming,
  runOnJS,
  scrollTo,
  useAnimatedRef,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import type {
  PagerViewProps,
  PagerViewRef,
  PageScrollEvent,
  PageSelectedEvent,
  PageScrollStateChangedEvent,
  PageScrollStateChangedNativeEvent,
} from './types';

const PagerView = forwardRef<PagerViewRef, PagerViewProps>(
  (
    {
      initialPage = 0,
      scrollEnabled = true,
      onPageScroll,
      onPageScrollStateChanged,
      onPageSelected,
      pageMargin = 0,
      orientation = 'horizontal',
      overdrag = false,
      layoutDirection = 'locale',
      offscreenPageLimit = 1,
      overScrollMode = 'auto',
      keyboardDismissMode = 'none',
      children,
      style,
      ...restProps
    },
    ref
  ) => {
    const scrollViewRef = useAnimatedRef<Animated.ScrollView>();
    const translationX = useSharedValue(0);
    const translationY = useSharedValue(0);
    const offsetX = useSharedValue(0);
    const offsetY = useSharedValue(0);
    const currentPage = useSharedValue(initialPage);
    const isScrolling = useSharedValue(false);
    const scrollState = useSharedValue<'idle' | 'dragging' | 'settling'>('idle');
    const containerWidth = useSharedValue(0);
    const containerHeight = useSharedValue(0);
    const scrollEnabledValue = useSharedValue(scrollEnabled);

    const childrenArray = useMemo(() => Children.toArray(children), [children]);
    const pageCount = childrenArray.length;

    const isHorizontal = orientation === 'horizontal';
    const isRTL = layoutDirection === 'rtl';

    // Handle scroll state changes
    const handleScrollStateChange = useCallback(
      (state: 'idle' | 'dragging' | 'settling') => {
        if (onPageScrollStateChanged) {
          const event: PageScrollStateChangedEvent = {
            nativeEvent: {
              pageScrollState: state,
            } as PageScrollStateChangedNativeEvent,
          };
          onPageScrollStateChanged(event);
        }
      },
      [onPageScrollStateChanged]
    );

    // Handle page selected
    const handlePageSelected = useCallback(
      (position: number) => {
        if (onPageSelected) {
          const event: PageSelectedEvent = {
            nativeEvent: {
              position,
            },
          };
          onPageSelected(event);
        }
      },
      [onPageSelected]
    );

    // Scroll handler for ScrollView
    const scrollHandler = useAnimatedScrollHandler({
      onScroll: (event) => {
        const offset = isHorizontal ? event.contentOffset.x : event.contentOffset.y;
        const size = isHorizontal ? containerWidth.value : containerHeight.value;
        
        if (size === 0) return;

        const totalSize = size + pageMargin;
        const position = Math.floor(offset / totalSize);
        const pageOffset = (offset % totalSize) / totalSize;

        if (onPageScroll) {
          runOnJS(onPageScroll)({
            nativeEvent: {
              offset: pageOffset,
              position: Math.max(0, Math.min(position, pageCount - 1)),
            },
          } as PageScrollEvent);
        }

        // Update current page when scroll settles
        const newPage = Math.round(offset / totalSize);
        if (newPage !== currentPage.value && newPage >= 0 && newPage < pageCount) {
          currentPage.value = newPage;
          if (scrollState.value === 'settling' || scrollState.value === 'idle') {
            runOnJS(handlePageSelected)(newPage);
          }
        }
      },
      onBeginDrag: () => {
        scrollState.value = 'dragging';
        runOnJS(handleScrollStateChange)('dragging');
      },
      onEndDrag: () => {
        scrollState.value = 'settling';
        runOnJS(handleScrollStateChange)('settling');
      },
      onMomentumEnd: () => {
        scrollState.value = 'idle';
        runOnJS(handleScrollStateChange)('idle');
      },
    });

    // Pan gesture for custom overdrag behavior
    const panGesture = Gesture.Pan()
      .enabled(scrollEnabledValue.value)
      .onUpdate((event) => {
        if (isHorizontal) {
          translationX.value = event.translationX;
        } else {
          translationY.value = event.translationY;
        }
      })
      .onEnd(() => {
        translationX.value = withTiming(0);
        translationY.value = withTiming(0);
      });

    // Layout handler
    const handleLayout = (event: LayoutChangeEvent) => {
      const { width, height } = event.nativeEvent.layout;
      containerWidth.value = width;
      containerHeight.value = height;

      // Scroll to initial page after layout
      if (initialPage > 0 && initialPage < pageCount) {
        const offset = initialPage * (isHorizontal ? width : height);
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({
            x: isHorizontal ? offset : 0,
            y: isHorizontal ? 0 : offset,
            animated: false,
          });
        }, 0);
      }
    };

    // Imperative methods
    useImperativeHandle(
      ref,
      () => ({
        setPage: (index: number) => {
          'worklet';
          if (index < 0 || index >= pageCount) return;
          
          const size = isHorizontal ? containerWidth.value : containerHeight.value;
          const offset = index * (size + pageMargin);
          
          if (scrollViewRef.current) {
            scrollTo(scrollViewRef, isHorizontal ? offset : 0, isHorizontal ? 0 : offset, true);
          }
          currentPage.value = index;
          runOnJS(handlePageSelected)(index);
        },
        setPageWithoutAnimation: (index: number) => {
          'worklet';
          if (index < 0 || index >= pageCount) return;
          
          const size = isHorizontal ? containerWidth.value : containerHeight.value;
          const offset = index * (size + pageMargin);
          
          if (scrollViewRef.current) {
            scrollTo(scrollViewRef, isHorizontal ? offset : 0, isHorizontal ? 0 : offset, false);
          }
          currentPage.value = index;
          runOnJS(handlePageSelected)(index);
        },
        setScrollEnabled: (enabled: boolean) => {
          'worklet';
          scrollEnabledValue.value = enabled;
        },
      }),
      [pageCount, isHorizontal, pageMargin, handlePageSelected]
    );

    // Animated styles for pages
    const renderPages = () => {
      return childrenArray.map((child, index) => {
        const pageStyle = [
          styles.page,
          {
            width: isHorizontal ? '100%' : undefined,
            height: isHorizontal ? undefined : '100%',
            marginRight: isHorizontal && index < pageCount - 1 ? pageMargin : 0,
            marginBottom: !isHorizontal && index < pageCount - 1 ? pageMargin : 0,
          },
        ];

        return (
          <View key={(child as ReactElement).key || index} style={pageStyle as any} collapsable={false}>
            {child}
          </View>
        );
      });
    };

    const contentContainerStyle = useMemo(
      () => ({
        flexDirection: isHorizontal ? ('row' as const) : ('column' as const),
      }),
      [isHorizontal]
    );

    return (
      <View style={[styles.container, style]} onLayout={handleLayout} {...restProps}>
        <Animated.ScrollView
          ref={scrollViewRef}
          horizontal={isHorizontal}
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          scrollEnabled={scrollEnabled}
          scrollEventThrottle={16}
          onScroll={scrollHandler}
          contentContainerStyle={contentContainerStyle}
          bounces={overdrag}
          overScrollMode={overScrollMode}
          directionalLockEnabled
        >
          {renderPages()}
        </Animated.ScrollView>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  page: {
    width: '100%',
    height: '100%',
  },
});

PagerView.displayName = 'PagerView';

export default PagerView;