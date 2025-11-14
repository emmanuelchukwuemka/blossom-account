import { StyleSheet } from "react-native";
import { Colors } from "../../../constants/Colors";

export const storeStyles=StyleSheet.create({
    heading:{
        color:Colors.gray,
        fontSize:20
    },
    eliteStyle:{
        color:Colors.color,
        fontWeight:"bold"
    },
    priceStyle:{
        fontWeight:"bold",
        color:Colors.black,
        fontSize:16
    },
    priceCanceled:{
        color:Colors.gray,
        textDecorationColor:Colors.gray,
        textDecorationLine:"line-through"
    },
    promoParent:{
        alignSelf:"flex-start",
        padding:10,
        width:90,
        position:"relative",
        backgroundColor:Colors.yellow,
        paddingTop:4,
        paddingBottom:4
    },
    promoText:{
color:Colors.white,
fontWeight:"bold"
    },
    promoAngle:{
        width:20,
        height:22,
        position:"absolute",
        backgroundColor:"white",
        right:0,
        transform:"rotate(45deg)) translate(10px,-5px)",
    }
})