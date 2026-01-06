import { View, Text } from 'react-native'
import React, { useEffect } from 'react'

export default function BloomzonTvMain() {
    useEffect(()=>{
console.log("component mounted without anything to render")
    },[])
  return (
    <View>
      <Text>Main</Text>
    </View>
  )
}