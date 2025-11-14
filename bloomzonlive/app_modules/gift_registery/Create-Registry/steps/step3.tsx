import React from 'react'
import { Text, TouchableHighlight, View } from 'react-native'
import globStyle, { screenPadding } from '../../../../glob/style'
import CheckBox from '../../../../utils/CheckBox'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentStepIndex, setRegistryFormData } from '../../../../redux/slices/giftRegistrySlice'
import { Colors } from '../../../../constants/Colors'
import RadioBox from '../../../../utils/RadioBox'
import { BR } from '../../../../utils/height'
import MyButton from '../../../../utils/button'
interface props{
  editable?:boolean
}
const Step3:React.FC<props> = ({editable}) => {
  const dispatch=useDispatch()
  const {registryFormData,currentStepIndex}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
  return (
     <View style={{padding:screenPadding}}>
      {!editable && <View>
      <BR height={10}/>
 <Text style={{fontWeight:"bold",fontSize:17}}>Would you like to see what's been purchased from your gift list</Text>
 <Text style={{paddingVertical:5}}>You can update this setting at any time</Text>
<BR height={20}/>
<RadioBox onPress={()=>{
  
  dispatch(setRegistryFormData({...registryFormData,showWhatPeopleHavePurchasedForMe:false}))
  
  
  }} checked={!registryFormData.showWhatPeopleHavePurchasedForMe} title={<Text style={{width:"60%"}} >
<Text style={{fontWeight:"bold"}}>No, Keep it as surprise.</Text>
<Text>People shopping from your gift list will see whats already been purchased, but you won't know until you're ready, you can change this seting at any time</Text>
  </Text>}/>
<BR height={20}/>
</View>}
<RadioBox onPress={()=>{
  
  dispatch(setRegistryFormData({...registryFormData,showWhatPeopleHavePurchasedForMe:!registryFormData.showWhatPeopleHavePurchasedForMe}))
  
  
  }} checked={registryFormData.showWhatPeopleHavePurchasedForMe} title={<Text style={{width:"60%"}} >
<Text style={{fontWeight:"bold"}}>Yes, show me what people are giving us.</Text>
<Text>You will know which gifts have been purchased from your gift list</Text>
  </Text>}/>
<BR height={20}/>



{!editable && <View style={[globStyle.flexItem,globStyle.flexBetween]}>
  <MyButton onPress={()=>{
    dispatch(setCurrentStepIndex((currentStepIndex||0)-1))
  }} style={{backgroundColor:Colors.lightGray}}><Text style={{color:Colors.gray}}>Back</Text></MyButton>
  <MyButton onPress={()=>{

  dispatch(setCurrentStepIndex((currentStepIndex||0)+1))
  // dispatch(setRegistryFormData({...d}));
    
  
  }} style={{backgroundColor:Colors.yellow}}><Text style={{color:Colors.white}}>Next</Text></MyButton>
</View>}
    </View>
  )
}

export default Step3