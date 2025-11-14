import React, { useCallback, useEffect, useState } from 'react'
import { Alert, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../constants/Colors'
import FilterCategoryList from '../../bloomzontalent/store/filters/filterCategoryList'
import globStyle, { height, screenPadding } from '../../../glob/style'
import RegistryMenu from '../Create-Registry/menu'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentRegistryData, setCurrentStepIndex, setGuestShoppingList, setMyShoppingList, setRegistryFormData, setShoppingUserType } from '../../../redux/slices/giftRegistrySlice'
import { setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice'
import TopPresenterAbleToChangeBackground from '../Create-Registry/topPresenterAbleToChangeBackground'
import { BR } from '../../../utils/height'
import UserNameAndAddressTop from '../ManageMyRegsitry/userNameAndAddressTop'
import UserNameAndAddressTopSkeleton from '../ManageMyRegsitry/skeleton.UserNameAndAddressTop';
import DisplayTitlteAndDate from '../ManageMyRegsitry/DisplayTitleAndDate'
import DisplayTitleAndDate from '../ManageMyRegsitry/DisplayTitleAndDate'
import ShareMoreDetails from '../ManageMyRegsitry/ShareMoreDetails'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { api } from '../../../configs/api'
import { Spinner } from 'native-base'
import { getErrorMessage, parse, parseJSONStringValues } from '../../../logics/date'
import SwipableTaps from '../ManageMyRegsitry/swipableTaps'
import SheetIos from '../../blozomSearch/CountryProductsView/SheetIos'
import SwipableTabsIos from '../ManageMyRegsitry/swipableTapIos'
import SelectedProductListener from '../components/SelectedProductListener'
import useUser from '../../blozomSearch/Hooks/useUser'
import SwipableTapsGuestUser from '../ManageMyRegsitry/swipableTapsGuestUser'
import SwipableTabsGuestUserIos from '../ManageMyRegsitry/SwipableTapsGuestUser.Ios'
import { registry } from '../registery.interface'
import { useFocusEffect } from 'expo-router'
const ManageMyRegistry = () => {
    const {currentRegistryData,currentManageRegistryScreenIndex,swipableTapHeight,shoppingUserType}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
    const [loading,setLoading]=useState<boolean>(true);
 
const dispatch=useDispatch()
    const fetchData=async ()=>{
        try{
            setLoading(true)
const guestShoppingListHistory= await AsyncStorage.getItem("GuestShoppingList");
dispatch(setGuestShoppingList([...parse(guestShoppingListHistory||"[]")]))

            const registryId=await AsyncStorage.getItem("currentRegistryId");
            // console.log({registryId});
       const res=await api.get("/registry/"+registryId)
       if(res?.data?.data?.[0]){
          dispatch(setCurrentRegistryData(parseJSONStringValues(res?.data?.data?.[0] as registry)));
       }


// if(shoppingUserType=="me"){
       const myShoppingsRes=await api.get(`/registry/buyforme/${registryId}`)
    //    console.log('parsing',myShoppingsRes.data.entry.list);
const newGiftList= await AsyncStorage.getItem("CreatedGiftCardFunds")
       if(myShoppingsRes?.data?.entry?.list){
        if(newGiftList){
            dispatch(setMyShoppingList([...parse(myShoppingsRes.data.entry.list),parse(newGiftList)]));
            AsyncStorage.removeItem("CreatedGiftCardFunds")
        }
        else{
            // console.log("running else",typeof myShoppingsRes.data.entry.list)
            dispatch(setMyShoppingList(parse(myShoppingsRes.data.entry.list)))
        }
       }
else{
if(newGiftList){
    dispatch(setMyShoppingList([parse(newGiftList)]))
    AsyncStorage.removeItem("CreatedGiftCardFunds")
}
else{
dispatch(setMyShoppingList([]))
}
}


        }
        catch(err:any){
Alert.alert("Error:",err.message)
        }
        finally{
            setLoading(false)
        }
    }
    const {user}=useUser();
    useEffect(()=>{
        if(currentRegistryData?.ownerId.toString()==user?.id?.toString()){
            dispatch(setShoppingUserType("me"))
        }
        else{
            dispatch(setShoppingUserType("guests"))

        }
    },[currentRegistryData,user])

useFocusEffect(useCallback(()=>{
    fetchData()
},[]))


if(loading && currentRegistryData)return <View style={[{flex:1},globStyle.flexItem,globStyle.flexCenter]}>
<Spinner size={40}/>
</View>
  return (<>
    <View style={{backgroundColor:Colors.white}}>
<View style={[globStyle.flexItem,globStyle.flexBetween,{
    padding:screenPadding
}]}>
    <Text style={{fontWeight:"800",color:Colors.color2}}>Registry & Gifting</Text>
   <RegistryMenu/>
</View>
<ScrollView keyboardShouldPersistTaps='handled'>
<TopPresenterAbleToChangeBackground onBackgroundChange={async (serverRes:any)=>{
console.log("update registry data to",serverRes.url);

    if(shoppingUserType=="me"){
        try{
const data= {...currentRegistryData,backgroundImageUrl:serverRes.url};
    const res=await api.put("/update-registry/"+currentRegistryData?.id||"",{
        ...data,
       deliveryAddress: JSON.stringify(data.deliveryAddress)
    })
    console.log(res.data);
    dispatch(setCurrentRegistryData(data as registry))
    Alert.alert("Success","Changes saved successfully")
}
catch(err:any){
    Alert.alert(getErrorMessage(err));
}
finally{
    console.log("changing bg finished");
}
    }




}} showCamera={shoppingUserType==="me"} bg={currentRegistryData?.backgroundImageUrl||"loading..."}/>
<View style={{backgroundColor:Colors.lighterGray}}>
{/* <BR height={15}/> */}
{loading ? <UserNameAndAddressTopSkeleton/>:
<UserNameAndAddressTop address={parse(currentRegistryData?.deliveryAddress).fullAddress||""} username={currentRegistryData?.firstAndLastName||""}/>}
{/* <BR height={5}/> */}
<DisplayTitleAndDate/>
{shoppingUserType==="me" && <ShareMoreDetails/>}
<BR height={5}/>

</View>
<BR height={10}/>


    

{Platform.OS!=="ios" ?<View style={{height:swipableTapHeight||height}}>{shoppingUserType==="me" ?  <SwipableTaps/>:<SwipableTapsGuestUser/>}</View>
:shoppingUserType==="me" ?<SwipableTabsIos/>:<SwipableTabsGuestUserIos/>}


<BR height={100}/>

</ScrollView>

    </View>
    {Platform.OS=="ios" && <><SheetIos/>
        <SelectedProductListener/>
        </>}
    
    </>
  )
}

export default ManageMyRegistry
