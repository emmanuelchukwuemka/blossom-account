import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import MyButton from '../../../../utils/button'
import globStyle from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { BR } from '../../../../utils/height'


interface props{
    name:string,
    click:()=>void,
    image:any,
    description:string
}
const Shop:React.FC<props> = ({name,click,image,description}) => {
  return (
    <View style={style.container}>
        <BR height={10}/>
<Text style={{textAlign:"center",fontWeight:"bold"}}>{(name||"").toUpperCase()}</Text>
<BR height={10}/>

<View style={[globStyle.flexCenter,globStyle.flexItem]}>
    <Image source={image} style={{width:100,height:100,borderRadius:50}}/>
</View>
<BR height={20}/>

<Text style={{textAlign:"center"}}>{description}</Text>
<BR height={10}/>

<MyButton onPress={click} style={{backgroundColor:"#82eaee2c",color:Colors.darkGray}} textStyle={{color:Colors.darkGray}} label='Shop now'></MyButton>
    </View>
  )
}


const style=StyleSheet.create({
    container:{
        backgroundColor:Colors.lighterGray,
        borderRadius:10,
        minHeight:200,
        width:200,
        padding:16,
        // marginTop:10
    }
})
export default Shop
