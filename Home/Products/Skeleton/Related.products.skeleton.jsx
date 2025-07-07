import React from 'react'
import {View,Text } from 'react-native'

  const RelatedProductSkeleton = ({isLoading}) =>
  {
    {
      return(
        <View style={{ flex: 1, padding: 24 ,alignItems:"center"}}>
           <Text>Loading...............</Text>
        </View>
      )
  }
  }

  export default RelatedProductSkeleton;