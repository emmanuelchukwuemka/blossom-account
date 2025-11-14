import React, { useState, useEffect, useMemo } from 'react';
import { View, StyleSheet, LayoutChangeEvent } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import type {
  NavigationState,
  Route,
  SceneRendererProps,
  TabViewProps,
  Layout,
} from './types';

export function TabView<T extends Route>(props: TabViewProps<T>) {
  const {
    navigationState,
    onIndexChange,
    renderScene,
    renderTabBar,
    renderLazyPlaceholder,
    lazy = false,
    lazyPreloadDistance = 0,
    keyboardDismissMode = 'auto',
    swipeEnabled = false,
    animationEnabled = true,
    initialLayout,
    tabBarPosition = 'top',
    sceneContainerStyle,
    style,
    onSwipeStart,
    onSwipeEnd,
    removeClippedSubviews = false,
  } = props;

  const { index, routes } = navigationState;
  const [layout, setLayout] = useState<Layout>(
    initialLayout || { width: 0, height: 0 } as any
  );
  const [loadedRoutes, setLoadedRoutes] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    initial.add(routes[index].key);
    return initial;
  });

  // Animated value for position
  const position = useSharedValue(index);

  // Update position when index changes
  useEffect(() => {
    if (animationEnabled) {
      position.value = withTiming(index, {
        duration: 250,
        easing: Easing.out(Easing.cubic),
      });
    } else {
      position.value = index;
    }
  }, [index, animationEnabled, position]);

  // Handle lazy loading
  useEffect(() => {
    if (!lazy) {
      // Load all routes if not lazy
      setLoadedRoutes(new Set(routes.map((route) => route.key)));
      return;
    }

    // Load current route and adjacent routes based on preload distance
    const newLoadedRoutes = new Set(loadedRoutes);
    for (
      let i = Math.max(0, index - lazyPreloadDistance);
      i <= Math.min(routes.length - 1, index + lazyPreloadDistance);
      i++
    ) {
      newLoadedRoutes.add(routes[i].key);
    }
    setLoadedRoutes(newLoadedRoutes);
  }, [index, routes, lazy, lazyPreloadDistance]);

  // Handle layout
  const handleLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (layout.width !== width || layout.height !== height) {
      setLayout({ width, height });
    }
  };

  // Jump to specific tab
  const jumpTo = (key: string) => {
    const routeIndex = routes.findIndex((route) => route.key === key);
    if (routeIndex !== -1 && routeIndex !== index) {
      onIndexChange(routeIndex);
    }
  };

  // Scene renderer props
  const sceneRendererProps: SceneRendererProps = {
    layout,
    position,
    jumpTo,
  };

  // Render scenes
  const renderScenes = () => {
    return routes.map((route, i) => {
      const isFocused = i === index;
      const shouldLoad = lazy ? loadedRoutes.has(route.key) : true;

      const sceneStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
          position.value,
          [i - 1, i, i + 1],
          [0, 1, 0]
        );

        return {
          opacity: animationEnabled ? opacity : isFocused ? 1 : 0,
        };
      });

      return (
        <Animated.View
          key={route.key}
          style={[
            styles.scene,
            sceneStyle,
            sceneContainerStyle,
            {
              zIndex: isFocused ? 1 : 0,
              display: isFocused ? 'flex' : 'none',
            },
          ]}
          removeClippedSubviews={removeClippedSubviews}
          collapsable={false}
        >
          {shouldLoad ? (
            renderScene({
              route,
              jumpTo,
              position,
            })
          ) : renderLazyPlaceholder ? (
            renderLazyPlaceholder({ route })
          ) : null}
        </Animated.View>
      );
    });
  };

  const tabBar = useMemo(() => {
    if (renderTabBar) {
      return renderTabBar({
        ...sceneRendererProps,
        navigationState,
      });
    }
    return null;
  }, [renderTabBar, sceneRendererProps, navigationState]);

  return (
    <View style={[styles.container, style]} onLayout={handleLayout}>
      {tabBarPosition === 'top' && tabBar}
      <View style={styles.sceneContainer}>{renderScenes()}</View>
      {tabBarPosition === 'bottom' && tabBar}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  sceneContainer: {
    flex: 1,
  },
  scene: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
});

export default TabView;