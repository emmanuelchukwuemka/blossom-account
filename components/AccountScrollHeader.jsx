import React from 'react'
import {View , Text, StyleSheet,TouchableOpacity,Dimensions,Platform,Image} from 'react-native'
import { MaterialIcons } from '@expo/vector-icons';
import { useSelector } 
from 'react-redux';
import { useRouter } from "expo-router";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const AccountScrollableHeader = () => {
  const navigation = useRouter()
  const isLoggedIn = useSelector((data)=>data.appState.isLoggedIn)
  const first_name = useSelector((data)=>data.appState.first_name)
  const wallet = useSelector((data)=>data.appState.wallet)
  const avatar = useSelector((data)=>data.appState.avatar)
  let user = ""
  let userwallet= ""
  const LogIn=()=>{
       user = first_name
       userwallet=wallet 
      }
  const LogOut=()=>{
    user = "NULL"
    userwallet= "NULL"
}
    isLoggedIn ? LogIn() : LogOut();

    return (
        <View style = {style.header}>
        <Text style={style.userName}>Hello,<Text style={{fontWeight:'bold',fontSize:13}}>{user.toUpperCase()}</Text></Text>

        <TouchableOpacity
            // onPress = {() => isLoggedIn?navigation.navigate("editprofileavatar"):navigation.navigate("Login")}
          >
            {avatar===null?<MaterialIcons name="account-circle" size={Platform.OS === 'ios' ? windowHeight * 0.04: windowHeight * 0.04} color="black" /> :
             <Image source={{ uri:avatar}} style={style.image} />
             } 
        </TouchableOpacity>
       </View>
    );
}

const style = StyleSheet.create({
    header:{
        flexDirection:'row',
        margin:Platform.OS === 'ios' ? windowHeight * 0.01: windowHeight * 0.01,
        justifyContent:"space-between",
        marginRight:windowWidth * 0.07
    },
    userName:{
      color:'black',
      fontSize:Platform.OS === 'ios' ? windowWidth * 0.05: windowWidth * 0.05,
      marginLeft:Platform.OS === 'ios' ? windowWidth * 0.01: windowWidth * 0.01,
      marginTop:10
    }, 
     image:{
      width:Platform.OS === 'ios' ? windowWidth * 0.14: windowWidth * 0.19,
      height:Platform.OS === 'ios' ? windowWidth * 0.14: windowWidth * 0.19,
      borderRadius:50,
      borderWidth:1,
      borderColor:"white"
    }
  
  
  })
 
export default AccountScrollableHeader;