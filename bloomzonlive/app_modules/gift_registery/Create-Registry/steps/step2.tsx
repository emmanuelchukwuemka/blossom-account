import React, { useMemo, useState } from 'react'
import { Text, TouchableHighlight, TouchableOpacity, View } from 'react-native'
import { BR } from '../../../../utils/height'
import globStyle, { screenPadding } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { AntDesign, Feather, FontAwesome } from '@expo/vector-icons'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentStepIndex, setRegistryFormData } from '../../../../redux/slices/giftRegistrySlice'
import { deliveryAddressProps, registry } from '../../registery.interface'
import CheckBox from '../../../../utils/CheckBox'
import MyButton from '../../../../utils/button'
import { useToast } from 'native-base'
import { setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice'
interface props{
  editable?:boolean
}
const Step2:React.FC<props> = ({editable}) => {
  const {registryFormData,currentStepIndex}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
  const dispatch=useDispatch();
  const toast=useToast();
// const [data,setData]=useState<registry>({...(registryFormData)as registry});
const address = registryFormData?.deliveryAddress ? typeof registryFormData?.deliveryAddress=='string' ? registryFormData.deliveryAddress :(registryFormData?.deliveryAddress as deliveryAddressProps).fullAddress:"Press here to select the accurate address where your gift should be shipped."
  return (
    <View style={{padding:screenPadding}}>
    <BR height={10}/>
{!editable && <View>
<BR height={5}/>
<View style={[globStyle.flexItem,globStyle.alignCenter]}>
<Text style={{fontWeight:"bold",color:Colors.red}}>*</Text>
<Text>Indicates required fields</Text>
</View>
<BR height={10}/>
<View style={[globStyle.flexItem,globStyle.alignCenter]}>
<Text style={{fontWeight:"bold",fontSize:14}}>Please enter the address you want gifts shipped to bellow<Text style={{fontWeight:"bold",color:Colors.red}}>*</Text></Text>

</View>
</View>}

<TouchableOpacity onPress={()=>{
  // dispatch(setRegistryFormData({...data}));//save data state
  dispatch(setBottomSheetComponent("get-user-full-address"))
 dispatch(setBottomSheet(true));

}} style={[globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter,{
  padding:20,
  borderRadius:5,
  borderColor:Colors.lightGray,
  borderWidth:2,
  backgroundColor:Colors.lighterGray
}]}>
  <Text style={{color:Colors.gray,maxWidth:"90%"}}>{address}</Text>
  <Feather name="chevron-down" size={26} color={Colors.gray}/>
</TouchableOpacity>
<BR height={10}/>


<CheckBox onPress={()=>{
 
      dispatch(setRegistryFormData({...registryFormData,shareMyAddressWithSellers:!registryFormData.shareMyAddressWithSellers}))
  
}} checked={registryFormData.shareMyAddressWithSellers} title={<Text >
Share my address with sellers to allow gifts to be shipped to my address <TouchableHighlight  onPress={()=>{
  console.log("open details...")
}}><Text style={{color:Colors.color2}}>Details</Text></TouchableHighlight>
</Text>}/>
<BR height={20}/>

<CheckBox onPress={()=>{

dispatch(setRegistryFormData({...registryFormData,letAdditionalGiftNotInMyList:!registryFormData.letAdditionalGiftNotInMyList}))
  

}} checked={registryFormData.letAdditionalGiftNotInMyList} title={<Text >
Let gift givers send additional gifts not included on this registry to my shipping address
 <TouchableHighlight  onPress={()=>{
console.log("open details...")
}}><Text style={{color:Colors.color2}}>Details</Text></TouchableHighlight>
</Text>}/>
<BR height={20}/>
{!editable && <View>
  <Text style={{fontWeight:"bold",fontSize:16}}>Did you know?</Text>
  <Text>Gift list purchases can be returned withing 90 days, and if your guests are Elite members, their gift ship free</Text>
</View>}
<BR height={20}/>



{!editable && <View style={[globStyle.flexItem,globStyle.flexBetween]}>
  <MyButton onPress={()=>{
    dispatch(setCurrentStepIndex((currentStepIndex||0)-1))
  }} style={{backgroundColor:Colors.lightGray}}><Text style={{color:Colors.gray}}>Back</Text></MyButton>
  <MyButton onPress={()=>{
    if(!registryFormData.deliveryAddress){
        toast.show({
          title: "Please Enter shipping address",
          description: "Please enter the address you want gifts shipped to."
        });
    }
    else{
  dispatch(setCurrentStepIndex((currentStepIndex||0)+1))
  // dispatch(setRegistryFormData({...d}));
    }
  
    console.log(registryFormData)
  }} style={{backgroundColor:Colors.yellow}}><Text style={{color:Colors.white}}>Next</Text></MyButton>
</View>}

<BR height={20}/>
</View>
  )
}

export default Step2