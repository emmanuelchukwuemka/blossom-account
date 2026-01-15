import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import globStyle from '../../../../glob/style'
import { BR } from '../../../../utils/height'
import Heading from 'util/custom/heading'
interface props{
    heading:string,
    subText:string,
    mainText:string,
    image:any,
    learnMore:()=>void
}
export const AdsText:React.FC<props>= ({heading,subText,mainText,image,learnMore}) => {
  return (
    <View>
        <BR height={10}/>
<Heading>{heading}</Heading>
<Text>{subText}</Text>
<View style={[globStyle.flexCenter,globStyle.flexGap16,globStyle.flexItem,{maxWidth:'100%',padding:5}]}>
    <Image source={image} style={{width:100,height:80,borderRadius:5}}/>
    <View style={{width:"70%"}}>
    <Text>{mainText}</Text><TouchableOpacity onPress={()=>{
        learnMore()
    }}>
    <Text style={{fontWeight:"bold"}}>Learn more..</Text>
    </TouchableOpacity>
    </View>
</View>
<BR height={10}/>
    </View>
  )
}
