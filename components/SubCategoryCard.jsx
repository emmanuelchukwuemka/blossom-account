import React from 'react'
import {View , Text ,Image,ImageBackground,StyleSheet ,TouchableOpacity ,Dimensions,Platform} from 'react-native'
import { useRouter} from "expo-router";
import { iOSFont,AndroidFont } from '../components/Styles/style';


const windowWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


const SubCategoryCard = ({data}) => {
  
  const navigation = useRouter();
      

    return ( 
      <TouchableOpacity
     // onPress={() => navigation.navigate("SubCategoryProduct",{categoryID:data.id})}
         style={styles.box} 
      >
        <View  style={styles.imageContainer}>
           <Image source={{
             uri: data.image,
           }} 
            style={styles.image}
           />
        </View>
       
          <View  style={{height:Platform.OS === 'ios'?  windowWidth  * 0.15:  windowWidth * 0.15}}>
             <Text style={styles.text}>{data.name}</Text>
        </View>
      
     
   </TouchableOpacity> 
     );
}
const styles = StyleSheet.create({
  box: 
  {
     
      height:Platform.OS === 'ios'?  windowWidth  * 0.30:  windowWidth * 0.30,
      width:Platform.OS === 'ios'? windowWidth  * 0.24:  windowWidth * 0.24,
      justifyContent:"center",
      alignItems:"center",
      marginBottom:Platform.OS === 'ios'?  windowWidth  * 0.05:  windowWidth * 0.05
  },

  text:{
  
       fontWeight:"400",
       fontSize:Platform.OS === 'ios'?  windowWidth  * 0.028:  windowWidth * 0.028,
       fontFamily:Platform.OS === 'ios'? iOSFont:AndroidFont,

  },

  imageContainer:
  {
    height:Platform.OS === 'ios'?  windowWidth  * 0.25:  windowWidth * 0.25,
    width:Platform.OS === 'ios'? windowWidth  * 0.22:  windowWidth * 0.22,
    borderColor:"#E0EAE7",
    borderWidth:2,
    borderRadius:5,
    backgroundColor:"white",
    justifyContent:"center",
    alignItems:"center",
    marginBottom:5

  },image:
  {
    height:Platform.OS === 'ios'?  windowWidth  * 0.17:  windowWidth * 0.17,
    width:Platform.OS === 'ios'? windowWidth  * 0.15:  windowWidth * 0.15,


  }
}); 
export default SubCategoryCard;