
import Header from "../../../Account/Header"
import React,{useState,useEffect,useRef} from "react"
import {View,StyleSheet,} from "react-native";
import { useSelector } from "react-redux"
import LoginRedirect from "components/LoginRedirect";

import List from './List';
import ProductSkeleton from '../../../../Home/Products/Skeleton/Product.Skeleton'
import BrowsingHistoryService from "services/browsehistory/browseHistory";
import AddToCartModal from "Home/Products/addToCartModal";
import MoreLikeModal from "Home/Products/MoreLikeModal";

const BrowseHistory = () => {


  const userID = useSelector((data:any)=>data.appState.userID)
  const isLoggedIn = useSelector((data:any)=>data.appState.isLoggedIn)
  const [loading,setLoading] = useState(false);
  const [history,setHistory] = useState(false);


  const fetchHistory = async () => {
    if (isLoggedIn) {
      setLoading(true);
      try {
       const data =  await BrowsingHistoryService.getHistory({ userID: userID});
       setHistory(data)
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
              <Header  /> 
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
 
export default BrowseHistory;