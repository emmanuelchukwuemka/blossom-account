import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import globStyle, { iconButtonStyle, screenPadding, width } from '../../../../../glob/style'
import styles from '../../../talent/components/VideoStyles'
import { useDispatch, useSelector } from 'react-redux'
import { setBottomSheet } from '../../../../../redux/slices/blozomSearchSlice'
import { bloomzonTalentState, setMaterialType } from '../../../../../redux/slices/bloomzonTalentSlice'
import { Colors } from '../../../../../constants/Colors'
import { Feather } from '@expo/vector-icons'
import { ScrollView } from 'react-native-gesture-handler'
import { BR } from '../../../../../utils/height'
import { Divider } from 'react-native-elements'

const MaterialsList = () => {
    const dispatch=useDispatch()
    const list = [
      "Carton",
      "Plastic",
      "Metal",
      "Wood",
      "Glass",
      "Paper",
      "Textile",
      "Electronics",
      "Ceramic",
      "Rubber",
      "Leather",
      "Foam",
      "Concrete",
      "Fiber",
      "Composite",
      "Biodegradable",
      "Synthetic",
      "Organic",
      "Recyclable",
      "Non-Recyclable"
    ];
    const {materialType}=useSelector((root:{bloomzonTalent:bloomzonTalentState})=>root.bloomzonTalent  )
    const [selectedMaterial, setSelectedMaterial] = useState(materialType);

  return (
    <View>
        <View style={[globStyle.flexStart,globStyle.flexGap10,globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{paddingHorizontal:screenPadding,width:width*0.8}]}>  
          <Text style={{fontWeight:"800"}}>Select Material</Text>
<TouchableOpacity  style={[globStyle.flexCenter,iconButtonStyle.closeButton,globStyle.flexItem,{
  
  
}]} onPress={()=>{
          dispatch(setBottomSheet(false))
        }}><Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
        
</View>
<Divider/>
<ScrollView>
{list.map((e,i:number)=>{
  return <TouchableOpacity key={i+Date.now()} style={[
    {
    padding: 10,
    borderRadius: 8,
    backgroundColor: selectedMaterial !== e ? Colors.lighterGray :Colors.color2, // Highlight selected
    marginVertical: 5
  },
  globStyle.flexItem,
  globStyle.flexBetween
  ]} onPress={()=>{
    dispatch(setMaterialType(e));
   dispatch(setBottomSheet(false))
  }}><Text>{e}</Text>
  {selectedMaterial !== e ?<Feather size={12} name="circle"/>:<Feather  size={12}name="check-circle" fill='black'/>}
  </TouchableOpacity>
})}
<BR height={50}/>
</ScrollView>
</View>
      )
}

export default MaterialsList
