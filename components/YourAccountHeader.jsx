import React,{useState} from "react";
import {  StyleSheet,TouchableOpacity, TextInput ,View,Platform,Dimensions} from "react-native";
import { EvilIcons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
const screenWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;



const YourAccountHeader = () =>{

        const router = useRouter();
         const navigation = useNavigation();
     
         const handleGoBack = () => {
       if (navigation.canGoBack()) {
         navigation.goBack();
       } else {
         router.push("/home"); // fallback route or default page
       }
     };
   
        return ( 
        <View style = {styles.container}>
           <View > 
            <TouchableOpacity
              
              style={styles.backButton}
              onPress={handleGoBack}
           >
              <Ionicons name="arrow-back-outline" size={30} color="black" />
          </TouchableOpacity>
        </View>
          <View style={{flexDirection:"row",width:"86%",alignContent:"center",justifyContent:"center"}}> 
          <View style = {styles.search}>
           <EvilIcons name="search" size={24} color="black" />
        </View>
          <TextInput
        style={styles.input}

        placeholder = "Search......."
        placeholderTextColor={"grey"}
      />
       <View style = {styles.barcodeScanner}>
         <MaterialCommunityIcons name="barcode-scan" size={22} color="white" />
        </View>
       <View style = {styles.camera}>
           <EvilIcons name="camera" size={34} color="white" />
       </View>
       </View>
      </View>
     );
}
const styles = StyleSheet.create({
    container:
       {
        paddingTop:Platform.OS === 'ios'? screenWidth  * 0.022: screenWidth * 0.052,
        backgroundColor:"powderblue", 
        flexDirection:"row",
        width:"100%",
        justifyContent:"center",
        alignItems:"center",
        alignContent:"center"

    },
    backButton:{
      marginTop:Platform.OS === 'ios'? windowHeight * 0.03:windowHeight * 0.03,
      
    },
    input: {
      height: Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.06,
      marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
      padding: screenWidth* 0.01,
      width:"70%",
      borderColor:"blue",
      backgroundColor:"white",
      marginBottom:Platform.OS === 'ios'? screenWidth  * 0.012: windowHeight  * 0.012,
      paddingBottom:Platform.OS === 'ios'? screenWidth  * 0.012: screenWidth * 0.012,
      
    },
    camera:
    {
      backgroundColor:"white",
      marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
      paddingTop:Platform.OS === 'ios'? windowHeight * 0.012:windowHeight * 0.012,
      paddingLeft:screenWidth* 0.01,
      marginBottom:10,
      borderBottomRightRadius:10,
      borderTopRightRadius:10,
      height: Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.06,
      paddingRight:4,
     
    },
    barcodeScanner:
    {
      backgroundColor:"white",
      marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
      paddingTop:Platform.OS === 'ios'? windowHeight * 0.015:windowHeight * 0.015,
      paddingBottom:Platform.OS === 'ios'? screenWidth  * 0.012:windowHeight  * 0.0,
      marginBottom:Platform.OS === 'ios'? screenWidth  * 0.012:screenWidth  * 0.000,
      height: Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.06,
      backgroundColor:"white"
    },
    search:
    {
      backgroundColor:"white",
      marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
      paddingTop:Platform.OS === 'ios'? screenWidth  * 0.022:screenWidth  * 0.022,
      paddingBottom:Platform.OS === 'ios'? windowHeight  * 0.010:windowHeight  * 0.010,
      borderBottomLeftRadius:10,
      borderTopLeftRadius:10,
      marginBottom:10,
      marginLeft:0,
      paddingLeft:10
    }
  });
 
export default YourAccountHeader;