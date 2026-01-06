import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import Modal from "react-native-modal";
import { Colors } from "../../../constants/Colors";
import useNavBottomHeight from "../../../hooks/useNavBottomHeight";
import { formatToDollars } from "../../../logics/format";
import { formatToNaira } from "../../../logics/lib";
import { BidShow, bidShowProducts } from "../types/types";
import { MaterialCommunityIcons, Octicons } from "@expo/vector-icons";
import colors from "native-base/lib/typescript/theme/base/colors";

interface PostCommentModalProps {
  productDetails:bidShowProducts,
  open: boolean;
  onClose: () => void;
  onFinished: (text: number) => void;
  BidShow:BidShow
}
const CustomBidModal: React.FC<PostCommentModalProps> = ({ productDetails,open, onClose, onFinished,BidShow }) => {
  const [price, setPrice] = useState<number>(productDetails?.listingDiscount||BidShow.listingPrice);

const bottomHeight=useNavBottomHeight();
  return (
    <Modal
      isVisible={open}
      onBackdropPress={onClose}
      onSwipeComplete={onClose}
      swipeDirection="down"
      style={styles.modal}
    >

      <KeyboardAvoidingView behavior={Platform.OS=="ios" ? "padding" : "height"} style={styles.container}>
      
<View style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,flexDirection:"row",gap:20}}>

    <TouchableOpacity 
    style={[styles.actionButton,{
        backgroundColor:"#e0e1eaff"
    }]}
     onPress={() => setPrice((prev) => prev - 1)}>
      <Text style={{fontWeight:"bold",textAlign:"center"}}>
        <Octicons name="dash" size={30} color="black"/>
      </Text>
    </TouchableOpacity>
<TextInput
keyboardType="numeric"
        style={styles.input}
        value={price.toString()}
        onChangeText={(text)=>setPrice(Number(text))}
        placeholder={formatToNaira(price,false)}
        />

<TouchableOpacity style={[styles.actionButton,{
    backgroundColor:Colors.primary
}]} onPress={() => setPrice((prev) => prev+1)}>
     <Text style={{fontWeight:"bold",textAlign:"center"}}>
       <MaterialCommunityIcons
        name="plus"
        size={30}
        color="white"

        />
     </Text>
    </TouchableOpacity>

</View>

       <TouchableOpacity onPress={()=>{
        onClose();
        onFinished(price);
       }} style={styles.button}>
<Text style={{fontSize:18,color:Colors.white,textAlign:"center"}}>Submit Bid</Text>
        </TouchableOpacity>
<View style={{height:bottomHeight}}></View>
      </KeyboardAvoidingView>

    </Modal>
  );
};

export default CustomBidModal;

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
    marginBottom: 12,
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
   alignItems:"flex-start",
   flexGrow:1,
   textAlign:"center",
   justifyContent:"center",
   fontSize:22,
   fontWeight:"bold",

   padding:10,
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
