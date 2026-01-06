import { Feather } from '@expo/vector-icons'
import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../constants/Colors';
import { registry } from '../registery.interface';
import globStyle from '../../../glob/style';
import { Divider, Switch } from 'native-base';
import { BR } from '../../../utils/height';
import { useDispatch, useSelector } from 'react-redux';
import { blozomRegistryState, setCurrentRegistryCategory, setCurrentRegistryData } from '../../../redux/slices/giftRegistrySlice';
import { router } from 'expo-router';
interface props{
    registry?:registry//optional for test
}
const ShareMoreDetails = () => {
    const [showDetails,setShowDetails]=useState<boolean>(false);
    const {currentRegistryData,myShoppingList}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
    const dispatch=useDispatch();
  return (
    <View>
<TouchableOpacity onPress={()=>setShowDetails(!showDetails)}>
    <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexCenter,globStyle.flexGap5]}>
        <View>
<Feather style={{backgroundColor:Colors.white,borderRadius:10}}  name={`chevron-${showDetails ? 'up':'down'}`} size={20}/>
</View>
<Text style={[{color:Colors.color2,textAlign:"center"}]}  >{showDetails ? "Show less details":"See more details"}</Text>
    </View>
   
</TouchableOpacity>
<BR height={12}/>
<Divider/>
{showDetails && <>
<View style={[globStyle.flexItem,globStyle.flexCenter,{gap:10}]}>
<TouchableOpacity onPress={()=>{
// navigation.navigate("GiftsRemaining" as never) 
router.push("/registry-screens/gifts-remaining" as never);

}} style={[{padding:10},globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap5]}>
    <Text style={{fontWeight:"700",color:Colors.color2}}>{((myShoppingList.length) - (currentRegistryData?.giftPurchasedForMe?.length||0)||0)}</Text>
    <Text style={{fontWeight:"700",color:Colors.gray}}>gifts remaining</Text>

</TouchableOpacity>

<TouchableOpacity onPress={()=>{
if(currentRegistryData?.showWhatPeopleHavePurchasedForMe){
        // navigation.navigate("GiftsPurchased" as never) 
        router.push("/registry-screens/gifts-purchased" as never)
}
}} style={[{padding:10},globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap5]}>
    <Text style={{fontWeight:"700",color:Colors.color2}}>{currentRegistryData?.showWhatPeopleHavePurchasedForMe ?  (currentRegistryData?.giftPurchasedForMe?.length||0):"--"}</Text>
    <Text style={{fontWeight:"700",color:Colors.gray}}>gifts purchased</Text>
</TouchableOpacity>
</View>
{/* <BR height={5}/> */}
<View style={[globStyle.flexItem,globStyle.flexCenter,{gap:10}]}>
<Text>Show what's been purchased</Text>
<Switch value={currentRegistryData?.showWhatPeopleHavePurchasedForMe} onValueChange={(e)=>{
    dispatch(setCurrentRegistryData({...(currentRegistryData as registry),showWhatPeopleHavePurchasedForMe:e}));
}} color={Colors.yellow} size="lg" 
onTrackColor={Colors.color2} 
onThumbColor={Colors.yellow} 
// offThumbColor={Colors.yellow} 
/>
</View>
</>}
    </View>
  )
}

export default ShareMoreDetails
