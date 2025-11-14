import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, FlatList, ActivityIndicator, Alert } from "react-native";
import Modal from "react-native-modal";
import { Colors } from "../../../constants/Colors";
import useNavBottomHeight from "../../../hooks/useNavBottomHeight";
import { formatToDollars } from "../../../logics/format";
import { formatToNaira } from "../../../logics/lib";
import { BidShow, bidShowProducts } from "../types/types";
import { MaterialCommunityIcons, Octicons } from "@expo/vector-icons";
import colors from "native-base/lib/typescript/theme/base/colors";
import ListingProductCard from "./ListingProductCard";
import { height } from "../../../glob/style";
import { Product } from "../../types/product.interface";
import { getErrorMessage, parse } from "../../../logics/date";
import { bloomzonlive_api } from "../../../configs/api";
import useUser from "../../../hooks/useUser";
import { bidShows } from "../assets/demo-data";


interface ListingProps {
  open: boolean;
  onClose: () => void;
  BidShow:BidShow
}
const BidShowListingModal: React.FC<ListingProps> = ({ open, onClose,BidShow }) => {
 const [searchText,setSearchText]=useState<string>("");
 const [products,setProducts]=useState<Product[]>([]);
 const [loading,setLoading]=useState<boolean>(false);
 const [error,setError]=useState<string>("");
 const {token}=useUser();

 const [bidShowProducts,setBidShowProducts]=useState<bidShowProducts[]>(parse(BidShow?.productsIds)||[]) 
 useEffect(()=>{
  console.log("bidShowProducts",BidShow.productsIds)
setBidShowProducts(parse(BidShow.productsIds)||[]);
 },[BidShow.productsIds])
  
   const {user}=useUser();
   const updateBidshowProducts=async (bidShowsProducts:bidShowProducts[])=>{
     try{
      console.log("updating bidshow products",BidShow.id)
     const res= await bloomzonlive_api.put("/bidshow/"+BidShow.id,{
      productsIds:bidShowsProducts||[]
     });
     console.log(res.data);
     }
     catch(err:any){
Alert.alert("Error",getErrorMessage(err))
     }
     finally{

     }
   }
    const handleLovePress=async(product:Product)=>{
      setBidShowProducts((prev:bidShowProducts[]|any)=>{
       const newItems= prev.map((item:any)=>{
          if(item.productId.toString()==product?.id?.toString()){
            console.log("found",item.love,item?.love?.includes(user?.id.toString()||""),user?.id.toString()||"");
            const love=item?.love?.includes(user?.id.toString()||"")?item?.love?.filter((id:string)=>id!=user?.id):[...(item.love||[]),user?.id.toString()];
            return {...item,love};
          }
          return item;
        })
        updateBidshowProducts(newItems)
        return newItems
      })
   }

   useEffect(()=>{
    console.log(bidShowProducts)
   },[bidShowProducts])


const fetchProducts=async ()=>{
  try{
setLoading(true);
setError("");
const res=await bloomzonlive_api.get("/product-ids/"+JSON.stringify(parse(BidShow.productsIds).map(((e:any)=>e.productId))),{
  headers:{
    Authorization: `Bearer ${token}`,
  }
})
// console.log(res.data)
if(res?.data?.data)setProducts(res.data.data);
else setError("Product not found");

  }
  catch(err:any){
setError(getErrorMessage(err));
  }
  finally{
setLoading(false);
  }
}

useEffect(()=>{
fetchProducts();
},[]);
const bottomHeight=useNavBottomHeight();
const filtered=useMemo(()=>products.filter(product=>product.title.toLowerCase().includes(searchText.toLowerCase()) ||product.price.toString().includes(searchText)),[searchText,products]);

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
<Text style={styles.header}>{"Listing in Bid Show"}</Text>

<TouchableOpacity onPress={()=>{
    onClose();
}} style={{position:"absolute",right:0,top:0}}>
<MaterialCommunityIcons name="close" size={24} color="black" />
    </TouchableOpacity>
</View>



<TextInput style={styles.input} placeholder="Search Aa..." value={searchText} onChangeText={(text) => setSearchText(text)} />
{!loading && error && products.length==0 && <View><Text style={{fontSize:12,fontStyle:"italic"}}>{error}</Text></View>}
{loading && <View style={{flex:1,height:height/2,display:"flex",alignItems:"center",justifyContent:"center"}}>
  {loading && <ActivityIndicator size={20}/>}
</View>}
<FlatList

data={filtered}
renderItem={({item,index})=>{
  const loved=(bidShowProducts||[]).find(e=>e.productId.toString()==item.id.toString())?.love?.includes(user?.id?.toString()||"") ? true : false
return <ListingProductCard onLovePress={()=>handleLovePress(item)} loved={loved}  key={index.toString()} product={item}/>
    
}}
/>



<View style={{height:bottomHeight}}></View>
      </View>

    </Modal>
  );
};

export default BidShowListingModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  container: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    minHeight:height*0.6,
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
