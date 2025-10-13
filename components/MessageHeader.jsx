import * as React from 'react';
import { StyleSheet, Text, View ,TouchableOpacity,Dimensions,Platform} from 'react-native';


const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const MessageHeader = () => {
     const messageCounter = 33;
    return ( 
        <View style={{backgroundColor:"#ADE5E3",height:Platform.OS === 'ios' ? windowWidth * 0.3: windowWidth * 0.03}}> 
        <Text style={style.headerText}>Messages</Text> 
   
      </View>
     );
}
 
const style = StyleSheet.create({
  
  headerText:
  {
  fontSize:Platform.OS === 'ios' ? windowWidth * 0.06: windowWidth * 0.06,
  fontWeight:'bold',
  paddingLeft:Platform.OS === 'ios' ? windowWidth * 0.03: windowWidth * 0.03,
  marginTop:Platform.OS === 'ios' ? windowWidth * 0.19: windowWidth * 0.19,
  marginLeft:Platform.OS === 'ios' ? windowWidth * 0.03: windowWidth * 0.03,
  },
  menuContainer:
  { 
    display:"flex",
    flexDirection: 'row',

  },
  buttonContainer: {
    marginTop:Platform.OS === 'ios' ? windowWidth * 0.03: windowWidth * 0.03,
    marginLeft:Platform.OS === 'ios' ? windowWidth * 0.02: windowWidth * 0.02,
    height:Platform.OS === 'ios' ? windowWidth * 0.2: windowWidth * 0.2,
    width:Platform.OS === 'ios' ? windowWidth * 0.3: windowWidth * 0.3,
    justifyContent:"center",
    alignItems:"center",
    borderWidth:2,
    borderColor:'#E4E4E4',

  },
  buttonText:
  {
    color:'rgb(255,145,0)',
    textAlign:"center"
  }

  
});
export default MessageHeader;


