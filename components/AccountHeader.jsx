import React,{useEffect} from 'react'
import {Text , View ,StyleSheet,StatusBar,Dimensions,Platform} from 'react-native'


const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const AccountHeader = () => {
 
    return ( 
       <View style = {style.container}>
         <StatusBar
              backgroundColor="black" />
        <View style = {style.header}>
            <Text style={style.LOGO}>Account</Text>
            <View style={style.iconsContainer}>
          
            </View>
     
        </View>           
       </View>
     );
}

const style = StyleSheet.create({
  container:
  {
    height:Platform.OS === 'ios' ? windowHeight * 0.12: windowHeight * 0.15,


  },
  header:{
     display:"flex",
      flexDirection:'row',
      justifyContent:"space-between",
      margin:Platform.OS === 'ios' ? windowHeight * 0.01: windowHeight * 0.01,
      marginTop:Platform.OS === 'ios' ? windowHeight * 0.06: windowHeight * 0.06,
      height:Platform.OS === 'ios' ? windowHeight * 0.12: windowHeight * 0.15,
      
  },
  LOGO:{
    color:'black',
    fontSize:Platform.OS === 'ios' ? windowWidth * 0.10: windowWidth * 0.12,
    fontWeight:'normal',


  },
  iconsContainer:{
    display:'flex',
    flexDirection:"row"
  }
})
 
export default AccountHeader;

