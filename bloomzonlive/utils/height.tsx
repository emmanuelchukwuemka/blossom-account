import React from 'react';
import { View } from 'react-native';

interface props{
    height?:number
}
const  Height:React.FC<props>=({height})=> {
  return (
   <View style={{width:"100%",height}}>

   </View>
  )
}
export const BR=Height;
export default Height;