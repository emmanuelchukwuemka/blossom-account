import React from 'react'
import {View,Text,Platform,Dimensions} from 'react-native'

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

  const EmptyComponent = ({mb = 0,height=0}) =>
  {
      return(
        <View style={{padding: 1,height:height,alignItems:"center",marginBottom:Platform.OS === 'ios'?windowWidth * mb:windowWidth * mb}}>
       
        </View>
      )
  }

  export default EmptyComponent;