import React, { useState } from 'react'
import { Alert, StyleSheet, TouchableHighlight, TouchableOpacity, View } from 'react-native';
import globStyle from '../../../glob/style';
import { Colors } from '../../../constants/Colors';
import { Image } from 'react-native';
import { generateCountries } from '../staticData/countries.fake.data';
import useUser from '../Hooks/useUser';
import { Pressable } from 'react-native-gesture-handler';
import {useDispatch, useSelector} from 'react-redux'
import { blozomSearchState, setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice';
import { api } from '../../../configs/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Text } from 'react-native';
interface props{
  countryClicked?:()=>void
}
const HomeHeadingNav:React.FC<props> = ({countryClicked}) => {
const deliverTo=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch.deliverTo)
const {user,loading,error}=useUser();
const dispatch=useDispatch()

  return (
    <View  style={[style.nav,globStyle.flexItem,globStyle.flexBetween,globStyle.flexGap10,{padding:10,backgroundColor:Colors.color}]} >
     <View style={[globStyle.flex,globStyle.flexGap10,globStyle.alignCenter]}>
{user? <Text>{user?.name || (user?.first_name)}</Text>:<TouchableHighlight onPress={async()=>{
  console.log("login developer running...")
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
  
}}><Text>Login</Text></TouchableHighlight>}
<Text>|</Text>
<TouchableHighlight onPress={()=>{
  dispatch(setBottomSheetComponent('sourcing-preference'))
  dispatch(setBottomSheet(true));
}}><Text style={{textDecorationLine:'underline'}}>Preference</Text></TouchableHighlight>
        </View>
        <TouchableOpacity  onPress={()=>{
          dispatch(setBottomSheetComponent('deliver-to'));
          dispatch(setBottomSheet(true));
          // countryClicked ?countryClicked():undefined
        }} style={[globStyle.flex,globStyle.flexGap10,globStyle.justifyEnd,globStyle.alignCenter]}>
            <Image style={[globStyle.imageCircle30,globStyle.borderWhite2]} source={deliverTo?.country?.iso2 ?{uri:`https://flagcdn.com/48x36/${deliverTo?.country?.iso2?.toLowerCase()}.png`}:require('../assets/globe.png')} width={40} height={40}/>
        <View>{deliverTo?.country?.name && <View> <Text>Deliver to {(deliverTo?.country?.name||"")?.length > 9?deliverTo?.country.code:deliverTo?.country?.name||""}</Text></View>}</View>
</TouchableOpacity>
    </View>
  )
}


const style=StyleSheet.create({
nav:{
padding:10,
width:'100%',
backgroundColor:Colors.color,

},
navText:{
color:'white'
}
})
export default HomeHeadingNav;