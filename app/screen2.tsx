import React from "react";
import {View,Text,StyleSheet,Image,Platform, Dimensions ,TouchableOpacity} from "react-native";
import { StatusBar } from 'expo-status-bar';
import { W } from "../components/Styles/style";
import { Link } from "expo-router";
import { useRouter } from "expo-router";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const fontScale = Dimensions.get('window').fontScale;

 
const OnboardB = () =>
{
      const navigation = useRouter();
    return (
      <View style={style.container}>
      <TouchableOpacity
         onPress={() => navigation.replace("/currency")}
        style = {{flexDirection:"row"}}
        >  
          <Text allowFontScaling={false} style = {style.skipText}>Skip</Text>
      </TouchableOpacity>
        
         <Image style={style.OnboardImage} source={require('../assets/onboardb.png')} />
         <Text style = {style.logoText}>Choose item</Text>
         <Text allowFontScaling={false}  style = {style.descriptionText1}>Make a smart choice with us choose from</Text>
         <Text allowFontScaling={false}  style = {style.descriptionText2}>our wide range of products.</Text>
         <View style = {style.groupload}>
            <View style = {style.group}>
                <View style = {style.group1}></View><View style = {style.group2}></View><View style = {style.group3}></View>     
            </View>
            <View>
              <Link href="/screen3" asChild>
                 <TouchableOpacity  >  
                 <Image style={style.loadaImage} source={require('../assets/loadb.png')} />
                </TouchableOpacity>    
                 </Link>              
            </View>
         </View>
         <StatusBar style="dark" />
     </View>
    )
}


const style = StyleSheet.create({

  container:
  {
     backgroundColor:`white`,
     display:"flex",
     flex:1,
     justifyContent:"center",
     alignItems:"center",
     padding:W(0.03)

  

  },
  skipText:
  {
    color:"black",
    fontSize: fontScale * 20.2,
    marginLeft:windowWidth * 0.80,
    marginTop:W(0.0)

  },
  OnboardImage:{
    height:W(1.0),
    width:Platform.OS === 'ios'?windowWidth * 0.95:windowWidth * 0.95,
    marginTop:W(0.03),
    marginLeft:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
    borderRadius:5,  
  },
  logoText:
  {
    color:"black",
    fontSize: windowHeight * 0.03,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.02:windowHeight * 0.02,
    textAlign:"center"
  },
  descriptionText1:
  {
    color:`rgba(2, 0 , 0, 0.39)`,
    fontSize: 16,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,   
    textAlign:"center",

    
  },
  descriptionText2:
  {
    color:`rgba(2, 0 , 0, 0.39)`,
    fontSize:16,
    textAlign:"center",
    marginTop:2
  },
  groupload:{
      display:"flex",
     flexDirection:"row",
     height:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,   
     margin:W(0.01),
     marginTop:W(0.15)
    
     
  },
  group:{
    flexDirection:"row",
    marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
    marginRight:W(0.42),
    backgroundColor:"white"
 },
  groupaImage:{
    height:Platform.OS === 'ios'?windowHeight * 0.02:windowHeight * 0.08,
    width:Platform.OS === 'ios'?windowWidth * 0.45:windowWidth * 0.05,
    marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
    marginLeft:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
    borderRadius:50,
  
  },
  group1:
  {
    backgroundColor:"orange",
    height:Platform.OS === 'ios'?windowHeight * 0.004:windowHeight * 0.004,
    width:Platform.OS === 'ios'?windowWidth * 0.08:windowWidth * 0.05,
    marginRight:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
    borderRadius:50,
  },
  group2:
  {
    backgroundColor:"orange",
    height:Platform.OS === 'ios'?windowHeight * 0.004:windowHeight *  0.004,
    width:Platform.OS === 'ios'?windowWidth * 0.08:windowWidth * 0.08,
    marginRight:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
    borderRadius:50,
  },
  group3:
  {
    backgroundColor:"grey",
    height:Platform.OS === 'ios'?windowHeight * 0.004:windowHeight *  0.004,
    width:Platform.OS === 'ios'?windowWidth * 0.08:windowWidth * 0.08,
    borderRadius:50,
  },
  loadaImage:{
    marginTop:W(0.04),
    height:Platform.OS === 'ios'?windowHeight * 0.08:windowHeight * 0.08,
    width:Platform.OS === 'ios'?windowHeight * 0.08:windowHeight * 0.08,
    borderRadius:50,  
  },
})

export default OnboardB;