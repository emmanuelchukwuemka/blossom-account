import React from 'react'
import { Alert, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native'
import globStyle, { screenPadding } from '../../../../glob/style'
import { IconButton } from 'native-base'
import { Feather, FontAwesome } from '@expo/vector-icons'
import useUser from '../../../blozomSearch/Hooks/useUser'
import { useSelector } from 'react-redux'
import { blozomSearchState } from '../../../../redux/slices/blozomSearchSlice'
import { Colors } from '../../../../constants/Colors'
import { api } from '../../../../configs/api'
import AsyncStorage from '@react-native-async-storage/async-storage'

const StoreNav:React.FC= () => {
  const {loading,user}=useUser(true)
  const props=useSelector((root:{bloomzonSearch:blozomSearchState})=>root.bloomzonSearch)
  return (
   <View style={[globStyle.alignCenter,globStyle.flexGap5,globStyle.flexItem,{backgroundColor:Colors.color}]}>
    <IconButton style={{borderRadius:30,marginLeft:5}}>
    <FontAwesome size={20} name='map-marker'/>
    </IconButton>
    {!user?.name ? <TouchableHighlight style={{}} onPress={()=>{
Login()
    }}>
      <Text>{"Login"}</Text>
      </TouchableHighlight>:<Text style={{textDecorationLine:"underline",fontWeight:"bold"}}>Deliver to {user?.name}</Text>}
    <Text>-</Text>
    {props?.deliverTo? <View style={[globStyle.alignCenter,globStyle.flexBetween,{gap:2}]}>
    <Text>{props?.deliverTo?.country?.name}</Text>
    <Text>{props?.deliverTo?.zipCode}</Text>
</View>:<View><Text style={{textDecorationLine:"underline",fontWeight:"bold"}}>No Address found</Text></View>}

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
  const response=await api.get('/loginDeveloper')
  if(response.status===200){
    // console.log(response.data.token);
     Alert.alert("Login Success",'You are login to our server as AustineDev for test will be replace with the real user auth details later!')
    await AsyncStorage.setItem('token',response.data.token);
  }
  console.log(response.statusText,response)
}catch(err:any){
console.log(err.message)
}
}
