import { View, Text } from 'react-native'
import React from 'react'
import Browse from 'bloomzonlive/app_modules/bloomzon-live/screens/Browse'
import { router } from 'expo-router'

const SelectInterest = () => {
  return (
    <View>
        <Browse onPress={()=>{
            router.replace("/bloomzon-reels/view");
        }}/>
    </View>
  )
}

export default SelectInterest