

import React,{useState,useEffect,useRef} from "react"
import {Text,View,StyleSheet, TouchableOpacity,} from "react-native";
import { useSelector } from "react-redux"
import LoginRedirect from "components/LoginRedirect";

import List from './List';
import ProductSkeleton from '../../../Home/Products/Skeleton/Product.Skeleton'
import Favorites from "services/retail_favorites/retail_favorites";
import AddToCartModal from "Home/Products/addToCartModal";
import MoreLikeModal from "Home/Products/MoreLikeModal";
import Header from "../Header";
const Favorite = () => {


  const userID = useSelector((data:any)=>data.appState.userID)
  const isLoggedIn = useSelector((data:any)=>data.appState.isLoggedIn)
  const [loading,setLoading] = useState(false);
  const [history,setHistory] = useState([]);




  const fetchHistory = async () => {
    if (isLoggedIn) {
      setLoading(true);
      try {
       const data =  await Favorites.getFavorites({ userID: userID});
       setHistory(data)
       console.log("favorites data==>",data);
      } catch (error) {
        console.error("Error adding to browsing history:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

    return(
         <View style={{alignItems:'center',flex:1}}>  
              <Header title="Favorite" />
              <AddToCartModal />  
              <MoreLikeModal />    
              
              {
               isLoggedIn?<>{loading?<ProductSkeleton isLoading={loading} />:<List  data = {history} />}</>:<LoginRedirect />
              }
          </View>
      )
   
   }

const styles = StyleSheet.create({
 
  });
 
export default Favorite;