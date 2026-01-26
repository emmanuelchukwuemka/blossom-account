import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault';
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors';
import useNavHeight from 'bloomzonlive/hooks/useNavHeight';
import StoreMain from "bloomzonlive/app_modules/bloomzontalent/store/main";

export default function Page() {
  const h = useNavHeight();



  // ✅ Default layout for all other screens
  return (
    <>
      <View style={{ height: h,backgroundColor: GENERAL }} />
      <View style={{ backgroundColor: GENERAL, padding: 10 }}>
        <SearchInputDefault allowBack/>
      </View>

      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={GENERAL} />

    <StoreMain/>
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
