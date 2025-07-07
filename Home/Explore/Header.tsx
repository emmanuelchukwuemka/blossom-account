import { useNavigation } from "@react-navigation/native";
import React,{useState , useEffect} from "react";
import {View ,Text,StyleSheet,TouchableOpacity ,Platform,Dimensions} from "react-native"
import { Entypo } from '@expo/vector-icons';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const fontScale = Dimensions.get('window').fontScale;

interface HeaderProps {
  title?: string;
  image?: string;
  price?: number;
  data?: any;
}

const Header: React.FC<HeaderProps> = ({ title, image, price, data }) => {
  const query = " SELECT * FROM products LIMIT  0  OFFSET 210";
  return (
    <View style={styles.container}>
      <View style={styles.container1}>
        <View style={styles.container2}>
          <Text style={styles.flashdealText}>Explore</Text>
        </View>
      </View>
      <View></View>
    </View>
  );
};

   const styles =StyleSheet.create({
    container:
    {
    
      backgroundColor:'white',
      borderWidth:1,
      borderColor:'rgba(25 , 35, 255 , 0.1)',
      width:Platform.OS === 'ios'?windowWidth * 1.0:windowWidth * 1.1,
      height:Platform.OS === 'ios'?windowWidth * 0.17:windowWidth * 0.17,
      marginBottom:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
      flexDirection:'row',
      alignItems:'center',
      justifyContent:'space-between'
  
    },
    container1:{
       marginLeft:Platform.OS === 'ios'?windowWidth * 0.00:windowWidth * 0.00,
       marginTop:Platform.OS === 'ios'?windowWidth * 0.04:windowWidth * 0.05,
       marginBottom:Platform.OS === 'ios'?windowWidth * 0.04:windowWidth * 0.05,
       flexDirection:'row'
    },
    container2:{
      marginLeft:Platform.OS === 'ios'?windowWidth * 0.03:windowWidth * 0.04,
    },
    flashdealText:{
      fontWeight:'bold',
      fontSize:Platform.OS === 'ios'?windowWidth * 0.04:windowWidth * 0.040,
      color:'black',
      marginLeft:Platform.OS === 'ios'?windowWidth * 0.04:windowWidth * 0.040,
    },
    icon:
    {
        marginLeft:Platform.OS === 'ios'?windowHeight * 0.009:windowHeight * 0.05,
        marginRight:Platform.OS === 'ios'?windowHeight * 0.02:windowHeight * 0.01,
    },
    time:
    {
      color:'white',
      fontWeight:'bold'
    }
  }); 

   export default Header;