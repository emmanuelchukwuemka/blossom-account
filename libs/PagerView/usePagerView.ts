import { useRef, useState, useCallback, useMemo } from 'react';
import { useSharedValue, useAnimatedScrollHandler } from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import PagerView from './index';
import type { 
  PagerViewRef, 
  PageScrollEvent, 
  PageSelectedEvent, 
  PageScrollStateChangedEvent,
  PageScrollState 
} from './types';

const AnimatedPagerView = Animated.createAnimatedComponent(PagerView);

export interface UsePagerViewOptions {
  /**
   * Total number of pages in the pager
   */
  pagesAmount: number;

  /**
   * Initial page index
   * @default 0
   */
  initialPage?: number;

  /**
   * Enable overdrag on iOS
   * @default false
   */
  overdragEnabled?: boolean;

  /**
   * Enable scrolling
   * @default true
   */
  scrollEnabled?: boolean;
}

export interface UsePagerViewReturn {
  /**
   * Animated PagerView component
   */
  AnimatedPagerView: typeof AnimatedPagerView;

  /**
   * Ref to control the pager imperatively
   */
  ref: React.RefObject<PagerViewRef>;

  /**
   * Array of page indices
   */
  pages: number[];

  /**
   * Current active page index
   */
  activePage: number;

  /**
   * Current scroll offset (0-1)
   */
  offset: number;

  /**
   * Current scroll position
   */
  position: number;

  /**
   * Current scroll state
   */
  scrollState: PageScrollState;

  /**
   * Whether overdrag is enabled
   */
  overdragEnabled: boolean;

  /**
   * Whether scrolling is enabled
   */
  scrollEnabled: boolean;

  /**
   * Page scroll event handler
   */
  onPageScroll: (event: PageScrollEvent) => void;

  /**
   * Page selected event handler
   */
  onPageSelected: (event: PageSelectedEvent) => void;

  /**
   * Page scroll state changed event handler
   */
  onPageScrollStateChanged: (event: PageScrollStateChangedEvent) => void;

  /**
   * Navigate to a specific page with animation
   */
  setPage: (page: number) => void;

  /**
   * Navigate to a specific page without animation
   */
  setPageWithoutAnimation: (page: number) => void;

  /**
   * Navigate to the next page
   */
  goToNextPage: () => void;

  /**
   * Navigate to the previous page
   */
  goToPreviousPage: () => void;

  /**
   * Enable/disable scrolling imperatively
   */
  setScrollEnabled: (enabled: boolean) => void;

  /**
   * Toggle overdrag
   */
  toggleOverdrag: () => void;
}

export function usePagerView(options: UsePagerViewOptions): UsePagerViewReturn {
  const {
    pagesAmount,
    initialPage = 0,
    overdragEnabled: initialOverdrag = false,
    scrollEnabled: initialScrollEnabled = true,
  } = options;

  const ref = useRef<PagerViewRef>(null);
  const [activePage, setActivePage] = useState(initialPage);
  const [offset, setOffset] = useState(0);
  const [position, setPosition] = useState(initialPage);
  const [scrollState, setScrollState] = useState<PageScrollState>('idle');
  const [overdragEnabled, setOverdragEnabled] = useState(initialOverdrag);
  const [scrollEnabled, setScrollEnabledState] = useState(initialScrollEnabled);

  // Shared values for animated handlers
  const offsetValue = useSharedValue(0);
  const positionValue = useSharedValue(initialPage);

  // Generate pages array
  const pages = useMemo(() => Array.from({ length: pagesAmount }, (_, i) => i), [pagesAmount]);

  // Event handlers
  const onPageScroll = useCallback((event: PageScrollEvent) => {
    const { offset: newOffset, position: newPosition } = event.nativeEvent;
    setOffset(newOffset);
    setPosition(newPosition);
    offsetValue.value = newOffset;
    positionValue.value = newPosition;
  }, [offsetValue, positionValue]);

  const onPageSelected = useCallback((event: PageSelectedEvent) => {
    const { position: newPosition } = event.nativeEvent;
    setActivePage(newPosition);
  }, []);

  const onPageScrollStateChanged = useCallback(
    (event: PageScrollStateChangedEvent) => {
      const { pageScrollState } = event.nativeEvent;
      setScrollState(pageScrollState);
    },
    []
  );

  // Navigation methods
  const setPage = useCallback((page: number) => {
    if (page >= 0 && page < pagesAmount) {
      ref.current?.setPage(page);
    }
  }, [pagesAmount]);

  const setPageWithoutAnimation = useCallback((page: number) => {
    if (page >= 0 && page < pagesAmount) {
      ref.current?.setPageWithoutAnimation(page);
    }
  }, [pagesAmount]);

  const goToNextPage = useCallback(() => {
    if (activePage < pagesAmount - 1) {
      setPage(activePage + 1);
    }
  }, [activePage, pagesAmount, setPage]);

  const goToPreviousPage = useCallback(() => {
    if (activePage > 0) {
      setPage(activePage - 1);
    }
  }, [activePage, setPage]);

  const setScrollEnabled = useCallback((enabled: boolean) => {
    ref.current?.setScrollEnabled(enabled);
    setScrollEnabledState(enabled);
  }, []);

  const toggleOverdrag = useCallback(() => {
    setOverdragEnabled((prev) => !prev);
  }, []);

  return {
    AnimatedPagerView,
    ref,
    pages,
    activePage,
    offset,
    position,
    scrollState,
    overdragEnabled,
    scrollEnabled,
    onPageScroll,
    onPageSelected,
    onPageScrollStateChanged,
    setPage,
    setPageWithoutAnimation,
    goToNextPage,
    goToPreviousPage,
    setScrollEnabled,
    toggleOverdrag,
  };
}