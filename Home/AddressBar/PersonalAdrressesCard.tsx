import  React,{useEffect} from 'react';
import {  StyleSheet,Modal,Text,View,Platform,Dimensions,Pressable} from "react-native";
import { ScrollView } from 'react-native-virtualized-view';
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from '@expo/vector-icons';
import AddressBarHeader from './AddressBarHeader';

const windowWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

  const AddressBar = ()=>
  {
    const navigation = useNavigation();
       
    return ( 
  <View >    
  <AddressBarHeader /> 
  <Text style = {style.YourAddressesText}>Your Adresses</Text> 

  <Pressable
     //onPress={() => {dispatch(setModalVisible(true))}}
  >
  <View style={style.addNewAddressContainer}>
    <Text style = {style.AddNewAddressesText}>Add a new address</Text> 
    <Ionicons name="chevron-forward" size={24} color="black" />
  </View>
  </Pressable>

  <View style={style.addNewAddressContainer}>
    <Text style = {style.AddNewAddressesText}>Add a new pickup location</Text> 
    <Ionicons name="chevron-forward" size={24} color="black" />
  </View>
  <Text style = {style.PersonalAddressesText}>Personal Addresses</Text> 
  <ScrollView >
    
 
  </ScrollView>
  </View>
 );
}

export default AddressBar;
  const style = StyleSheet.create({
    
    container:
    { 
      backgroundColor:"rgba(0, 181, 204,0.18)",
      height:Platform.OS === 'ios'? windowHeight  * 0.04:  windowHeight  * 0.04,
      flexDirection:"row",
      alignItems:"center"
    },
    YourAddressesText:{
      color:"black",
      fontSize:Platform.OS === 'ios'? windowHeight  * 0.035:  windowHeight  * 0.035,
      fontWeight:"bold",
      marginLeft:Platform.OS === 'ios'? windowHeight  * 0.020:  windowHeight  * 0.020,
    },
    addNewAddressContainer:
    {
        borderTopWidth:1,
        borderBottomWidth:1,
        borderColor:"rgba(210, 215, 211, 1)",
        height:Platform.OS === 'ios'? windowHeight  * 0.07:  windowHeight  * 0.07,
        marginTop:Platform.OS === 'ios'? windowHeight  * 0.001:  windowHeight  * 0.001,
        marginBottom:Platform.OS === 'ios'? windowHeight  * 0.01:  windowHeight  * 0.01,
        width:Platform.OS === 'ios'? windowWidth  * 0.90:  windowWidth  * 0.90,
        marginLeft:Platform.OS === 'ios'? windowHeight  * 0.020:  windowHeight  * 0.020,
        alignContent:"center",
        alignItems:"center",
        justifyContent:"space-between",
        flexDirection:"row"
    },
      AddNewAddressesText:{
      color:"black",
      fontSize:Platform.OS === 'ios'? windowHeight  * 0.022:  windowHeight  * 0.022,
      fontWeight:"500",
      marginLeft:Platform.OS === 'ios'? windowHeight  * 0.020:  windowHeight  * 0.020,
    },
    PersonalAddressesText:{
      color:"black",
      fontSize:Platform.OS === 'ios'? windowHeight  * 0.025:  windowHeight  * 0.025,
      fontWeight:"bold",
      marginLeft:Platform.OS === 'ios'? windowHeight  * 0.020:  windowHeight  * 0.020,
    },
   
  });