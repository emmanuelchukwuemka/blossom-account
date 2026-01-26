import TalentCatch from "bloomzonlive/app_modules/bloomzontalent/talent/screens/talentCatch";


import { View, Text, StatusBar, StyleSheet } from 'react-native'
import React from 'react'
import { GENERAL } from "bloomzonlive/app_modules/bloomzon-trueview/constant/colors";
import useNavHeight from "bloomzonlive/hooks/useNavHeight";
import SearchInputDefault from "bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault";

const T= () => {
      const h = useNavHeight();
    
  return (
    <>
        <StatusBar barStyle="dark-content" backgroundColor={GENERAL} />

      <View style={{ height: h, backgroundColor: GENERAL }} />
      <View style={{ backgroundColor: GENERAL, padding: 10 }}>
        <SearchInputDefault  allowBack/>
      </View>

      <View style={styles.container}>

      <TalentCatch/>
      </View>
      </>
  )
}

export default T

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
});