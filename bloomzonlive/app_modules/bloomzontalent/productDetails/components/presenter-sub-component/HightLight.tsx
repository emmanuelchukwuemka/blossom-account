import { Divider } from 'react-native-elements'
import React from 'react'
import { Image, ImageBackground, StyleSheet, View } from 'react-native'
import { Text } from 'react-native-elements'
import { BR } from '../../../../../utils/height'
import globStyle from '../../../../../glob/style'


const HightLight= () => {
  return (
<ImageBackground source={require("../../../assets/cloth1.jpeg")} imageStyle={{
       
      

    }}>
        <View style={[styles.overlayContainer]}>
        

<View style={styles.card}>

<Text style={{fontWeight:"bold",fontSize:18}}>On-Time dispatch Guarantee</Text>

<BR height={16}/>






<BR height={5}/>
<Text style={{}}>claim competition for delayed dispatch</Text>
<Divider/>
<BR height={10}/>
<Text style={{fontWeight:"bold",fontSize:18}}>Payments</Text>
<View style={[globStyle.flexItem,globStyle.flexGap5]}>
    <Image style={styles.img} source={require("../../../assets/visa.jpeg")} width={30} height={20}/>
    <Image style={styles.img} source={require("../../../assets/mastercard.png")} width={30} height={20}/>
    <Image style={styles.img} source={require("../../../assets/paypal.png")} width={30} height={20}/>
    <Image style={styles.img} source={require("../../../assets/gpay.png")} width={30} height={20}/>
</View>
<Text>Enjoy encrypted and secured payment</Text>
</View>

    </View>
    </ImageBackground>
  )
}


const styles=StyleSheet.create({
    card:{
        width:"100%",
        padding:16,
        backgroundColor:"white",
        borderRadius:10
    },
    img:{
width:60,
objectFit:"contain",
height:30
    },
    container:{
        width:"100%",
        height:"100%",
        padding:0,
        display:'flex',
        alignItems:"center",
        justifyContent:"center",
        flexDirection:"row"
    },
    overlayContainer:{
        backgroundColor:"rgba(0, 0, 0, 0.41)",
        padding:20,
        display:"flex",
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        width:"100%",
        height:"100%"
    }
})
export default HightLight