import React,{useState} from "react";
import {  StyleSheet,TouchableOpacity,Text,TextInput ,View,Platform,Dimensions} from "react-native";
import { useRouter,useNavigation } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;



const Header= () =>{
      const navigation = useNavigation();
      const router = useRouter();
       const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      router.push("/home"); // fallback route or default page
    }
  };



   
        return ( 
        <View style = {styles.container}>
           <View  style={styles.backButton}> 
            <TouchableOpacity
               onPress={handleGoBack}
           >
              <Ionicons name="arrow-back-outline" size={25} color="black" />
     
          </TouchableOpacity>
    
        </View>

        <View style={styles.backButton}>
            <Text>Terms & Condition</Text>

        </View>
        <View style={styles.backButton}>
            <Text>Bloomzon</Text>
  
        </View>
      </View>
     );
}
const styles = StyleSheet.create({
    container:
       {
        marginTop:50,
        flexDirection:"row",
        width:"100%",
        justifyContent:"space-between",
        alignItems:"center",
        alignContent:"center",
        marginLeft:Platform.OS === 'ios' ? windowWidth * 0.04: windowWidth * 0.04,
        paddingRight:Platform.OS === 'ios' ? windowWidth * 0.08: windowWidth * 0.08,
    },
    backButton:{
      display:"flex",
      flexDirection:"row"
      
    },

  });
 
export default Header;