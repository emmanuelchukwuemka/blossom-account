import { Feather } from '@expo/vector-icons'
import React, { useState } from 'react'
import { Alert, ScrollView, StyleSheet, Text, TouchableHighlight, View } from 'react-native'
import MyButton from '../../utils/button'
import { BR } from '../../utils/height'
import ContactDeveloperButton from '../ShareWork'
import globStyle, { screenPadding } from '../../glob/style'
import Developer from '../../route/in/Developer'
import useUser from '../blozomSearch/Hooks/useUser'
import { api, serverAddress } from '../../configs/api'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { token } from '../../configs/auth/token'
import { getErrorMessage } from '../../logics/date'
import { Colors } from '../../constants/Colors'
import { useNavigation } from 'expo-router'

const SupposedHome = () => {
  const navigate=useNavigation()
  const user=useUser()
  console.log(user.user);
  const [loginprogress,setLoginProgress]=useState<boolean>(false);
  return (
    <ScrollView>

   <View style={{padding:screenPadding}}>
<Text style={{padding:10}}>All modules are listed here for testing purposes you contact developer bellow if you have any question or discover a new bug</Text>
<MyButton onPress={()=>{
  Alert.alert("this module is not yet available for testing")
}} label="Open bloomzon tv"/>
<BR height={10}/>
<MyButton onPress={()=>{
  navigate.navigate("home" as never)
}} label="Bloomzon search by region"/>
<BR height={10}/>
<MyButton onPress={()=>{
  navigate.navigate("TalentCatch" as never)
}}  label="Bloomzon talent catch"/>
<BR height={10}/>
<MyButton onPress={async ()=>{
 await AsyncStorage.setItem("storeStyleType",'block')
  navigate.navigate("TalentWinnersStore" as never)
}}  label="Bloomzon winners store (block)"/>
<BR height={10}/>
<MyButton onPress={()=>{
  navigate.navigate("TalentAdminControls" as never)
}}  label="Talent Catch (Admin Controls)"/>
<BR height={10}/>
<MyButton onPress={async ()=>{
 await AsyncStorage.setItem("storeStyleType",'rounded')
  navigate.navigate("TalentWinnersStore" as never)
}}  label="Bloomzon winners store (rounded)"/>

<BR height={10}/>
<MyButton  onPress={()=>{
  navigate.navigate("Registry" as never)
}}  label="Registry (NEW)"/>


<BR height={10}/>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexAround,{gap:10}]}>
<MyButton onPress={async ()=>{
  try{
setLoginProgress(true)
const res = await api.get(`/loginDeveloper`, {
  method: "GET",
  headers: {
    // "x-access-token": (await AsyncStorage.getItem("token")) || token,
    "Content-Type": "application/json",
  },
});
const token = res.data.token;
const response = await api.get(`/Me`, {
  method: "GET",
  headers: {
    "x-access-token": token || (await AsyncStorage.getItem("token")) ,
    "Content-Type": "application/json",
  },
});
setLoginProgress(false)
// return console.log(response.data);
// Handle response
await AsyncStorage.setItem("token",token)
await AsyncStorage.setItem("user", JSON.stringify(response.data[0]));
Alert.alert("Login successful","You now login as Austin Dev")
  }
  catch(err){
Alert.alert(getErrorMessage(err));
  }
  finally{
setLoginProgress(false)
  }
}}  label={loginprogress ? "processing":"Login as Austine Dev"}/>


<MyButton onPress={async ()=>{
  try{
setLoginProgress(true)

// Handle response
await AsyncStorage.removeItem("user");
Alert.alert("Log out successful ","You are now a guest user");
  }
  catch(err){
Alert.alert(getErrorMessage(err));
  }
  finally{
setLoginProgress(false)
  }
}}  label={"LogOut"} style={{backgroundColor:Colors.red,flexGrow:1}}/>


</View>


{/* <TouchableHighlight onPress={()=>{
        navigate.navigate("CollectCardDetails" as never);
}}>
  <Text>show cards</Text>
</TouchableHighlight> */}


<BR height={10}/>
{!serverAddress.includes("render") || true && <MyButton onPress={()=>{
  navigate.navigate("Test" as never)
}}  label="Developer Tests"/>}

{/* <BR height={50}/> */}
{/* <Developer></Developer> */}
   </View>
   </ScrollView>

  )
}


const styles=StyleSheet.create({
  container:{

  },
  link:{

  }
})
export default SupposedHome
