
import { View, Text, StatusBar } from 'react-native'
import React from 'react'
import { GENERAL } from "bloomzonlive/app_modules/bloomzon-trueview/constant/colors";
import useNavHeight from "bloomzonlive/hooks/useNavHeight";
import SearchInputDefault from "bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault";
import ProductDetails from "bloomzonlive/app_modules/bloomzontalent/productDetails/main";

const Page = () => {
      const h = useNavHeight();
    
  return (
     <>
      <View style={{ height: h,backgroundColor: GENERAL }} />
      <View style={{ backgroundColor: GENERAL, padding: 10 }}>
        <SearchInputDefault allowBack/>
      </View>

      <View style={{
         flex: 1,
    backgroundColor: '#ffffffff',
      }}>
        <StatusBar barStyle="dark-content" backgroundColor={GENERAL} />
<ProductDetails/>
    </View>
    </>
  )
}

export default Page