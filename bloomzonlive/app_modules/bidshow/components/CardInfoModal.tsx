import React, { useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, FlatList, Image } from "react-native";
import Modal from "react-native-modal";
import { Colors } from "../../../constants/Colors";
import useNavBottomHeight from "../../../hooks/useNavBottomHeight";
import { formatToDollars } from "../../../logics/format";
import { formatToNaira } from "../../../logics/lib";
import { BidShow, bidShowProducts } from "../types/types";
import { MaterialCommunityIcons, MaterialIcons, Octicons } from "@expo/vector-icons";
import colors from "native-base/lib/typescript/theme/base/colors";
import ListingProductCard from "./ListingProductCard";
import { height } from "../../../glob/style";
import { avater } from "../../bloomzon-reels/screens/BloomzonReels";

interface Props {
  open: boolean;
  onClose: () => void;
  BidShow:BidShow
}

export interface cardInfo{
    name:string,
    shippingAddress:string,
    paymentMethod:string,
    cardNumber:string,
    cvc:string,
}
const CardInfoModal: React.FC<Props> = ({ open, onClose,BidShow }) => {


const sampleCardInfo:cardInfo = {
  name: "Demo",
  shippingAddress: "123 Street St, fetch user card details here",
  paymentMethod: "Visa",
  cardNumber: "1234 5678 9012 3444",
  cvc: "123",
};
    const bottomHeight=useNavBottomHeight();
    const [following,setFollowing]=useState<boolean>(false);
  return (
    <Modal
      isVisible={open}
      onBackdropPress={onClose}
      onSwipeComplete={onClose}
      swipeDirection="down"
      style={styles.modal}
    >

      <View style={styles.container}>
      
      <View style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexDirection:"row",marginBottom:20}}>
<Text style={styles.header}>{"Checkout Info"}</Text>

<TouchableOpacity onPress={()=>{
    onClose();
}} style={{position:"absolute",right:0,top:0}}>
<MaterialCommunityIcons name="close" size={24} color="black" />
    </TouchableOpacity>
</View>

<View style={{padding:16}}>
<Text style={{fontWeight:"bold",fontSize:18}}>Shipping Address</Text>
<Text>{sampleCardInfo.name}</Text>
<Text>{sampleCardInfo.shippingAddress}</Text>
    </View>

    <View style={{backgroundColor:"#efebebff",width:"100%",height:3}}/>

<View style={{padding:16}}>
<Text style={{fontWeight:"bold",fontSize:18}}>Payment</Text>

<View style={{display:"flex",alignItems:"center",justifyContent:"flex-start",gap:10,flexDirection:"row",marginTop:10}}>

<Image source={require("../assets/masterCard.png")} style={{width:50,height:50}}/>

<View>
<Text>{sampleCardInfo.paymentMethod}</Text>
<Text>****{sampleCardInfo.cardNumber.slice(0,-5)}</Text>

</View>
</View>


    </View>

<View style={{height:bottomHeight}}></View>
      </View>

    </Modal>
  );
};

export default CardInfoModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  container: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    paddingBottom:20,
    borderTopRightRadius: 20,
  },
  header: {
    alignItems: "center",
    fontWeight:"bold",
    fontSize:20
  },
  dragHandle: {
    width: 50,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#ccc",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  actionButton:{
    borderRadius:10,
    width:50,
    height:50,
    display:"flex",
    justifyContent:"center",
    alignContent:"center"
  },
  followButton:{
    backgroundColor:Colors.primary,
    padding:14,
    borderRadius:30
  },
  followingButton:{
    backgroundColor:'#e2dddd2d',
    borderWidth:2,
    borderColor:Colors.primary,
    padding:14,
    borderRadius:30

  }
});
