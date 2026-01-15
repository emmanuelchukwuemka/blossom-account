import React, { useEffect, useState } from 'react'
import { Button, Pressable, StyleSheet, Text, TouchableOpacity } from 'react-native';
import globStyle, { iconButtonStyle } from '../../../../glob/style';
import { blozomSearchState, setBottomSheet, setBottomSheetComponent} from '../../../../redux/slices/blozomSearchSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Colors } from '../../../../constants/Colors';
import { Feather } from '@expo/vector-icons';
import { BR } from '../../../../utils/height';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View } from 'react-native';
import { Image } from 'react-native';



export interface sourcingPreferenceProps{
  title:string,
  text:string,
  image:any,
  id:number
}
export const SourcingPreference = () => {
    const dispatch=useDispatch();
    const [selectedPreference,setSelectedPreference]=useState<sourcingPreferenceProps>();

    useEffect(()=>{
      const fetch=async ()=>{
        const data=JSON.parse((await AsyncStorage.getItem("sourcingPreference")||"[]"))
setSelectedPreference(data)
      }
      fetch()
    },[])
    /**
 * 
 * 
Sourcing Preferences
Tell us your main sourcing purpose for customized business solutions
Resell
To individuals or businesses
Operate business/ organization
With supplies of daily essentials and consumables
Manufacture
000 with row materials & equipment
B
Source for others
As a sourcing agent
For personal use
Purchase products for personal use
Continue to select industry
о
о
X
 */

const data:sourcingPreferenceProps[]=[
  {
    image:require('../../assets/dollar-card.png'),
    title:`Resell`,
    text:`To individuals or businesses`,
  id:1
  },
  {
    image:require('../../assets/organization.png'),
    title:'Operate business/ organization',
    text:`With supplies of daily essentials and consumables`,
  id:2

  },
  {
    image:require('../../assets/manufacturer.png'),
    title:`Manufactures`,
    text:`with row materials & equipment`,
  id:3

  },
  {
    image:require('../../assets/sourceForOthers.png'),
    title:`Source for others`,
    text:`As a Sourcing Agent`,
  id:4

  },
  {
    image:require('../../assets/personal.png'),
    title:`For personal use`,
    text:`Purchase products for personal use`,
  id:5

  }
]

  return (
    <View style={{flex:1,height:500,backgroundColor:Colors.white}}>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween]}>
    <Text style={{fontWeight:"bold"}}>Sourcing Preference</Text>
    <TouchableOpacity
          style={[iconButtonStyle.closeButton,globStyle.flexCenter,globStyle.flexItem,globStyle.justifyCenter]}
          onPress={() => {
            dispatch(setBottomSheet(false));
          }}
        >
          <Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
</View>
<Text>Tell us your main sourcing purpose for customized business solutions</Text>


{data.map((e:any,i:number)=><TouchableOpacity onPress={()=>{
AsyncStorage.setItem('sourcingPreference',JSON.stringify(e));
setSelectedPreference(e);
}} key={i} style={[styles.item,globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter,globStyle.flexGap5]}>
<Image  style={[globStyle.flexItem,globStyle.alignCenter,globStyle.imageSquare30,globStyle.borderRadius5]} alt='' source={e.image}/>
<View style={{flexGrow:1}}>
<Text style={{textAlign:'left',fontWeight:'bold'}}>
  {e.title}
</Text>
<Text style={{textAlign:'left'}}>
  {e.text}
</Text>
</View>

<Pressable  onPress={()=>{
            dispatch(setBottomSheet(false));
            dispatch(setBottomSheetComponent('sourcing-preference-industry'))
            setTimeout(() => {
            dispatch(setBottomSheet(true));
            }, 100);
//fire search again.
}} >
  {e.id===selectedPreference?.id ? <Feather size={20} name='check-circle' color={Colors.yellow}/>:<Feather size={20} name='circle'/>}
</Pressable>
</TouchableOpacity>)}

<BR height={10}/>
<Button onPress={()=>{
            dispatch(setBottomSheet(false));
            dispatch(setBottomSheetComponent('sourcing-preference-industry'))
            setTimeout(() => {
            dispatch(setBottomSheet(true));
            }, 100);
//fire search again.
}} title='Continue to select Industry' color={Colors.yellow}/>
    </View>
  )
}


const styles=StyleSheet.create({
  item:{
    width:'98%',
    maxWidth:"98%",
    borderRadius:10,
    padding:10,
    backgroundColor:'rgba(235, 236, 243, 0.98)',
    marginTop:10
  }
})