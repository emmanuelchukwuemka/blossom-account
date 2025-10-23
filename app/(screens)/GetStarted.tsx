import React from "react";
import {View,Text,StyleSheet,Image,Platform , Dimensions ,TouchableOpacity} from "react-native";
import {useRouter} from "expo-router";
import Button from "../../components/LoginButton";
import SignUpButton from "../../components/SignUpButton";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const Getstarted = () =>
{
    const router = useRouter();
    return (
      <View style={style.container}>
       <TouchableOpacity
         onPress={() => router.replace("/home")}
        style = {{flexDirection:"row"}}
        >  
          <Text style = {style.skipText}>Skip</Text>
      </TouchableOpacity>
          <Image style={style.logo} source={require('../../assets/bloomzonlogo.png')} />
          <Text style={style.LYItext}>Get the best product in <Text style={style.BLOOMZON}>BLOOMZON</Text></Text>

             <SignUpButton />
             <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={{flex: 1, height: 1, backgroundColor: 'black'}} />
               <View>
               <Text style={{width: windowWidth * 0.12, textAlign: 'center',fontWeight:"bold"}}>OR</Text>
               </View>
               <View style={{flex: 1, height: 1, backgroundColor: 'black'}} />
              </View>
             <Button />
             
    
     
      </View>
    )
}

const style = StyleSheet.create({

  container:
  {
    backgroundColor:`rgba(245, 255 , 255 , 0.39)`,
     flex: 1,
     height:windowHeight
  }, 
  skipText:
  {
    color:"black",
    fontSize:Platform.OS === 'ios' ? windowWidth * 0.053:windowWidth * 0.053,
    marginLeft:windowWidth * 0.85,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.05:windowHeight * 0.05,
    marginBottom:Platform.OS === 'ios'?windowHeight * 0.05:windowHeight * 0.05,
  },
  logo:{
     marginTop:Platform.OS === 'ios' ? windowHeight * 0.02:windowHeight * 0.02,
     marginLeft:Platform.OS === 'ios' ? windowWidth * 0.32:windowWidth * 0.32,
     height:Platform.OS === 'ios' ? windowHeight * 0.18:windowHeight * 0.18,
     width:Platform.OS === 'ios' ? windowHeight * 0.18:windowHeight * 0.18,
 },
  LYItext:
  {
    marginTop:Platform.OS === 'ios' ? windowHeight * 0.06:windowHeight * 0.06,
    marginBottom:Platform.OS === 'ios' ? windowHeight * 0.26:windowHeight * 0.26,
    fontSize:Platform.OS === 'ios' ? windowWidth * 0.04:windowWidth * 0.04,
    textAlign:"center"
  },
  BLOOMZON:
  {
    fontSize:Platform.OS === 'ios' ? windowWidth * 0.042:windowWidth * 0.04,
     fontWeight:"bold",
     color:`rgba(2, 200, 205 , 0.79)`,
  }
})

export default Getstarted;