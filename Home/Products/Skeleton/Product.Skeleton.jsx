import React from 'react'
import {View ,Platform, Dimensions,Image,StyleSheet } from 'react-native'



const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


  const ProductSkeleton = ({isLoading}) =>
  {
      return(
    <View style={style.container} >
      <Image
           style={style.image}
           source={require('../../../assets/bloomzonlogo.png')}
       />
      </View>
      )
  }

  const style = StyleSheet.create({
       container:
       {
    
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        width:Platform.OS === 'ios'? windowWidth * 1.0:windowWidth * 1.0,
        height: Platform.OS === 'ios'?windowHeight * 0.5:windowHeight * 0.5,
         
      },
      image:
      {
        width:Platform.OS === 'ios'? windowWidth * 0.30:windowWidth * 0.35,
        height: Platform.OS === 'ios'? windowWidth * 0.30:windowWidth * 0.35,
      }

  })

  export default ProductSkeleton;