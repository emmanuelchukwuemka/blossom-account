import React, { memo } from 'react'
import { Platform, Text, TouchableHighlight, View } from 'react-native'
import { screenPadding } from '../../../glob/style'
import { registry } from '../registery.interface'
import { BR } from '../../../utils/height'
import FilterCategoryList from '../../bloomzontalent/store/filters/filterCategoryList'
import { Feather } from '@expo/vector-icons'
import { Colors } from '../../../constants/Colors'
import { useDispatch, useSelector } from 'react-redux'
import { setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice'
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice'
import { getTimeRemaining } from '../../../logics/date'
import * as Linking from 'expo-linking';
import { Share } from 'react-native';
import { getCurrentDateString } from '../../../logics/lib'
interface props{
    registry:registry|any//test
}
const DisplayTitleAndDate = () => {
const dispatch=useDispatch()


// Generate deep link
const shareLink = async () => {
    const url = Linking.createURL('gift-list', {
        queryParams: {
            id:currentRegistryData?.id, // The screen you want to open
        },
    });

    console.log('Share URL:', url);

    try {
        await Share.share({
            message:Platform.OS=="ios"?"": currentRegistryData?.name+" "+ getTimeRemaining(currentRegistryData?.date||getCurrentDateString()) + " "+url,
            url:url
        });
    } catch (error) {
        console.log('Error sharing:', error);
    }
};
    const {currentRegistryData,shoppingUserType}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
  return (
    <View style={{padding:screenPadding}}>
<Text style={{fontWeight:"800",fontSize:20}}>
{currentRegistryData?.name}
</Text>
<Text style={{fontWeight:"600",fontSize:14}}>
{getTimeRemaining(currentRegistryData?.date||"")}
</Text>
<BR height={10}/>
<Text style={{fontWeight:"600",fontSize:14}}>
This registry is <TouchableHighlight onPress={()=>{
//   console.log("should  fire chnage...")
  if(shoppingUserType!=="me")return "";
  dispatch(setBottomSheetComponent('change-registry-visibility'))

  dispatch(setBottomSheet(true));
}} style={{padding:0,margin:0,transform:[{translateY:3}]}}><Text style={{color:Colors.color2,fontWeight:"bold"}}>{currentRegistryData?.listVisibility} {shoppingUserType==="me" && <Feather name="chevron-down" size={19} style={{transform:[{translateY:10}]}}/>}</Text></TouchableHighlight>
</Text>
<BR height={6}/>
<TouchableHighlight onPress={shareLink}><Text style={{color:Colors.color2}}>Share gift list</Text></TouchableHighlight>
    </View>
  )
}

export default memo(DisplayTitleAndDate)