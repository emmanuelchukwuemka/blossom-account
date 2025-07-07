import React,{useState,useRef,useEffect} from "react";
import {View,FlatList,StyleSheet,Platform,Dimensions} from "react-native"
import ProductCard from "../Products/ProductCard";
import { getOneImage } from "../../components/ImageProcessor";
import { Loading } from "../../components/ActivityIndicator/Loading";
import API from "../../constants/BackendAPI";
import { useSelector } from "react-redux";
const windowWidth = Dimensions.get('window').width;


interface ListProps {
  data: any[]; // Replace 'any' with a more specific type if possible
}

const List: React.FC<ListProps> = ({ data }) => {
  const flatlistRef = useRef<FlatList<any>>(null);
  const [dataX, setDataX] = useState([...data]);

  const refreshHome = useSelector((data:any)=>data.appState.refreshHome)
  const FetchProducts = async () => {
    
    const requestOptions = {
      method: 'GET',
      Accept:'application/json',
      headers: { 'Content-Type': 'application/json' },

       };

     try {
    
      const response = await fetch(`${API.BASE_URL}/exploreProducts`,requestOptions)
      const products = await response.json();
      setDataX([...dataX, ...products.data]);

    }
    catch (error)
    {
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
    if (flatlistRef.current) {
      flatlistRef.current.scrollToIndex({ index: 0 });
    }
  };
   
  return(     
    <View style={style.container}>   

    <FlatList 
      data={dataX}
      renderItem = {({item}) =>(
        <ProductCard title={item.title} image={getOneImage(item.images)} price ={item.price} data = {item} />
      )}
      keyExtractor={(item,index) => index.toString()}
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