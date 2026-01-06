import { Colors } from '../constants/Colors';
import globStyle from '../glob/style';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';


interface props{
    text:string,
    image?:any,
    iconClick?:()=>void
}
const HeaderWithIcon:React.FC<props>= ({text,image,iconClick}) => {
    return (
       <View style={[globStyle.flex,globStyle.flexBetween,globStyle.alignCenter]}
       >

        <View style={[globStyle.flexItem,globStyle.alignCenter,{maxWidth:'87%'}]}>
<Text style={style.headingText}>
{text}
</Text>
</View>


{image}
       </View>
    );
}

export default HeaderWithIcon;

const style=StyleSheet.create({
    headingText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.black,
        marginBottom: 5,
      }
})
