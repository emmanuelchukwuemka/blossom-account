import React,{useState} from "react";
import {  StyleSheet,TouchableOpacity,View,Platform,Dimensions} from "react-native";
import { useRouter,useNavigation } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

const windowHeight = Dimensions.get('window').height;



const Header = () =>{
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
              onPress={()=>router.back()

              }
           >
             <Ionicons name="chevron-back" size={34} color="black" />
          </TouchableOpacity>
        </View>
      
      </View>
     );
}
const styles = StyleSheet.create({
    container:
       {
        padding:5,
        backgroundColor:"powderblue", 
        flexDirection:"row",
        width:"100%",


    },
    backButton:{
      marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
      
    }
  });
 
export default Header;