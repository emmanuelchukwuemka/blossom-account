import React, { useCallback, useEffect } from 'react'
import { Platform, Text, View } from 'react-native'
import { blozomRegistryState, setSwipableTapHeight } from '../../../../redux/slices/giftRegistrySlice';
import { useDispatch, useSelector } from 'react-redux';
import { height, screenPadding } from '../../../../glob/style';
import MyButton from '../../../../utils/button';
import { BR } from '../../../../utils/height';
import { Colors } from '../../../../constants/Colors';
import { setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice';
import SheetIos from '../../../blozomSearch/CountryProductsView/SheetIos';
import { useFocusEffect } from 'expo-router';

const ThankYouMessage:React.FC= () => {
  const {currentManageRegistryScreenIndex}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
  const dispatch=useDispatch();
  useEffect(() => {
   if(currentManageRegistryScreenIndex==4) {
    console.log("thank you massage i dispatch")
    dispatch(setSwipableTapHeight(height/2))
   }
  },[currentManageRegistryScreenIndex]);


    useFocusEffect(useCallback(()=>{
      if(currentManageRegistryScreenIndex==4) {
    console.log("thank you massage i dispatch")

        dispatch(setSwipableTapHeight(height/2))
       }
            },[currentManageRegistryScreenIndex]))
  return (<>
    <View style={{padding:screenPadding}}>
      <BR height={20}/>
      <Text style={{ padding: 0, textAlign: "center", fontWeight: "bold", fontSize: 16 }}>
  Create a Thank You Message
</Text>
<Text style={{ padding: 16, textAlign: "center" }}>
  Write a heartfelt thank you message to display when friends buy a gift for you.
</Text>
<BR height={10} />
<MyButton onPress={()=>{
  dispatch(setBottomSheetComponent('create-thankyou-message'));
  dispatch(setBottomSheet(true));
}} style={{ backgroundColor: Colors.yellow }}>
  <Text style={{ textAlign: "center", color: Colors.white, fontWeight: "bold" }}>
    Create
  </Text>
</MyButton>

      </View>
     {Platform.OS=='ios' && <SheetIos/>} 
     
     </>
  )
}

export default ThankYouMessage;