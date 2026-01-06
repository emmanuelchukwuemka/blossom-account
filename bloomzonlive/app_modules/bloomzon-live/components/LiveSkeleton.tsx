import { View, Text, ActivityIndicator } from 'react-native'
import React from 'react'

const LiveSkeleton = () => {
  return (
    <View style={{flex:1,backgroundColor:"#000",display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'row'}}>
      <ActivityIndicator size="large" color={'white'}/>
    </View>
  )
}

export default LiveSkeleton