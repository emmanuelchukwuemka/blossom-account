import type { ReactElement, ReactNode } from 'react';
import type { ViewStyle, StyleProp } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

export interface Route {
  key: string;
  title?: string;
  icon?: string | ((props: { focused: boolean; color: string }) => ReactNode);
  accessible?: boolean;
  accessibilityLabel?: string;
  testID?: string;
  [key: string]: any;
}

export interface NavigationState<T extends Route = Route> {
  index: number;
  routes: T[];
}

export interface Layout {
  width: number;
  height: number;
}

export interface SceneRendererProps {
  layout: Layout;
  position: SharedValue<number>;
  jumpTo: (key: string) => void;
}

export interface Scene<T extends Route> {
  route: T;
}

export interface EventEmitterProps {
  addListener: (type: string, listener: (...args: any[]) => void) => { remove: () => void };
  removeListener: (type: string, listener: (...args: any[]) => void) => void;
}

export type RenderScene<T extends Route> = (
  props: Scene<T> & {
    jumpTo: (key: string) => void;
    position: SharedValue<number>;
  }
) => ReactNode;

export type TabBarPosition = 'top' | 'bottom';

export interface TabViewProps<T extends Route> {
  /**
   * State for the tab view. The state should contain the following properties:
   * - index: a number representing the index of the active route in the routes array
   * - routes: an array containing a list of route objects
   */
  navigationState: NavigationState<T>;

  /**
   * Callback which is called on tab change.
   * Receives the index of the new tab as an argument.
   */
  onIndexChange: (index: number) => void;

  /**
   * Callback which returns a react element to render as the page for the tab.
   */
  renderScene: RenderScene<T>;

  /**
   * Callback which returns a react element to render as the tab bar.
   */
  renderTabBar?: (
    props: SceneRendererProps & {
      navigationState: NavigationState<T>;
    }
  ) => ReactNode;

  /**
   * Callback which returns a react element to render for routes that haven't been rendered yet.
   * Receives an object containing the route as the argument.
   * The lazy prop also needs to be enabled.
   */
  renderLazyPlaceholder?: (props: Scene<T>) => ReactNode;

  /**
   * Whether to lazily render tabs as needed instead of rendering them upfront.
   * @default false
   */
  lazy?: boolean;

  /**
   * When lazy is enabled, you can specify how many adjacent routes should be preloaded in advance.
   * @default 0
   */
  lazyPreloadDistance?: number;

  /**
   * Whether the keyboard gets dismissed in response to a drag.
   * - 'auto': the keyboard is dismissed when the index changes
   * - 'on-drag': the keyboard is dismissed when a drag begins
   * - 'none': drags do not dismiss the keyboard
   * @default 'auto'
   */
  keyboardDismissMode?: 'auto' | 'on-drag' | 'none';

  /**
   * Whether to enable swipe gestures.
   * @default true
   */
  swipeEnabled?: boolean;

  /**
   * Whether to enable page change animation.
   * @default true
   */
  animationEnabled?: boolean;

  /**
   * Object containing the initial height and width of the screens.
   * Passing this will improve the initial rendering performance.
   */
  initialLayout?: Partial<Layout>;

  /**
   * Position of the tab bar in the tab view.
   * @default 'top'
   */
  tabBarPosition?: TabBarPosition;

  /**
   * Style to apply to the view wrapping each screen.
   * You can pass this to override some default styles such as overflow clipping.
   */
  sceneContainerStyle?: StyleProp<ViewStyle>;

  /**
   * Style to apply to the tab view container.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Callback which is called when the swipe gesture starts.
   */
  onSwipeStart?: () => void;

  /**
   * Callback which is called when the swipe gesture ends.
   */
  onSwipeEnd?: () => void;

  /**
   * A value that changes whether the individual scenes should be clipped.
   * @default false
   */
  removeClippedSubviews?: boolean;
}

// TabBar types
export interface TabBarProps<T extends Route> extends SceneRendererProps {
  navigationState: NavigationState<T>;
  scrollEnabled?: boolean;
  bounces?: boolean;
  activeColor?: string;
  inactiveColor?: string;
  pressColor?: string;
  pressOpacity?: number;
  getLabelText?: (scene: Scene<T>) => string | undefined;
  getAccessible?: (scene: Scene<T>) => boolean | undefined;
  getAccessibilityLabel?: (scene: Scene<T>) => string | undefined;
  getTestID?: (scene: Scene<T>) => string | undefined;
  renderLabel?: (
    scene: Scene<T> & {
      focused: boolean;
      color: string;
    }
  ) => ReactNode;
  renderIcon?: (
    scene: Scene<T> & {
      focused: boolean;
      color: string;
    }
  ) => ReactNode;
  renderBadge?: (scene: Scene<T>) => ReactNode;
  renderIndicator?: (props: TabBarIndicatorProps<T>) => ReactNode;
  renderTabBarItem?: (
    props: TabBarItemProps<T> & {
      key: string;
    }
  ) => ReactNode;
  onTabPress?: (scene: Scene<T> & EventEmitterProps) => void;
  onTabLongPress?: (scene: Scene<T>) => void;
  tabStyle?: StyleProp<ViewStyle>;
  indicatorStyle?: StyleProp<ViewStyle>;
  indicatorContainerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  gap?: number;
}

export interface TabBarIndicatorProps<T extends Route> extends SceneRendererProps {
  navigationState: NavigationState<T>;
  width?: string | number;
  style?: StyleProp<ViewStyle>;
  getTabWidth?: (index: number) => number;
}

export interface TabBarItemProps<T extends Route>
  extends SceneRendererProps,
    Scene<T> {
  navigationState: NavigationState<T>;
  activeColor?: string;
  inactiveColor?: string;
  pressColor?: string;
  pressOpacity?: number;
  getLabelText?: (scene: Scene<T>) => string | undefined;
  getAccessible?: (scene: Scene<T>) => boolean | undefined;
  getAccessibilityLabel?: (scene: Scene<T>) => string | undefined;
  getTestID?: (scene: Scene<T>) => string | undefined;
  renderLabel?: (
    scene: Scene<T> & {
      focused: boolean;
      color: string;
    }
  ) => ReactNode;
  renderIcon?: (
    scene: Scene<T> & {
      focused: boolean;
      color: string;
    }
  ) => ReactNode;
  renderBadge?: (scene: Scene<T>) => ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  labelStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
}