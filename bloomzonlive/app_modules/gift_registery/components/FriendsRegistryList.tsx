import React, { memo, useCallback, useState } from 'react'
import { FlatList, Platform, ScrollView, Text, View } from 'react-native'
import { BR } from '../../../utils/height'
import RegistryCategoriesList from './ListCategories'
import { giftCategoryProps, registry } from '../registery.interface'
import NotInFriendsListMessage from './NotInFriendsList'
import { setCurrentManageRegistryScreenIndex, setCurrentRegistryCategory } from '../../../redux/slices/giftRegistrySlice'
import { useDispatch } from 'react-redux'
import { setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice'
import SheetIos from '../../blozomSearch/CountryProductsView/SheetIos'
import useEndpointData from '../../blozomSearch/Hooks/useEndpointData'
import Spinner from 'util/custom/Spinner';
import globStyle from '../../../glob/style'
import RegisteryListCard, { RegisteryListCardSkeleton } from './registeryListCard'
import { router, useFocusEffect } from 'expo-router'

const FriendsRegistryList = () => {
const [friendsRegistryList,setFriendsRegistryList]=useState<registry[]>([]);
const dispatch=useDispatch();
const {loading,data,error,fetchData}=useEndpointData(`/registry/`)
// console.log(data?.[0]);

  useFocusEffect(useCallback(()=>{
if(!loading)fetchData();
  },[]))
    return (<>
      <BR height={5}/>
    <ScrollView>
{data.length==0&& !loading && <><NotInFriendsListMessage/> <BR height={20}/></>}
{loading && <View style={[{padding:20},globStyle.flexCenter,globStyle.flexItem,globStyle.alignCenter]}>
  
  <Spinner size={18}/>
  </View>}

<BR/>
  <FlatList
      data={loading ? Array(12).fill(null) : data} // Show 6 skeletons if loading
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item }) =>
        loading ? <RegisteryListCardSkeleton /> : <RegisteryListCard data={item} />
      }
      showsVerticalScrollIndicator={false}
    />
<BR/>


<RegistryCategoriesList categoryClickParent={(category:giftCategoryProps)=>{
if(category.name.includes("Customized")){
  console.log("customize gift");
  // CreateCustomizedRegistry
  dispatch(setBottomSheetComponent('create-customized-registry'))
  dispatch(setBottomSheet(true))
}
else{
dispatch(setCurrentRegistryCategory(category))
router.push("/registry-screens/create-registry" as never);

}
}}/>

<BR height={10}/>
        </ScrollView>
        {Platform.OS==="ios" && <SheetIos/>}
        </>
  )
}

export default memo(FriendsRegistryList)