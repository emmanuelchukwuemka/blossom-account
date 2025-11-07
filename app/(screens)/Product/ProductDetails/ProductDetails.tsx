
import Header from "./Header"
import React,{useState,useEffect,useRef} from "react"
import {View ,Text,StyleSheet,TouchableOpacity,Dimensions,Platform,Image,PixelRatio, Modal,Pressable,} from "react-native";
import { useDispatch,useSelector } from "react-redux"
import { ScrollView } from "react-native-virtualized-view";
import { convertFromUSD } from "../../../../components/CurrencyConverter"
import { NumberFormatter } from "../../../../components/NumberFormerter";
import ProductService from "services/products/productServices";
import { useRouter, useNavigation, useLocalSearchParams } from "expo-router";
import ProductMedia from "Home/Products/ProductMedia/ProductMedia";
import ProductSpecification from "Home/Products/ProductSpecifications/ProductSpecification";
import ProductInfo from "Home/Products/ProductInfo/ProductInfo";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const ProductDetails = () => {


  const userCurrency = useSelector((data:any)=>data.appState.userCurrency)
  const userCurrencySymbol = useSelector((data:any)=>data.appState.userCurrencySymbol)
  const userID = useSelector((data:any)=>data.appState.userID)
  const isLoggedIn = useSelector((data:any)=>data.appState.isLoggedIn)
  const [loading,setLoading] = useState(false);


  const { data } = useLocalSearchParams();
  const product = data ? JSON.parse(decodeURIComponent(data as string)) : null;





    return(
        <View >
         <Header />
         <ScrollView>
          <ProductMedia Product={product} />
         <ProductInfo  product={product}/>
          <ProductSpecification product={product} />
     
          <View style={{ height: 200 }}></View>
         </ScrollView>
       </View>
      )
   
   }

const styles = StyleSheet.create({
 
  });
 
export default ProductDetails;