import { View, Text, StatusBar } from 'react-native'
import React from 'react'
import Browse from 'bloomzonlive/app_modules/bloomzon-live/screens/Browse'
import { router } from 'expo-router'
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors'
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault'
import useNavHeight from 'bloomzonlive/hooks/useNavHeight'

const SelectInterest = () => {
    const h=useNavHeight();
  return (
    <>
      <StatusBar backgroundColor={GENERAL} barStyle="dark-content" />
        <View style={{flex:1}}>
           <View style={{ backgroundColor: GENERAL, padding: 10,paddingTop:h }}>
                 <SearchInputDefault />
               </View>
        <Browse onPress={()=>{
            router.replace("/bloomzon-reels/view");
        }}/>
    </View>
    </>

  )
}

export default SelectInterest