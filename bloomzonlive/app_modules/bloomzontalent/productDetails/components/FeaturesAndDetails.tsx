import React from 'react'
import { Text, View } from 'react-native'
import globStyle, { screenPadding } from '../../../../glob/style'
import { BR } from '../../../../utils/height'
import { Colors } from 'bloomzonlive/constants/Colors'

interface props{
    heading:string,
    details:string[]
}
const FeaturesAndDetails:React.FC<props> = ({heading,details}) => {
  return (
    <View style={{width:"100%",padding:screenPadding,backgroundColor:"white"}}>
<Text style={{color:Colors.gray,fontWeight: "bold", fontSize: 18}}>{"Feature and Details"}</Text>
<BR height={5}/>
{details.map((e,i:number)=><View key={i+Date.now()} style={[globStyle.flexItem,globStyle.flexStart,globStyle.flexGap5,{marginTop:11},globStyle.alignCenter]}>
  <View style={[
    globStyle.flexCenter,globStyle.flexItem,
    {width:30,height:30,borderRadius:15,backgroundColor:Colors.gray}
  ]}>
    <Text  style={[{color:Colors.gray,padding:1}]}>{'-'}</Text>
    </View>
     <Text style={{maxWidth:"90%"}} key={i}>
{e}
</Text></View>)}
    </View>
  )
}

export default FeaturesAndDetails