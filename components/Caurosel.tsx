import React, { useEffect, useState } from 'react';
import {View ,FlatList,StyleSheet,Platform} from "react-native"
import Card from "./CauroselCard";


interface CarouselItem {
  imgUrl: string;
  // add other properties if needed
}

interface CarouselProps {
  item: CarouselItem[];
}

const Carousel: React.FC<CarouselProps> = ({ item }) => 
{
  
  return(
    <View style={{ padding: 2,alignItems:"center",justifyContent:"center",width:'110%'}}>      
   <FlatList 
     data={item}
     horizontal={true}
     renderItem = {({item}) =>(
       <Card  image={item.imgUrl} />
     )}
     keyExtractor={(item, index) => index.toString()}   
   />
  </View>
)
}



export default Carousel;