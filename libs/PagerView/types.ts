import type { ReactNode } from 'react';
import type { ViewProps } from 'react-native';

export type Orientation = 'horizontal' | 'vertical';
export type LayoutDirection = 'ltr' | 'rtl' | 'locale';
export type OverScrollMode = 'auto' | 'always' | 'never';
export type KeyboardDismissMode = 'none' | 'on-drag';
export type PageScrollState = 'idle' | 'dragging' | 'settling';

export interface PageScrollEventData {
  position: number;
  offset: number;
}

export interface PageScrollEvent {
  nativeEvent: PageScrollEventData;
}

export interface PageSelectedEventData {
  position: number;
}

export interface PageSelectedEvent {
  nativeEvent: PageSelectedEventData;
}

export interface PageScrollStateChangedNativeEvent {
  pageScrollState: PageScrollState;
}

export interface PageScrollStateChangedEvent {
  nativeEvent: PageScrollStateChangedNativeEvent;
}

export interface PagerViewProps extends Omit<ViewProps, 'children'> {
  /**
   * Index of initial page that should be selected
   * @default 0
   */
  initialPage?: number;

  /**
   * Should pager view scroll, when scroll enabled
   * @default true
   */
  scrollEnabled?: boolean;

  /**
   * Executed when transitioning between pages (eitehr because the animation for
   * the requested page has changed or when the user is swiping/dragging between pages)
   */
  onPageScroll?: (event: PageScrollEvent) => void;

  /**
   * Function called when the page scrolling state has changed.
   * The page scrolling state can be in 3 states:
   * - idle: there is no interaction with the page scroller happening at the time
   * - dragging: there is currently an interaction with the page scroller
   * - settling: there was an interaction with the page scroller, and the page scroller is now finishing its closing or opening animation
   */
  onPageScrollStateChanged?: (event: PageScrollStateChangedEvent) => void;

  /**
   * This callback will be called once the ViewPager finishes navigating to the selected page
   */
  onPageSelected?: (event: PageSelectedEvent) => void;

  /**
   * Blank space to be shown between pages
   * @default 0
   */
  pageMargin?: number;

  /**
   * Determines whether the keyboard gets dismissed in response to a drag
   * @default 'none'
   */
  keyboardDismissMode?: KeyboardDismissMode;

  /**
   * Set horizontal or vertical scrolling orientation
   * @default 'horizontal'
   */
  orientation?: Orientation;

  /**
   * Used to override default value of overScroll mode.
   * Can be auto, always or never.
   * @default 'auto'
   * @platform android
   */
  overScrollMode?: OverScrollMode;

  /**
   * Set the number of pages that should be retained to either side of the currently visible page(s).
   * Pages beyond this limit will be recreated from the adapter when needed.
   * @default 1
   * @platform android
   */
  offscreenPageLimit?: number;

  /**
   * Allows for overscrolling after reaching the end or very beginning of pages
   * @default false
   * @platform ios
   */
  overdrag?: boolean;

  /**
   * Specifies layout direction.
   * Use ltr or rtl to set explicitly or locale to deduce from the default language script of a locale.
   * @default 'locale'
   */
  layoutDirection?: LayoutDirection;

  /**
   * Children elements - must be View components
   */
  children: ReactNode;
}

export interface PagerViewRef {
  /**
   * Function to scroll to a specific page in the PagerView.
   * Invalid index is ignored.
   */
  setPage: (index: number) => void;

  /**
   * Function to scroll to a specific page in the PagerView without animation.
   * Invalid index is ignored.
   */
  setPageWithoutAnimation: (index: number) => void;

  /**
   * A helper function to enable/disable scroll imperatively.
   * The recommended way is using the scrollEnabled prop, however, there might be
   * a case where an imperative solution is more useful (e.g. for not blocking an animation)
   */
  setScrollEnabled: (scrollEnabled: boolean) => void;
}

export type PagerViewRefType = PagerViewRef;