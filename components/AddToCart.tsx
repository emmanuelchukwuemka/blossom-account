import React,{useState,useEffect} from "react"
import {Text,TouchableOpacity} from "react-native";
import { useDispatch } from "react-redux"

import { setAddToCartSuccessfullyModalVisible} from "../Redux/Stores/appSettings";
import API from "../constants/BackendAPI";

import { Loading } from "../components/ActivityIndicator/Loading"


  type AddToCartProps = {
    id: string | number;
    userID: string | number;
    title: string;
    price: string | number;
    images: string;
    sellerId: string | number;
    width?: number;
    bg?: string;
    ml?: number;
    padding?: number;
    color?: string;
    bR?: number;
  };
  
  const AddToCart = ({
    id,
    userID,
    title,
    price,
    images,
    sellerId,
    width = 93,
    bg = '#FDBE4A',
    ml = 15,
    padding = 15,
    color = "black",
    bR = 10
  }: AddToCartProps) => {
    
const [loading,setLoading] = useState(false)
const [status,setStatus] = useState(102)
const dispatch = useDispatch();
const AddToCartClick = async ()=>{
  

    try{
       const requestOptions = {
       method: 'POST',
       Accept:'application/json',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({"productID":`${id}`,"userID":`${userID}`,"title":`${title}`,"images":`${images}`,"price":`${price}`,"sellerId":`${sellerId}`,"quantity":`${1}`,"Total":`${Number(price) * Number(1)}`,"status":1})
   };
   setLoading(true)
     const response = await fetch(`${API.BASE_URL}/addToCart`,requestOptions)
     const res = await response.json();
     setStatus(res.status)
     console.log(res)
   
   }catch (error){
     alert(error)
   }finally{
     
   }
   
   }

   useEffect(()=>{

    if(status===201){
         setLoading(false);
         dispatch(setAddToCartSuccessfullyModalVisible(true));
    }

   },[status])



    return(
     
      <TouchableOpacity
       style = {  
        {
        alignItems:'center',
        justifyContent:'center',
        borderRadius:bR,
        borderColor:'white',
        borderWidth:1,
        borderTopWidth:0,
        backgroundColor:bg,
        margin:4,
        marginLeft:ml,
        width:width,
        padding:padding
      } }
       onPress={()=>AddToCartClick()}
      >
       {loading?<Loading marginBottom={0} color="white" />:<Text style={{color:color,margin:4,fontWeight:'500'}}>Add to Cart</Text>} 
       </TouchableOpacity>
 
    )
  }


  

export default AddToCart;

