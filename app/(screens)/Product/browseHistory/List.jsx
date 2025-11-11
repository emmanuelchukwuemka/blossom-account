import React,{useState,useRef,useEffect} from "react";
import {View,FlatList,StyleSheet,Platform,Dimensions} from "react-native"
import ProductCard from "../../../../Home/Products/ProductCard";
import {Loading} from "../../../../components/ActivityIndicator/Loading"

const windowWidth = Dimensions.get('window').width;


const List = ({data}) =>{
 
  return(     
    <View style={style.container}>   

    <FlatList 
      data={data}
      renderItem = {({item}) =>(
        <ProductCard title={item.title}  price ={item.price} data = {item} />
      )}
      keyExtractor={(item,index) => index.toString()}
      numColumns={2}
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