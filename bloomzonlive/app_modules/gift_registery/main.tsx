import React from 'react'
import { Platform, Text, TouchableOpacity, View } from 'react-native'
import globStyle, { height, screenPadding } from '../../glob/style'
import { BR } from '../../utils/height'
import { Colors } from '../../constants/Colors'
import { Feather } from '@expo/vector-icons'
import SwipableHomeHeadingTaps from './components/homeHeading'
import { useDispatch } from 'react-redux'
// import { setBottomSheet, setBottomSheetComponent } from '../../redux/slices/blozomSearchSlice'
import useUser from '../blozomSearch/Hooks/useUser'
import { router } from 'expo-router'

const RegistryMain = () => {
  const dispatch=useDispatch();
  const {user}=useUser()
  return (
  <View style={{padding:screenPadding,backgroundColor:"white"}}>
<View style={[globStyle.flexItem,globStyle.flexBetween]}>
    <Text style={{fontWeight:"bold",fontSize:18}}>
        List & Registries
    </Text>

    <TouchableOpacity onPress={()=>{
  // navigation.navigate("CreateRegistry" as never)
  router.push('/registry-screens/create-registry' as never)
    }}>
        {user?.id && <Text style={{color:Colors.color2,fontWeight:"500"}}>
           <Feather size={16} name="plus"/> Create new</Text>}
    </TouchableOpacity>
</View>
{/* <BR height={15}/> */}
<View style={{width:"100%",height:height-(height/8)}}>
<SwipableHomeHeadingTaps/>
<BR/>
</View>
    </View>
  )
}

export default RegistryMain