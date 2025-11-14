import React from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { useDispatch } from 'react-redux'
import { setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice';
import { Feather } from '@expo/vector-icons';
import globStyle from '../../../../glob/style';
interface props{
    productId?:string,
    text?:string
}
export const SponsoredText:React.FC<props> = ({productId,text}) => {
    const dispatch=useDispatch();
  return (
   <TouchableOpacity style={[globStyle.flexItem,globStyle.flexGap5]} onPress={()=>{
       console.log("clicked sponsored");
       dispatch(setBottomSheet(true));
       dispatch(setBottomSheetComponent('store-feed-back'));
     }}><Text style={{fontSize:12}}>{text?text:"Sponsored"}</Text><Feather size={18} name="info"/></TouchableOpacity>
     
  )
}
