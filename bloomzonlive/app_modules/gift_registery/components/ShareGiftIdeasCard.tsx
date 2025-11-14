import React from 'react'
import { Image, Text, View } from 'react-native'
import globStyle from '../../../glob/style'
import { BR } from '../../../utils/height'
import { Feather } from '@expo/vector-icons'

const ShareGiftIdeasCard = () => {
  return (<View style={{padding:10}}>
    <View style={[{
        width:"100%",
        borderRadius:10,
        padding:16,
        backgroundColor:"rgb(80, 189, 152)"
    },globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter,]}>
        <View style={{width:"60%"}}>
<Text style={{fontWeight:"bold",fontSize:18}}>Share git ideas your child will love</Text>
<BR height={10}/>
<View style={[globStyle.flexItem]}><Text style={{fontWeight:"600"}}>Create a Gift List</Text><Feather size={20} name="chevron-right"/>
</View>


</View>


<Image source={require("../../../assets/images/react-logo.png")} style={{width:100,height:80}}/>
    </View>
    </View>
  )
}

export default ShareGiftIdeasCard
