import React,{useState} from "react";
import {  StyleSheet,TouchableOpacity,Text,TextInput ,View,Platform,Dimensions} from "react-native";
import { EvilIcons } from '@expo/vector-icons';
import { useSelector} from 'react-redux';
import { useDispatch } from "react-redux";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;



const Header= () =>
{
     const navigation = useRouter();
     const dispatch = useDispatch();
     const userType = useSelector((data:any)=>data.appState.userType)

   
        return ( 
        <View style = {styles.container}>
           <View  style={styles.backButton}> 
            <TouchableOpacity
               onPress={()=>navigation.replace("/signup")}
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