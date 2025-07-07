
import React from "react";
import {View ,Text,StyleSheet,Image,TouchableOpacity,Platform,Dimensions} from "react-native"

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

interface CardProps {
  image: string;
}

const Card: React.FC<CardProps> = ({ image }) => {



  return(
    <TouchableOpacity
     style={{ borderRadius:2}}>   
<View style = {styles.card}>
 <Image
  style={styles.image}
  source={{ uri:image}}
/>
</View>
</TouchableOpacity>
)   
}

const styles =StyleSheet.create({
  card:
  {
    alignItems:"center",
    justifyContent:"center",
    marginLeft:Platform.OS === 'ios'? windowWidth * 0.01:windowWidth * 0.01,
    marginRight:Platform.OS === 'ios'? windowWidth * 0.01:windowWidth * 0.01,
    backgroundColor:"#E4E4E4",
    borderWidth:1,
    borderRadius:5,
    borderColor:'rgba(25 , 25 , 255 , 0.1)',
    height:Platform.OS === 'ios'? windowWidth * 0.45:windowWidth * 0.45,
    width:Platform.OS === 'ios'? windowWidth * 0.38:windowWidth * 0.38,

  },
  image:{
    height:Platform.OS === 'ios'? windowWidth * 0.35:windowWidth * 0.35,
    width:Platform.OS === 'ios'? windowWidth * 0.3:windowWidth * 0.3,

  }

});

export default Card