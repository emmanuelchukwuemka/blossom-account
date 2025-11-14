# PagerView

A complete replacement for `react-native-pager-view` built with React Native Reanimated. This implementation provides identical API and behavior to the original library.

## Features

✅ **100% API Compatible** - Drop-in replacement for `react-native-pager-view`  
✅ **Reanimated Powered** - Smooth 60fps animations  
✅ **TypeScript Support** - Full type definitions included  
✅ **All Props Supported** - All original props and methods implemented  
✅ **usePagerView Hook** - Convenient state management hook  
✅ **Cross-Platform** - Works on iOS and Android  

## Installation

### 1. Copy the PagerView folder to your project

```bash
cp -r PagerView your-project/src/components/
```

### 2. Install dependencies

```bash
npm install react-native-reanimated react-native-gesture-handler
# or
yarn add react-native-reanimated react-native-gesture-handler
```

### 3. Configure Reanimated

Add Reanimated's Babel plugin to your `babel.config.js`:

```js
module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: ['react-native-reanimated/plugin'],
};
```

**Important:** The Reanimated plugin must be listed last.

### 4. Wrap your app with GestureHandlerRootView

```tsx
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* Your app content */}
    </GestureHandlerRootView>
  );
}
```

## Usage

### Basic Example

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PagerView from './components/PagerView';

export default function App() {
  return (
    <PagerView style={styles.pagerView} initialPage={0}>
      <View style={styles.page} key="1">
        <Text>First page</Text>
      </View>
      <View style={styles.page} key="2">
        <Text>Second page</Text>
      </View>
      <View style={styles.page} key="3">
        <Text>Third page</Text>
      </View>
    </PagerView>
  );
}

const styles = StyleSheet.create({
  pagerView: {
    flex: 1,
  },
  page: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
```

### Using Refs (Imperative API)

```tsx
import React, { useRef } from 'react';
import { View, Text, Button } from 'react-native';
import PagerView, { PagerViewRef } from './components/PagerView';

export default function App() {
  const pagerRef = useRef<PagerViewRef>(null);

  return (
    <View style={{ flex: 1 }}>
      <PagerView ref={pagerRef} style={{ flex: 1 }}>
        <View key="1"><Text>Page 1</Text></View>
        <View key="2"><Text>Page 2</Text></View>
        <View key="3"><Text>Page 3</Text></View>
      </PagerView>
      
      <Button title="Go to page 2" onPress={() => pagerRef.current?.setPage(1)} />
      <Button title="Go to page 3 (no animation)" onPress={() => pagerRef.current?.setPageWithoutAnimation(2)} />
      <Button title="Disable scroll" onPress={() => pagerRef.current?.setScrollEnabled(false)} />
    </View>
  );
}
```

### Using the usePagerView Hook

```tsx
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { usePagerView } from './components/PagerView/usePagerView';

export default function App() {
  const pager = usePagerView({ pagesAmount: 5 });

  return (
    <View style={styles.container}>
      <pager.AnimatedPagerView
        ref={pager.ref}
        style={styles.pagerView}
        onPageScroll={pager.onPageScroll}
        onPageSelected={pager.onPageSelected}
        onPageScrollStateChanged={pager.onPageScrollStateChanged}
        overdrag={pager.overdragEnabled}
        scrollEnabled={pager.scrollEnabled}
      >
        {pager.pages.map((_, index) => (
          <View key={index} style={styles.page}>
            <Text style={styles.text}>Page {index + 1}</Text>
          </View>
        ))}
      </pager.AnimatedPagerView>

      <View style={styles.controls}>
        <Text>Active Page: {pager.activePage + 1}</Text>
        <Text>Scroll State: {pager.scrollState}</Text>
        <Button title="Previous" onPress={pager.goToPreviousPage} />
        <Button title="Next" onPress={pager.goToNextPage} />
        <Button 
          title={pager.scrollEnabled ? "Disable Scroll" : "Enable Scroll"} 
          onPress={() => pager.setScrollEnabled(!pager.scrollEnabled)} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  pagerView: { flex: 1 },
  page: { justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 24 },
  controls: { padding: 20 },
});
```

### With Reanimated Event Handler

```tsx
import React from 'react';
import { View, Text } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  useAnimatedScrollHandler 
} from 'react-native-reanimated';
import PagerView from './components/PagerView';

const AnimatedPagerView = Animated.createAnimatedComponent(PagerView);

export default function App() {
  const offset = useSharedValue(0);
  const position = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      offset.value = event.nativeEvent.offset;
      position.value = event.nativeEvent.position;
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 1 - offset.value,
  }));

  return (
    <AnimatedPagerView 
      style={{ flex: 1 }} 
      onPageScroll={scrollHandler}
    >
      <Animated.View style={[{ flex: 1 }, animatedStyle]}>
        <Text>Animated Page 1</Text>
      </Animated.View>
      <View><Text>Page 2</Text></View>
    </AnimatedPagerView>
  );
}
```

## API Reference

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `initialPage` | `number` | `0` | Index of initial page that should be selected |
| `scrollEnabled` | `boolean` | `true` | Should pager view scroll when scroll enabled |
| `onPageScroll` | `(event: PageScrollEvent) => void` | - | Executed when transitioning between pages |
| `onPageScrollStateChanged` | `(event: PageScrollStateChangedEvent) => void` | - | Called when page scrolling state has changed |
| `onPageSelected` | `(event: PageSelectedEvent) => void` | - | Called when ViewPager finishes navigating to selected page |
| `pageMargin` | `number` | `0` | Blank space to be shown between pages |
| `keyboardDismissMode` | `'none' \| 'on-drag'` | `'none'` | Determines keyboard dismiss behavior |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Scrolling orientation |
| `overScrollMode` | `'auto' \| 'always' \| 'never'` | `'auto'` | Over-scroll mode (Android) |
| `offscreenPageLimit` | `number` | `1` | Number of pages retained on each side (Android) |
| `overdrag` | `boolean` | `false` | Allow overscrolling at boundaries (iOS) |
| `layoutDirection` | `'ltr' \| 'rtl' \| 'locale'` | `'locale'` | Layout direction |

### Methods (Ref)

| Method | Description |
|--------|-------------|
| `setPage(index: number)` | Scroll to specific page with animation |
| `setPageWithoutAnimation(index: number)` | Scroll to specific page without animation |
| `setScrollEnabled(enabled: boolean)` | Enable/disable scrolling imperatively |

### Types

All TypeScript types are exported from the package:

```tsx
import PagerView, {
  PagerViewRef,
  PagerViewProps,
  PageScrollEvent,
  PageSelectedEvent,
  PageScrollStateChangedEvent,
  Orientation,
  LayoutDirection,
  OverScrollMode,
  KeyboardDismissMode,
} from './components/PagerView';
```

## Important Notes

1. **Children must be View components** - Each child of PagerView must be a `<View>` component
2. **Set collapsable={false}** - On Android, if a View has children, set `collapsable={false}` to prevent issues
3. **Don't use flex: 1 on children** - Use `width: '100%', height: '100%'` instead
4. **Keys are required** - Each child should have a unique `key` prop

## File Structure

```
PagerView/
├── index.tsx           # Main PagerView component
├── types.ts           # TypeScript type definitions
├── usePagerView.ts    # Hook for easier state management
└── README.md          # This file
```

## Differences from Original

This implementation is functionally identical to `react-native-pager-view`, but:

- Built with Reanimated instead of native modules
- Pure JavaScript/TypeScript (no native code)
- Easier to modify and customize
- No need for native linking

## Performance

This implementation uses Reanimated's worklet-based animations, ensuring:

- 60fps smooth scrolling
- Minimal JavaScript thread impact
- Native gesture handling
- Optimized re-renders

## License

MIT

## Credits

Built as a drop-in replacement for [react-native-pager-view](https://github.com/callstack/react-native-pager-view) by Callstack.