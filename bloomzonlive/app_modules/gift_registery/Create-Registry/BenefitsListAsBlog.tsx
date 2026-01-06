import { Entypo, Feather, FontAwesome, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import React from 'react'
import { Text, View } from 'react-native';
import globStyle from '../../../glob/style';
import { BR } from '../../../utils/height';
import { Colors } from '../../../constants/Colors';

const BenefitsListAsBlog = () => {
    const giftListInfo = [
        {
          title: "Earth's biggest selection",
          icon: <Entypo name="globe" color={Colors.color2} size={34} />, // Replace with your icon component
          text: "You can add any product available on Bloomzon to your Child's Gift List."
        },
        {
          title: "Easy to share",
          icon: <FontAwesome color={Colors.color2} name="envelope-o" size={34} />, // Replace with your icon component
          text: "You can share your gift list with friends and family so they'll know exactly what to get."
        },
        {
          title: "90-day returns",
          icon: <FontAwesome5 name="hand-holding-usd" size={34} color={Colors.color2}/>, // Replace with your icon component
          text: "Gift not quite right? It can be returned within 90 days."
        },
        {
          title: "Thank you list",
          icon: <MaterialIcons name="list-alt" color={Colors.color2} size={34} />, // Replace with your icon component
          text: "We keep a list of who bought what gift and when, so it's easy for you to send a personalized thank you note."
        }
      ];
      
  return (
    <View>
<BR height={10}/>

<View style={[globStyle.flexItem,globStyle.flexCenter]}>
<Text style={{fontWeight:"bold",textAlign:"center",fontSize:18,maxWidth:"80%"}}>
Enjoy the benefits of a Gift List for a Child's Birthday</Text>
</View>
<BR height={16}/>
<View style={[globStyle.flexItem,globStyle.row,{
    padding:10
}]} >
{giftListInfo.map((e:any,i:number)=>{

return (<View key={i} style={{width:"48%"}}>
<View style={[globStyle.flexItem,globStyle.flexCenter,{
    padding:10
}]}>
{e.icon}
</View>
        <Text style={{textAlign:"center",fontWeight:"bold",fontSize:14}}>{e.title}</Text>
        <Text style={{textAlign:"center",color:Colors.gray}}>{e.text}</Text>
        </View>
)

})}
    </View>
<BR height={16}/>
    </View>
  )
}

export default BenefitsListAsBlog