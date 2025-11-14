import React, { useEffect } from 'react'
import { Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../constants/Colors'
import FilterCategoryList from '../../bloomzontalent/store/filters/filterCategoryList'
import globStyle, { screenPadding } from '../../../glob/style'
import RegistryMenu from '../Create-Registry/menu'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice'
import { setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice'
import TopPresenterAbleToChangeBackground from '../Create-Registry/topPresenterAbleToChangeBackground'
import { BR } from '../../../utils/height'
import MyButton from '../../../utils/button'
import FindRegistryList from '../Create-Registry/FindRegistryList'
import BenefitsListAsBlog from '../Create-Registry/BenefitsListAsBlog'
import SheetIos from '../../blozomSearch/CountryProductsView/SheetIos'
import { router } from 'expo-router'

const CreateRegistry = () => {
    const {currentRegistryCategory}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)


const goToCollectDataScreen=()=>{
    // navigation.navigate("Collect_CreateRegistry_StepsData" as never)
    router.push("/talent-catch-screens/collect-create-registry-data" as never);

}

    // useEffect(()=>{
    //     console.log(currentRegistryCategory)
    // },[currentRegistryCategory])
  return (<>
    <View style={{backgroundColor:Colors.white}}>
<View style={[globStyle.flexItem,globStyle.flexBetween,{
    padding:screenPadding
}]}>
    <Text style={{fontWeight:"800",color:Colors.color2}}>Registry & Gifting</Text>
   <RegistryMenu/>
</View>
<ScrollView keyboardShouldPersistTaps='handled'>


<TopPresenterAbleToChangeBackground showCamera showReselect/>
<BR height={10}/>
<Text style={{fontWeight:"bold",fontSize:18,textAlign:"center"}}>{currentRegistryCategory?.name}</Text>
<BR height={5}/>
<View  style={[globStyle.flexItem,globStyle.flexCenter]}>
    <Text style={{textAlign:"center",maxWidth:"90%"}}>{`Bloomzon Registry is a personalized gift registry where users can create, manage, and share their wishlist for special occasions.`}</Text>
</View>
<BR height={15}/>

<View style={[globStyle.flexItem,globStyle.flexCenter]}>
<MyButton  onPress={goToCollectDataScreen} style={{backgroundColor:Colors.yellow}}>
    <Text style={{color:"white"}}>Create a Gift List</Text>
</MyButton>
</View>
<BR height={15}/>
<FindRegistryList/>
<BR height={10}/>
<BenefitsListAsBlog/>
<BR height={10}/>
<View style={[globStyle.flexItem,globStyle.flexCenter]}>
<MyButton onPress={goToCollectDataScreen} style={{backgroundColor:Colors.yellow}}>
    <Text style={{color:"white"}}>Create a Gift List</Text>
</MyButton>
</View>
<BR height={100}/>

</ScrollView>

    </View>
    {Platform.OS=="ios" && <SheetIos/>}
    </>
  )
}

export default CreateRegistry
