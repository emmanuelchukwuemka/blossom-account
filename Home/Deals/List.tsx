import React,{useState,useEffect} from "react";
import {View,FlatList,StyleSheet,Platform,Dimensions} from "react-native"
import ProductCard from "../Products/ProductCard";
import { getOneImage } from "../../components/ImageProcessor";


const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const fontScale = Dimensions.get('window').fontScale;

interface Product {
  title: string;
  images: any;
  price: number;
  [key: string]: any;
}

interface ListProps {
  data: Product[];
}


const List: React.FC<ListProps> = ({data}) =>
{
   const dataNew  =  data.slice(0,4)
 
  return(     
    <View style={style.container}>   

    <FlatList 
      data={dataNew}
      renderItem = {({item}) =>(
        <ProductCard title={item.title} image={getOneImage(item.images)} price ={item.price} data = {item} />
      )}
      keyExtractor={(item, index) => index.toString()}
      numColumns={2}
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
    
  }
})