import { useNavigation } from "@react-navigation/native";
import React from "react";
import {View ,Text,StyleSheet,TouchableOpacity ,Platform,Dimensions} from "react-native"
import { useDispatch } from "react-redux";
import { setModalVisible } from "../../Redux/Stores/appSettings";
import { iOSFont,AndroidFont } from "../../assets/fonts/Fonts";
const windowWidth = Dimensions.get('window').width;
import { useRouter } from "expo-router";


const ManageAddressBook = ()=>
{
  const navigation = useRouter();
  const dispatch = useDispatch();
   return( 
        <TouchableOpacity
       style={styles.card}   
       onPress={() =>{dispatch(setModalVisible(false));navigation.replace("/YourAddresses")}}  
     >       
            <Text style = {styles.Text}>Manage address</Text>
            <Text style = {styles.Text2}>book</Text>
           
       
    </TouchableOpacity>
   )
}

   const styles =StyleSheet.create({
    card:
    { 
      flex:1,
      backgroundColor:'white',
      margin:5,
      marginRight:Platform.OS === 'ios'? windowWidth  * 10.50:  windowWidth  * 10.51,
      height:Platform.OS === 'ios'? windowWidth  * 0.25:  windowWidth  * 0.25,
      borderRadius:1,
      borderColor:"#efeff0",
      borderWidth:1,
      width:Platform.OS === 'ios'? windowWidth  * 0.35:  windowWidth  * 0.38,
      marginBottom:Platform.OS === 'ios'? windowWidth  * 0.07:windowWidth  * 0.07,
    },
    Text:{
        marginLeft:Platform.OS === 'ios'? windowWidth * 0.04:windowWidth * 0.04,
        width:Platform.OS === 'ios'? windowWidth * 0.72:windowWidth * 0.72,
        fontWeight:"500",
        fontSize:Platform.OS === 'ios'? windowWidth * 0.035:windowWidth * 0.035,
        marginTop:Platform.OS === 'ios'? windowWidth  * 0.1:windowWidth  * 0.1,
        color:"rgba(65, 131, 215, 1)",
        fontFamily:Platform.OS === 'ios'? iOSFont:AndroidFont
 
    },
    Text2:{
        marginLeft:Platform.OS === 'ios'? windowWidth * 0.12:windowWidth * 0.12,
        width:Platform.OS === 'ios'? windowWidth * 0.72:windowWidth * 0.72,
        fontWeight:"500",
        fontSize:Platform.OS === 'ios'? windowWidth * 0.035:windowWidth * 0.035,
        marginTop:Platform.OS === 'ios'? windowWidth  * 0.01:windowWidth  * 0.01,
        color:"rgba(65, 131, 215, 1)",
        fontFamily:Platform.OS === 'ios'? iOSFont:AndroidFont
    }
   
   
  });

   export default ManageAddressBook;