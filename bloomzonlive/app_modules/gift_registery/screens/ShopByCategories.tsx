import React, { useCallback, useEffect, useState } from 'react'
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../constants/Colors'
import FilterCategoryList from '../../bloomzontalent/store/filters/filterCategoryList'
import globStyle, { height, screenPadding } from '../../../glob/style'
import RegistryMenu from '../Create-Registry/menu'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentRegistryData, setCurrentShoppingProductCategory, setCurrentStepIndex } from '../../../redux/slices/giftRegistrySlice'
import { setBottomSheet, setBottomSheetComponent, setSelectedCategory } from '../../../redux/slices/blozomSearchSlice'
import TopPresenterAbleToChangeBackground from '../Create-Registry/topPresenterAbleToChangeBackground'
import { BR } from '../../../utils/height'

import UserNameAndAddressTop from '../ManageMyRegsitry/userNameAndAddressTop'
import UserNameAndAddressTopSkeleton from '../ManageMyRegsitry/skeleton.UserNameAndAddressTop';
import DisplayTitlteAndDate from '../ManageMyRegsitry/DisplayTitleAndDate'
import DisplayTitleAndDate from '../ManageMyRegsitry/DisplayTitleAndDate'
import ShareMoreDetails from '../ManageMyRegsitry/ShareMoreDetails'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { api } from '../../../configs/api'
import Spinner from 'util/custom/Spinner';
import { parse } from '../../../logics/date'
import SwipableTaps from '../ManageMyRegsitry/swipableTaps'
import ListProductCategories from '../components/ListProductCategories'
import { Category } from '../../blozomSearch/Hooks/useCategories'
import { router, useFocusEffect } from 'expo-router'
const ShopByCategories = () => {
    const {currentRegistryData,currentManageRegistryScreenIndex}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
    const [loading,setLoading]=useState<boolean>(true);
    
const dispatch=useDispatch()



    const fetchData=async ()=>{
        try{
            setLoading(true)
            const registryId=await AsyncStorage.getItem("currentRegistryId");
            // console.log({registryId});
       const res=await api.get("/registry-app/registry/"+registryId)
       if(res?.data?.data?.[0]){
    dispatch(setCurrentRegistryData(res?.data?.data?.[0]))
       }
        }
        catch(err:any){
Alert.alert("Error:",err.message)
        }
        finally{
            setLoading(false)
        }
    }
    // useEffect(()=>{
    //     console.log(currentRegistryCategory)
    // },[currentRegistryCategory])


useFocusEffect(useCallback(()=>{
    fetchData()

},[]))

if(loading && currentRegistryData)return <View style={[{flex:1},globStyle.flexItem,globStyle.flexCenter]}>
<Spinner size={40}/>
</View>
  return (
    <View style={{backgroundColor:Colors.white}}>
<View style={[globStyle.flexItem,globStyle.flexBetween,{
    padding:screenPadding
}]}>
    <Text style={{fontWeight:"800",color:Colors.color2}}>Registry & Gifting</Text>
   <RegistryMenu/>
</View>
<ScrollView keyboardShouldPersistTaps='handled'>
<TopPresenterAbleToChangeBackground bg={currentRegistryData?.backgroundImageUrl}/>
<View style={{backgroundColor:Colors.lighterGray}}>
{/* <BR height={15}/> */}
{loading ? <UserNameAndAddressTopSkeleton/>:
<UserNameAndAddressTop address={parse(currentRegistryData?.deliveryAddress).fullAddress||""} username={currentRegistryData?.firstAndLastName||""}/>}
{/* <BR height={5}/> */}
<DisplayTitleAndDate/>
<ShareMoreDetails/>
<BR height={5}/>

</View>
<BR height={10}/>
<Text style={{fontWeight:"bold",fontSize:18,padding:10}}>Select Category</Text>
<BR height={10}/>
<ListProductCategories categoryClickParent={(category:Category)=>{
    dispatch(setCurrentShoppingProductCategory(category.name=="None" ? null:category));

    dispatch(setSelectedCategory(category.name=="None" ? null:category));
router.push("/registry-screens/shop-selected-category-product" as never)
    //go to shopping screen from here
}}/>

<BR height={100}/>

</ScrollView>

    </View>
  )
}

export default ShopByCategories
