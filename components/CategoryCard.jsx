import React from 'react'
import {View , Text ,Image,ImageBackground,StyleSheet ,TouchableOpacity ,Dimensions,Platform} from 'react-native'
import { useRouter } from 'expo-router';
import { iOSFont,AndroidFont } from '../components/Styles/style';
import image from '../assets/curve.png'
import { useDispatch } from 'react-redux';
import { setSubcategoryID } from 'Redux/Stores/appSettings';
const windowWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


const CategoryCard = ({data}) => {
  
  const navigation = useRouter();
  const dispatch = useDispatch();

    return ( 
      <TouchableOpacity
      onPress={() =>{ dispatch(setSubcategoryID(data.id)), navigation.navigate("/(view)/Subcategory")}}
         style={styles.box} 
      >
        <View  style={{}}>
             <Text style={styles.text}>{data.name}</Text>
        </View>
      
        <ImageBackground source={image} resizeMode="cover" style={styles.ImageBackground}>
            <Image source={{
          uri: data.image,
        }} 
            style={styles.image}
        />
        </ImageBackground>
   </TouchableOpacity> 
     );
}

const styles = StyleSheet.create({
  box: 
  {
      marginTop:5,
      backgroundColor:"white",
      marginLeft:5,
      borderColor:"#E0EAE7",
      borderWidth:2,
      borderRadius:5,
      height:Platform.OS === 'ios'?  windowWidth  * 0.40:  windowWidth * 0.40,
      width:Platform.OS === 'ios'? windowWidth  * 0.31:  windowWidth * 0.31,
      justifyContent:"space-between"
  },
  
  container:{
   width:Platform.OS === 'ios'? windowWidth  * 0.30:  windowWidth * 0.30,
   height:Platform.OS === 'ios'? windowWidth  * 0.18:  windowWidth * 0.18,
   display:"flex",
   alignItems:"center"
  },
  text:{
  
       fontWeight:"400",
       fontSize:Platform.OS === 'ios'?  windowWidth  * 0.035:  windowWidth * 0.035,
       fontFamily:Platform.OS === 'ios'? iOSFont:AndroidFont,
       marginLeft:8
  },

  ImageBackground:
  {
    height:Platform.OS === 'ios'?  windowWidth  * 0.2:  windowWidth * 0.2,
    width:Platform.OS === 'ios'? windowWidth  * 0.30:  windowWidth * 0.30,
    justifyContent:"center",
    alignItems:"center"


  },image:
  {
    height:Platform.OS === 'ios'?  windowWidth  * 0.2:  windowWidth * 0.2,
    width:Platform.OS === 'ios'? windowWidth  * 0.2:  windowWidth * 0.2,
    marginBottom:20

  }
}); 
export default CategoryCard;