import React from 'react';
import { Stack, usePathname } from 'expo-router';
import { View, StyleSheet, StatusBar } from 'react-native';
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault';
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors';
import useNavHeight from 'bloomzonlive/hooks/useNavHeight';

export default function RootLayout() {
  const h = useNavHeight();
  const pathname = usePathname(); // 👈 current route path

  // 🧠 Define screens to exclude from layout
  const excludedScreens = [
  "/source-by-region/categories",
  "/source-by-region/country-products-view"

  ];

  if (excludedScreens.includes(pathname)) {
    return (<>
        <StatusBar barStyle="dark-content" backgroundColor={GENERAL} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#ffffff' },
        }}
      />
      </>
    );
  }

  // ✅ Default layout for all other screens
  return (
    <>
      <View style={{ height: h, backgroundColor: GENERAL }} />
      <View style={{ backgroundColor: GENERAL, padding: 10 }}>
        <SearchInputDefault allowBack/>
      </View>

      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={GENERAL} />

        <Stack
          screenOptions={{
            headerShown: false,
            headerStyle: { backgroundColor: '#1e1e1e' },
            headerTintColor: '#fff',
            contentStyle: { backgroundColor: '#121212' },
          }}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
});
