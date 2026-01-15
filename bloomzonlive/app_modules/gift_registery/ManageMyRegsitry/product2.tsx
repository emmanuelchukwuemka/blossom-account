import React, { useMemo, useState } from 'react'
import { Image, ImageBackground, Pressable, StyleSheet, Text, TouchableHighlight, View } from 'react-native'
import { formatToDollars } from '../../../logics/format'
import MyButton from '../../../utils/button'
import { Colors } from '../../../constants/Colors'
import { BR } from '../../../utils/height'
import globStyle from '../../../glob/style'
import { WinnersProduct } from '../../bloomzontalent/productDetails/interface'
import { Product as ProductProps} from '../../app.interface'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setMyShoppingList, setMyShoppingSelection } from '../../../redux/slices/giftRegistrySlice'
import AddReduceNumInProducts from '../../../utils/AddReduceNumInProducts'
import { AntDesign, Feather, FontAwesome } from '@expo/vector-icons'
import Spinner from 'util/custom/Spinner';
interface props{
    product:WinnersProduct | ProductProps
}
const Product2:React.FC<props> = ({product}) => {
  const {shoppingUserType,myShoppingList,myShoppingSelection}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);

  const dispatch=useDispatch();

  const [buttonStatus,setButtonStatus]=useState<"processing" | "added">()
    const submit=()=>{
      setButtonStatus("processing");
      setTimeout(() => {
        setButtonStatus("added")
      }, 3000);
  
    }
  
  return (
<View style={{width:"48%"}}>
<Pressable onPress={()=>{

    
}}>
<ImageBackground source={{uri:(product.images||"").split(",")[0]}} style={[styles.image]}>

  </ImageBackground>

<Text style={{padding:5}}>
{product.title}
</Text>
</Pressable>

<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween]}>
<Text style={{padding:5}}>{formatToDollars(Number(product?.price||0))}</Text>
        
</View>
<MyButton onPress={submit} style={{padding:10,borderRadius:10,backgroundColor:buttonStatus=='added'?Colors.gray:Colors.yellow}}>
    <Text style={{color:Colors?.white}}>
{!buttonStatus?"Add to cart":buttonStatus=="processing"?<Spinner color='white' size={15}/>:"Added to Cart"}
</Text>
</MyButton>
{/* <MyButton style={{backgroundColor:Colors.white,padding:0,justifyContent:"start"}}>
    
</MyButton> */}
<BR height={10}/>
</View>
  )
}


const styles=StyleSheet.create({
  icon: {
    position: "absolute",
    top: 5,
    right: 1,
    backgroundColor: "white",
    width: 33,
    height: 33,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",

  },
  image: {
    height: 180,
    borderRadius: 10,
    width:"100%"
  },
})
export default Product2