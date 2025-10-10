import React,{useState,useRef,useEffect} from "react";
import {View,FlatList,StyleSheet,Platform,Dimensions} from "react-native"
import ProductCard from "../Products/ProductCard";
import {Loading} from "../../components/ActivityIndicator/Loading"
import ProductService from "../../services/products/productServices";
import { useSelector } from "react-redux";
const windowWidth = Dimensions.get('window').width;


const List = ({data}) =>{
  const flatlistRef = useRef();
  const [dataX, setDataX] = useState([...data]);

  const refreshHome = useSelector((data)=>data.appState.refreshHome)
  const FetchProducts = async () => {

      try {

      const products =  await ProductService.getRetailerProducts();
      setDataX(products.data); 

    } 
    catch(error) 
    {
      alert(error.message);
      console.error(error);
    }
     finally 
     {
         
    }
  }
     

  
  useEffect(() => 
    {
      FetchProducts();    
    
    },[refreshHome]);
  



  
  const onPressFunction = () => {
    flatlistRef.current.scrollToIndex({index: 0});
  };
   
  return(     
    <View style={style.container}>   

    <FlatList 
      data={dataX}
      renderItem = {({item}) =>(
        <ProductCard title={item.title}  price ={item.price} data = {item} />
      )}
      keyExtractor={(item,index) => index}
      numColumns={2}
      onEndReached={()=>FetchProducts()}
      ListFooterComponent= {Loading}
    />
  </View>
  )
}

export default List;

const style = StyleSheet.create({

  container:{
    flex: 1, 
    alignItems:"center",
    width: Platform.OS === 'ios'?windowWidth * 1.01:windowWidth * 1.01,  
    marginBottom:0,
    backgroundColor:"white",
    paddingTop:10,
    marginTop:-9
    
  },

})