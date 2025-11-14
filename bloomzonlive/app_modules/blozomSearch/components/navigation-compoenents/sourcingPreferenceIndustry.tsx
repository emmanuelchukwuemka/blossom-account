import { IconButton, Image, Text, View } from 'native-base'
import React, { useEffect, useState } from 'react'
import { Button, StyleSheet, TouchableOpacity } from 'react-native';
import globStyle, { iconButtonStyle } from '../../../../glob/style';
import { blozomSearchState, setBottomSheet, setBottomSheetComponent, setFireSearch} from '../../../../redux/slices/blozomSearchSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Colors } from '../../../../constants/Colors';
import { Feather } from '@expo/vector-icons';
import { BR } from '../../../../utils/height';
import AsyncStorage from '@react-native-async-storage/async-storage';



export interface sourcingPreferenceProps{
  title:string,
  image:any,
  id:number
}
export const SourcingPreferenceIndustry = () => {
    const dispatch=useDispatch();
    const [selectedPreference,setSelectedPreference]=useState<sourcingPreferenceProps>();

    useEffect(()=>{
      const fetch=async ()=>{
        const data=JSON.parse((await AsyncStorage.getItem("sourcingPreferenceIndustry")||"[]"))
        console.log(data);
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
        "image": require('../../assets/WomenClothing.png'),
        "title": "Women's Clothing",
        "id": 0
    },
    {
        "image": require('../../assets/Men_Clothing.png'),
        "title": "Men's Clothing",
        "id": 1
    },
    {
        "image": require('../../assets/Sports_Entertainment.png'),
        "title": "Sports & Entertainment",
        "id": 2
    },
    {
        "image": require('../../assets/Footwear_Headwear.png'),
        "title": "Footwear & Headwear",
        "id": 3
    },
    {
        "image": require('../../assets/Baby_Toys.png'),
        "title": "Maternity, Baby & Toys",
        "id": 4
    },
    {
        "image": require('../../assets/Electronics.png'),
        "title": "Electronics",
        "id": 5
    },
    {
        "image": require('../../assets/Personal_Care.png'),
        "title": "Beauty & Personal Care",
        "id": 6
    }
]


  return (
    <View>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween]}>
<TouchableOpacity
          style={[globStyle.flexCenter,globStyle.flexItem,globStyle.justifyCenter]}
          onPress={() => {
            dispatch(setBottomSheet(false));
                        dispatch(setBottomSheetComponent('sourcing-preference'))
            setTimeout(()=>{
              dispatch(setBottomSheet(true));
            },10)
          }}
        >
          <Text style={iconButtonStyle.closeButtonText}><Feather size={20} name='arrow-left'/></Text>
        </TouchableOpacity>

    <Text style={{fontWeight:"bold",fontSize:18}}>Sourcing Preference</Text>
    <TouchableOpacity
          style={[iconButtonStyle.closeButton,globStyle.flexCenter,globStyle.flexItem,globStyle.justifyCenter]}
          onPress={() => {
            dispatch(setBottomSheet(false));
          }}
        >
          <Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
</View>
<Text>Select your industry for accurate supply matches</Text>


{data.map((e:any,i:number)=><TouchableOpacity onPress={()=>{
AsyncStorage.setItem('sourcingPreferenceIndustry',JSON.stringify(e));
setSelectedPreference(e);
}} key={i} style={[styles.item,globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter,globStyle.flexGap5]}>
<Image  style={[globStyle.flexItem,globStyle.alignCenter,globStyle.imageSquare30,globStyle.borderRadius5]} alt='' source={e.image}/>
<View style={{flexGrow:1}}>
<Text style={{textAlign:'left',fontWeight:'bold'}}>
  {e.title}
</Text>

</View>

<IconButton   onPress={()=>{
            dispatch(setBottomSheet(false));
            dispatch(setBottomSheetComponent('sourcing-preference-industry'))
            setTimeout(() => {
            dispatch(setBottomSheet(true));
            }, 100);
//fire search again.
}}>
  {e.id===selectedPreference?.id ? <Feather size={20} name='check-circle' color={Colors.yellow}/>:<Feather size={20} name='circle'/>}
</IconButton>
</TouchableOpacity>)}

<BR height={10}/>
<Button onPress={()=>{
            dispatch(setBottomSheet(false));
//fire search again.
dispatch(setFireSearch(Date.now()));
}} title='Apply Filters' color={Colors.yellow}/>
    </View>
  )
}


const styles=StyleSheet.create({
  item:{
    width:'100%',
    borderRadius:10,
    padding:10,
    backgroundColor:'rgba(235, 236, 243, 0.98)',
    marginTop:10
  }
})