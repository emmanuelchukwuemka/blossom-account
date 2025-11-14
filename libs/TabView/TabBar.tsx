import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import type { Route, TabBarProps, Scene } from './types';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export function TabBar<T extends Route>(props: TabBarProps<T>) {
  const {
    navigationState,
    position,
    jumpTo,
    layout,
    scrollEnabled = false,
    bounces = true,
    activeColor = '#2196F3',
    inactiveColor = '#757575',
    pressColor = 'rgba(0, 0, 0, 0.08)',
    pressOpacity = Platform.select({ ios: 0.2, default: 1 }),
    getLabelText = ({ route }: Scene<T>) => route.title,
    getAccessible = () => true,
    getAccessibilityLabel = ({ route }: Scene<T>) => route.accessibilityLabel,
    getTestID = ({ route }: Scene<T>) => route.testID,
    renderLabel,
    renderIcon,
    renderBadge,
    renderIndicator,
    renderTabBarItem,
    onTabPress,
    onTabLongPress,
    tabStyle,
    indicatorStyle,
    indicatorContainerStyle,
    labelStyle,
    contentContainerStyle,
    style,
    gap = 0,
  } = props;

  const { routes, index } = navigationState;

  // Default label renderer
  const defaultRenderLabel = ({ route, focused, color }: Scene<T> & { focused: boolean; color: string }) => {
    const label = getLabelText({ route });
    if (!label) return null;

    return (
      <Text
        style={[
          styles.label,
          labelStyle as any,
          { color },
          focused && styles.labelActive,
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    );
  };

  // Default indicator renderer
  const defaultRenderIndicator = () => {
    const indicatorAnimatedStyle = useAnimatedStyle(() => {
      const inputRange = routes.map((_, i) => i);
      const outputRange = routes.map((_, i) => (i * (100 / routes.length)));

      const translateX = interpolate(
        position.value,
        inputRange,
        outputRange,
        Extrapolation.CLAMP
      );

      return {
        transform: [{ translateX: `${translateX}%` }],
      };
    });

    return (
      <Animated.View
        style={[
          styles.indicator,
          { width: `${100 / routes.length}%` },
          indicatorAnimatedStyle,
          indicatorStyle,
        ]}
      />
    );
  };

  // Render individual tab
  const renderTab = (route: T, routeIndex: number) => {
    const focused = index === routeIndex;
    const color = focused ? activeColor : inactiveColor;

    const handlePress = () => {
      const scene = { route };
      
      if (onTabPress) {
        const event = {
          ...scene,
          addListener: () => ({ remove: () => {} }),
          removeListener: () => {},
        };
        onTabPress(event);
      }

      jumpTo(route.key);
    };

    const handleLongPress = () => {
      if (onTabLongPress) {
        onTabLongPress({ route });
      }
    };

    const opacityStyle = useAnimatedStyle(() => {
      const opacity = interpolate(
        position.value,
        [routeIndex - 1, routeIndex, routeIndex + 1],
        [0.7, 1, 0.7],
        Extrapolation.CLAMP
      );
      return { opacity };
    });

    if (renderTabBarItem) {
      return renderTabBarItem({
        key: route.key,
        route,
        position,
        navigationState,
        jumpTo,
        layout,
        activeColor,
        inactiveColor,
        pressColor,
        pressOpacity,
        getLabelText,
        getAccessible,
        getAccessibilityLabel,
        getTestID,
        renderLabel,
        renderIcon,
        renderBadge,
        onPress: handlePress,
        onLongPress: handleLongPress,
        labelStyle,
        style: tabStyle,
      });
    }

    const label = renderLabel
      ? renderLabel({ route, focused, color })
      : defaultRenderLabel({ route, focused, color });

    const icon = renderIcon ? renderIcon({ route, focused, color }) : null;
    const badge = renderBadge ? renderBadge({ route }) : null;

    return (
      <AnimatedTouchableOpacity
        key={route.key}
        onPress={handlePress}
        onLongPress={handleLongPress}
        accessible={getAccessible({ route })}
        accessibilityLabel={getAccessibilityLabel({ route })}
        accessibilityRole="tab"
        accessibilityState={{ selected: focused }}
        testID={getTestID({ route })}
        style={[
          styles.tab,
          scrollEnabled && styles.tabScrollable,
          !scrollEnabled && { flex: 1 },
          opacityStyle,
          tabStyle,
        ]}
        activeOpacity={pressOpacity}
      >
        <View style={styles.tabContent}>
          {icon}
          {label}
          {badge && <View style={styles.badge}>{badge}</View>}
        </View>
      </AnimatedTouchableOpacity>
    );
  };

  const TabContainer = scrollEnabled ? ScrollView : View;
  const containerProps = scrollEnabled
    ? {
        horizontal: true,
        showsHorizontalScrollIndicator: false,
        bounces,
        contentContainerStyle: [styles.scrollContent, contentContainerStyle, { gap }],
      }
    : {
        style: [styles.tabBarContainer, { gap }],
      };

  return (
    <View style={[styles.tabBar, style]}>
      <TabContainer {...containerProps}>
        {routes.map((route, i) => renderTab(route, i))}
      </TabContainer>
      <View style={[styles.indicatorContainer, indicatorContainerStyle]}>
        {renderIndicator ? renderIndicator({ navigationState, position, layout, jumpTo }) : defaultRenderIndicator()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabBarContainer: {
    flexDirection: 'row',
  },
  scrollContent: {
    flexDirection: 'row',
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 48,
  },
  tabScrollable: {
    minWidth: 90,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  labelActive: {
    fontWeight: '700',
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  indicator: {
    height: '100%',
    backgroundColor: '#2196F3',
  },
  badge: {
    marginLeft: 4,
  },
});

export default TabBar;