import SourceByRegionHome from "bloomzonlive/app_modules/blozomSearch/screens/home";
import { View, Text } from 'react-native'
import React from 'react'
import useNavHeight from "bloomzonlive/hooks/useNavHeight";
import { GENERAL } from "bloomzonlive/app_modules/bloomzon-trueview/constant/colors";
import SearchInputDefault from "bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault";

const SearchByRegionTab:React.FC= () => {
     const h = useNavHeight();
  return (
    <>
      <View style={{ height: h, backgroundColor: GENERAL }} />
      <View style={{ backgroundColor: GENERAL, padding: 10 }}>
        <SearchInputDefault />
      </View>
      <SourceByRegionHome/>
    </>
  )
}

export default SearchByRegionTab
