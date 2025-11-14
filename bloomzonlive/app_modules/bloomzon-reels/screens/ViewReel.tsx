import { View, Text } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import { StatusBar } from 'react-native'
import useNavHeight from '../../../hooks/useNavHeight'
import HeaderBar from '../components/headerBar'
import BloomzonReelComponent from './BloomzonReels'
import { router, useLocalSearchParams } from 'expo-router'
import { parse } from 'bloomzonlive/logics/date'

const ViewReel = () => {
const top=useNavHeight();
const params=useLocalSearchParams();
const item=parse(params.item)as any

if(!item){
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text style={{fontSize:20,fontWeight:'bold',color:'red'}}>Error: No item found</Text>
      <TouchableOpacity onPress={()=>router.back()} style={{marginTop:20,padding:10,borderRadius:10,backgroundColor:'white',borderWidth:1,borderColor:'gray'}}>
        <Text>Go Back</Text>
      </TouchableOpacity>
    </View>
  )
}
  return (
    <View style={{flex:1,backgroundColor:'black'}}>
      
        <View style={{height:top}}/>

<StatusBar translucent={false}
 backgroundColor={'#000000'} barStyle={'light-content'}/> 

              <HeaderBar title='Bloomzon Reels'/>

    <BloomzonReelComponent isActive={true} item={item}/>
    </View>
  )
}

export default ViewReel