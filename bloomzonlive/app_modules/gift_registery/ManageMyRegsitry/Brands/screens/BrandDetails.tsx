import React, { useCallback, useEffect, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import BrandDetailsPresenter from '../BrandDetails-Components/presenter'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setBrandSideMenu } from '../../../../../redux/slices/giftRegistrySlice'
import { formatToCamelCase } from '../../../../../logics/lib'
import NavBar from '../BrandDetails-Components/NavBar'
import useProducts from '../../../../blozomSearch/Hooks/useProducts'
import { BR } from '../../../../../utils/height'
import globStyle, { height } from '../../../../../glob/style'
import Product from '../../product'
import { Spinner } from 'native-base'
import { Colors } from 'react-native/Libraries/NewAppScreen'
import SlideLeftComponent from '../BrandDetails-Components/SlideLeftComponet'
import { useNavigation } from 'expo-router'
import { useFocusEffect } from 'expo-router'

const BrandDetails = () => {
  const navigation=useNavigation();
  const {currentShoppingBrand}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)

  useFocusEffect(useCallback(()=>{
navigation.setOptions({
    headerTitle:()=><View style={{paddingVertical:16}}><Text style={{fontWeight:"bold",fontSize:18}}>@{formatToCamelCase(currentShoppingBrand?.brandIdentificationName||"").toLowerCase()}</Text></View>
})
  },[]))
  useEffect(()=>{

  },[])

  const dispatch=useDispatch();
  const {loading,products}=useProducts()
  const [brandSideMenu,setBrandSideMenu]=useState<boolean>(false);
  return (
    <>
    
<SlideLeftComponent setBrandSideMenu={setBrandSideMenu} brandSideMenu={brandSideMenu}/>
     
      <ScrollView  keyboardShouldPersistTaps={'handled'}  style={{backgroundColor:Colors.white,minHeight:height}}>
<BrandDetailsPresenter/>
<NavBar onMenuClick={()=>{
  setBrandSideMenu(true)
}}/>
<BR height={10}/>

{loading ? <View style={[globStyle.flexItem,globStyle.justifyCenter,{padding:30}]}><Spinner size={35}/></View>:<View style={[globStyle.flexItem,globStyle.flexAround,{padding:5,gap:5,flexWrap:'wrap'}]}>
        {products.map((e,i:number)=>{
return <Product product={e as any} key={i}/>
        })}
</View>}

    </ScrollView>
  </>)
}

export default BrandDetails