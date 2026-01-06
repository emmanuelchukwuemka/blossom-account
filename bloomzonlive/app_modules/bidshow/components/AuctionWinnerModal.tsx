import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, FlatList, ActivityIndicator, Alert, Image } from "react-native";
import Modal from "react-native-modal";
import { Colors } from "../../../constants/Colors";
import useNavBottomHeight from "../../../hooks/useNavBottomHeight";
import { BidShow, bidShowProducts, BidShowRealTimeSettings } from "../types/types";
import { MaterialCommunityIcons, Octicons } from "@expo/vector-icons";
import ListingProductCard from "./ListingProductCard";
import { height } from "../../../glob/style";
import { Product } from "../../types/product.interface";
import { getErrorMessage, parse } from "../../../logics/date";
import { bloomzonlive_api } from "../../../configs/api";
import useUser from "../../../hooks/useUser";


interface props{
    open:boolean,
    data:BidShowRealTimeSettings,
    isUser:boolean,
    onClose:()=>void
}
const AuctionWinnerModal: React.FC<props> = ({  open,onClose,data,isUser}) => {
    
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
<Text style={styles.header}>{""}</Text>
<TouchableOpacity onPress={()=>{
    onClose();
}} style={{position:"absolute",right:0,top:0}}>
<MaterialCommunityIcons name="close" size={24} color="black" />
    </TouchableOpacity>




</View>

<View style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
<Image source={{uri:data?.currentAuctionWinningOrder?.userPics}} style={{width:100,height:100,borderRadius:50,backgroundColor:"#dfdfeaff"}}/>
</View>

<Text style={{textAlign:"center",marginTop:10}}>@{data?.currentAuctionWinningOrder?.username}</Text>
<Text style={{textAlign:"center",fontSize:20,fontWeight:"bold",marginTop:10}}>Auction Winner</Text>
    
    {isUser && <TouchableOpacity style={{backgroundColor:Colors.primary,paddingVertical:10,borderRadius:10,marginTop:20}}>
        <Text style={{color:'white',textAlign:"center",fontWeight:"bold"}}>{"Proceed order"}</Text>
    </TouchableOpacity>}
    
      </View>

    </Modal>
  );
};

export default AuctionWinnerModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  container: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    maxHeight:height*0.5,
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
  }
});
