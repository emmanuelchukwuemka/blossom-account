// Screens/AllProducts.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "../components/CustomHeader";
import { PRIMARY_COLOR } from "../constant/colors";
import { TrueViewStream } from "../types/trueview.types";
import { Product, Store} from "../../types/product.interface";
import { bloomzonlive_api } from "../../../configs/api";
import { getErrorMessage, parse, timeFromNow } from "../../../logics/date";
import { getLikes } from "../../helpers/getLikes";
import useUser from "../../../hooks/useUser";
import { checkIfLiked } from "../../helpers/checkIfLiked";
import { width } from "../../../glob/style";
import { formatToDollars } from "../../../logics/format";
import { toggleLike } from "../../helpers/toggelLikes";
import { Colors } from "../../../constants/Colors";
import Skeleton from "../../../utils/skeleton";
import { useLocalSearchParams } from "expo-router";
import useNavHeight from "bloomzonlive/hooks/useNavHeight";
import { useCartActions } from "global-hooks/useCartsProductsActions";
import ProductService from "services/products/productServices";


const SelectedProducts = ({ navigation }: any) => {
  const params=useLocalSearchParams();
    const  item  = parse(params.item) as any as  TrueViewStream ;


const [likes,setLikes]=useState<any>([]);
const [liked,setLiked]=useState<boolean>(false);
    const [loading,setLoading]=useState<boolean>(false);
    const [products,setProducts]=useState<Product[]>([]);
    const [error,setError]=useState<string>("")
    const {user,token}=useUser();
    const {addProduct,productIdsInCart,cart}=useCartActions(Number(user?.id.toString()||"0"));

const [selectedProducts, setSelectedProducts] = useState<number[]>([]);

const toggleSelectProduct = (id: number) => {
  setSelectedProducts((prev) =>
    prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
  );
}
    const init=async (token:string)=>{
      try{
        console.log("initializing...")
        const likes=await getLikes(token,storeDetails?.id?.toString()||"");
        console.log('likes:',likes);
        setLikes([...likes]);
        const liked=await checkIfLiked(storeDetails?.id?.toString()||"",user?.id?.toString()||"",token);
        setLiked(liked)
      }
      catch(err:any){
        console.log("failed to fetch likes",err);
        setError(getErrorMessage(err));
      }
      finally{

      }
    }
    const fetchProducts=async ()=>{
      try{
        setLoading(true);
        const data=JSON.stringify(item.productIds||item?.moreOptions?.productIds||[87,88,89]);
        // console.log({data})
    if(data.length==0)return setLoading(false);
    const res=await bloomzonlive_api.get("/product-ids/"+data);
    if(res?.data?.data && res?.data?.data?.length>0)setProducts(res.data.data);
      }
      catch(err:any){
    console.error('fetch product error',{err});
      }
      finally{
        setLoading(false)
      }
    }
    const [storeDetails,setStoreDetails]=useState<Store|null>(null);
    const [loadingStoreDetails,setLoadingStoreDetails]=useState<boolean>(true);
    const [loadingStoreDetailsError,setLoadingStoreDetailsError]=useState<string>("");
    const getStoreOfProduct=async (product:Product)=>{//use the first product to know which store owns it
      try{
setLoadingStoreDetails(true);
        const res=await bloomzonlive_api.get("/product/seller/"+product.sellerId);
        if(res?.data?.data.metadata)res.data.data.metadata=parse(res.data.data.metadata)
      if(res?.data?.data)setStoreDetails(res.data.data);

      }
      catch(err:any){
        console.log(err)
        setLoadingStoreDetailsError(getErrorMessage(err));
      }
      finally{
        setLoadingStoreDetails(false)
      }
    }
useEffect(()=>{
fetchProducts();

},[]);
useEffect(()=>{
  if(products?.length>0)getStoreOfProduct(products[0]);
},[products]);

const startOrder=async ()=>{
  try{
if(selectedProducts.length<=0)return Alert.alert("Select product","Please select at least one product to order");
if(!user){
  Alert.alert("Login","Please login to complete this action");
  return
}
const all=await Promise.all(selectedProducts.map(async (pid)=>{
const product=await ProductService.getRetailerProductById(pid);
await addProduct(product as any)
}))

    Alert.alert("Ordering","passing "+selectedProducts.length+" products to order screen");

  }
  catch(err:any){
    Alert.alert("Add to cart Failed",getErrorMessage(err))
  }
  finally{

  }
}
const chatNow=async ()=>{
try{
console.log("chat now fired")
}
catch(err:any){

}
finally{

}
}

useEffect(()=>{
if(storeDetails && token){
  init(token);
}
// else{
// console.log(storeDetails?.address,token);
// }
},[storeDetails,token]);


const [liking,setLiking]=useState<boolean>(false);
 const toggleMyLike=async ()=>{
  try{
    setLiking(true)
const success=await toggleLike(storeDetails?.id.toString()||"",user?.id?.toString()||"",liked||false,token)
if(success){
  setLiked(!liked)
}
  }
  finally{
   setLiking(false); 
  }
}
const nav=useNavHeight();
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <CustomHeader title="Store Products" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Store Info */}
        <View style={styles.storeInfo}>
          <View>
            
            {loadingStoreDetails? <View style={{padding:10}}><Skeleton width={100} height={90}/></View>:<>
            <Text style={styles.customerTrust}>
             {storeDetails?.is_verified ? "Verified":"Unverified"} Custom Manufacturer 
            </Text>
            <Text style={styles.storeName}> 
         {storeDetails?.name}
            </Text>
            <Text style={styles.storeMeta}>{storeDetails?.created_at ? timeFromNow(storeDetails?.created_at||""):"5 min ago"} • {storeDetails?.address}</Text>
            </>}

          </View>
          <TouchableOpacity onPress={()=>{
            toggleMyLike()
          }} style={{padding:10,display:"flex",flexDirection:"row",alignItems:"center"}}>
            {liking || loadingStoreDetails ? <ActivityIndicator size={20} color={Colors.color}/>:<Ionicons name={liked ? "heart" : "heart-outline"} size={30} color={liked ? "red" : "black"} />}


            <Text>{likes.length+(liked ? 1:0)}</Text>
          </TouchableOpacity>
        </View>

       
        <View style={styles.tabs}>
          <Text style={styles.tabActive}>Recommended</Text>
          <Text style={styles.tab}>New</Text>
          <Text style={styles.tab}>Orders</Text>
          <Text style={styles.tab}>Supplier Selected</Text>
        </View>

        {/* Products Grid */}
        {loading && <View style={{padding:20}}><ActivityIndicator size={20} color={Colors.color}/></View>}
       <FlatList
  data={products}
  keyExtractor={(item) => item.id.toString()}
  numColumns={2}
  scrollEnabled={false}
  renderItem={({ item }) => {
    const isSelected = selectedProducts.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.productCard}
        onPress={() => toggleSelectProduct(item.id)}
        activeOpacity={0.8}
      >
        <View>
          <Image
            source={{
              uri:
                typeof item.images === "object"
                  ? item.images[0]
                  : (item.images as any)?.split(",")[0],
            }}
            style={styles.productImage}
            resizeMode="contain"
          />

          {/* Overlay check icon if selected */}
          {isSelected && (
            <View style={styles.checkOverlay}>
              <Ionicons name="checkmark-circle" size={28} color="green" />
            </View>
          )}
        </View>
<View style={{height:10}}/>
        <Text style={styles.productTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.productTitle} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.productPrice}>
          {formatToDollars(item.price || 0)}
        </Text>
        <Text style={styles.productMOQ}>{item.moq}</Text>
      </TouchableOpacity>
    );
  }}
/>

      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.bottomBtn}>
          <Ionicons name="apps-outline" size={22} color="black" />
          <Text>Categories</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={chatNow} style={styles.chatBtn}>
          <Text style={styles.chatText}>Chat now</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={startOrder} style={styles.orderBtn}>
          <Text style={styles.orderText}>Start order</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 25,
  },
  headerTitle: { fontSize: 18, fontWeight: "600" },

  storeInfo: {
    backgroundColor: "#d6f2ef",
    paddingTop: 80,
    borderRadius: 6,
    marginBottom: 10,
    justifyContent:"space-between",
    flexDirection: "row",
  },
  storeName: { fontSize: 15, fontWeight: "600", padding: 10, width: "50%" },
  customerTrust: { fontSize: 15, fontWeight: "600", paddingLeft: 10, color: PRIMARY_COLOR },
  storeMeta: {
    fontSize: 13,
    color: "gray",
    padding: 10,
    width: "50%",
  },

  categories: { paddingHorizontal: 10, marginBottom: 10 },
  categoryBtn: {
    borderWidth: 1,
    borderColor: "#f97316",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 10,
  },
  categoryText: { color: "#f97316", fontSize: 13 },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingVertical: 10,
  },
  productImage:{
width:"100%",
height:((width/2) - 50),
borderRadius:10,
backgroundColor:"#eee",
  },
  tabActive: { color: "#f97316", fontWeight: "600" },
  tab: { color: "gray" },

  productCard: {
    flex: 1,
    maxWidth:"48%",
    padding: 10,
  },
  productTitle: { fontSize: 13, marginTop: 5, width: "100%" },
  productPrice: { fontWeight: "600", marginTop: 2 },
  productMOQ: { fontSize: 12, color: "gray" },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  bottomBtn: { alignItems: "center", flex: 1 },
  chatBtn: {
    borderColor: PRIMARY_COLOR,
    borderWidth: 1.5,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 6,
    marginHorizontal: 6,
  },
  chatText: { fontWeight: "600", color: PRIMARY_COLOR },
  orderBtn: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 6,
  },
  orderText: { fontWeight: "600", color: "#fff" }, 
   checkOverlay: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "rgba(255,255,255,0.8)",
    borderRadius: 20,
  },
});

export default SelectedProducts;