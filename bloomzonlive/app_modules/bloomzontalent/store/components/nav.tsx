import React from 'react'
import { Alert, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native'
import globStyle, { screenPadding } from '../../../../glob/style'

import {  FontAwesome } from '@expo/vector-icons'
import useUser from '../../../blozomSearch/Hooks/useUser'
import { useSelector } from 'react-redux'
import { blozomSearchState } from '../../../../redux/slices/blozomSearchSlice'
import { Colors } from '../../../../constants/Colors'
import { router } from 'expo-router'
import { useShoppingAddress } from 'global-hooks/useShoppingAdress'

const StoreNav:React.FC= () => {
  const {user}=useUser(true)
  const props=useSelector((root:{bloomzonSearch:blozomSearchState})=>root.bloomzonSearch);
  const address=useShoppingAddress()

  return (
   <View style={[globStyle.alignCenter,globStyle.flexGap5,globStyle.flexItem,{backgroundColor:Colors.color}]}>
    <View style={{borderRadius:30,marginLeft:5}}>
    <FontAwesome size={20} name='map-marker'/>
    </View>
    {!user?.first_name ? <TouchableHighlight style={{}} onPress={()=>{
Login()
    }}>
      <Text>{user? user?.first_name+" "+user?.last_name:"Login"}</Text>
      </TouchableHighlight>:<Text style={{textDecorationLine:"underline",fontWeight:"bold"}}>Deliver to {user?.first_name}</Text>}
    <Text>-</Text>
    {props?.deliverTo? <View style={[globStyle.alignCenter,globStyle.flexBetween,{gap:2}]}>
    <Text>{props?.deliverTo?.country?.name}</Text>
    <Text>{props?.deliverTo?.zipCode}</Text>
</View>:<View><Text style={{textDecorationLine:"underline",fontWeight:"bold"}}>{address||"No Address found"}</Text></View>}

   </View>
  )
}
const styles=StyleSheet.create({
  container:{
    width:"100%",
    padding:screenPadding
  }
})
export default StoreNav


export const Login=async ()=>{//should go  to login screen
try{

router.push("/(screens)/(login)/login")
}catch(err:any){
console.log(err.message)
}
}
