import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import globStyle, { height } from '../../../../../glob/style'
import { Feather } from '@expo/vector-icons'
import { Colors } from '../../../../../constants/Colors'
import { blozomRegistryState } from '../../../../../redux/slices/giftRegistrySlice'
import { useSelector } from 'react-redux'
import { TouchableHighlight } from 'react-native'
import { router } from 'expo-router'

const FilterSettings:React.FC = () => {
    const {brandShoppingFilter}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
    const props=Object.keys(brandShoppingFilter||{});
  return (
    <View style={{backgroundColor:Colors.white,minHeight:height}}>

        {props.map((e,i:number)=>{
return <View key={i} style={[{
    padding:10,
    borderBottomColor:Colors.lightGray,
    borderBottomWidth:1
},globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter]}>
<View>
    <Text style={{fontWeight:"bold",fontSize:16
    }}>{e.slice(0,1).toUpperCase()+e.slice(1,e.length).toLocaleLowerCase()}</Text>
    <Text>{brandShoppingFilter[e as 'sort']}</Text>
</View>

<Feather name="chevron-right" size={20}/>
</View>
        })}

</View>
  )
}

export default FilterSettings


export const ApplySettings=()=>{
    return <TouchableHighlight onPress={()=>{
router.push("/registry-screens/brand-details" as never);
    }}>
        <Text style={{fontWeight:"bold"}}>Apply</Text>
    </TouchableHighlight>
}