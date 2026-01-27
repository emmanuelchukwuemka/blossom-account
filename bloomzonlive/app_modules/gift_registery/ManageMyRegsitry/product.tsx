import React, { useMemo } from 'react'
import { Image, ImageBackground, Pressable, StyleSheet, Text, TouchableHighlight, View } from 'react-native'
import { formatToDollars } from '../../../logics/format'
import MyButton from '../../../utils/button'
import { Colors } from '../../../constants/Colors'
import { BR } from '../../../utils/height'
import globStyle from '../../../glob/style'
import { WinnersProduct } from '../../bloomzontalent/productDetails/interface'
import { Product as ProductProps} from '../../app.interface'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setGuestShoppingList, setGuestShoppingSelection, setMyShoppingList, setMyShoppingSelection } from '../../../redux/slices/giftRegistrySlice'
import AddReduceNumInProducts from '../../../utils/AddReduceNumInProducts'
import { FontAwesome } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router'
import { truncateString } from 'bloomzonlive/logics/date'
interface props{
    product:WinnersProduct | ProductProps
}
const Product:React.FC<props> = ({product}) => {
  const {shoppingUserType,myShoppingList,myShoppingSelection,guestShoppingList,guestShoppingSelection}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
  const shopping=useMemo(()=>{
    if(shoppingUserType==="me"){
return (myShoppingList||[]).filter((e)=>e?.id==product?.id?.toString());
    }
    else{
return guestShoppingList.filter((e)=>e?.id==product?.id?.toString());
    }
  },[myShoppingList,guestShoppingList]);
  const selection=useMemo(()=>{
    if(shoppingUserType!=="me"){
      return guestShoppingSelection.filter((e)=>e?.id==product?.id?.toString());
    }
    return myShoppingSelection.filter((e)=>e?.id==product?.id?.toString());
  },[myShoppingSelection,guestShoppingSelection]);
  const selected=selection.length>0
  const isAdded:boolean=shopping.length>0;
  const dispatch=useDispatch();
  // console.log(myShoppingList);

  const isMostWanted=useMemo(()=>{
return (myShoppingList||[]).filter((e)=>e.id==product.id)?.[0]?.productOptions?.wanted
  },[myShoppingList]);


  // console.log(guestShoppingList.length)
  return (
<View style={{width:"48%"}}>
<Pressable onPress={()=>{
     if(shoppingUserType=="me"){
       if(!selected && product?.id && !isAdded){
    dispatch(setMyShoppingSelection([...myShoppingSelection,{id:product?.id?.toString(),type:"product",quantity:1}]));

     }
     else if(selected){
      const newSelection=[...myShoppingSelection.filter((e)=>e?.id!=product?.id?.toString())];
      dispatch(setMyShoppingSelection(newSelection));
     }
     }
     else{
      // handle guest user
      if(!selected && product?.id && !isAdded){
        dispatch(setGuestShoppingSelection([...guestShoppingSelection,{id:product?.id?.toString(),type:"product",quantity:1}]));
         }
         else if(selected){
          const newSelection=[...guestShoppingSelection.filter((e)=>e?.id!=product?.id?.toString())];
          dispatch(setGuestShoppingSelection(newSelection));
         }
     }
}}>
<ImageBackground source={{uri:(product.images||"").split(",")[0]}} style={[styles.image]}>
  {isMostWanted && <View style={{
    backgroundColor:Colors.yellow,
    padding:4,
    alignSelf:"flex-start",
    borderBottomRightRadius:10
  }}>
    <Text style={{color:Colors.white,fontWeight:"bold"}}>Most wanted</Text>
    </View>}
{selected &&
<View style={[styles.icon,globStyle.shadowLight,{borderWidth:1,borderColor:Colors.lighterGray}]}>
            <FontAwesome size={28} name="check-circle"  color={Colors?.color2}/>
</View>}
  </ImageBackground>

<Text style={{padding:5}}>
{truncateString(product.title,50)}
</Text>
</Pressable>

<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween]}>
<Text style={{padding:5}}>{formatToDollars(Number(product?.price||0))}</Text>
        {(isAdded || selected) && <AddReduceNumInProducts defaultNum={Number(shopping?.[0]?.quantity||1)} max={1000} min={0}  onNumChange={(n:number)=>{
          if(shoppingUserType==="me"){
          if(n===0){
            if(isAdded)dispatch(setMyShoppingList([...(myShoppingList||[]).filter((e)=>e?.id!=product?.id?.toString())]))
const newSelection=[...myShoppingSelection.filter((e)=>e?.id!=product?.id?.toString())];
          if(selected)dispatch(setMyShoppingSelection(newSelection));
          return
          }
        const shoppings=(isAdded ? myShoppingList:myShoppingSelection).map((e)=>{
if(e?.id===shopping[0]?.id){
 return {...e,quantity:n}
}
return e;
        });
         if(isAdded) dispatch(setMyShoppingList([...shoppings]));
         if(selected) dispatch(setMyShoppingSelection([...shoppings]));
      }
      else{
// handle guest user
if(n===0){
  if(isAdded)dispatch(setGuestShoppingList([...guestShoppingList.filter((e)=>e?.id!=product?.id?.toString())]))
const newSelection=[...guestShoppingSelection.filter((e)=>e?.id!=product?.id?.toString())];
if(selected)dispatch(setGuestShoppingSelection(newSelection));
return
}
const shoppings=(isAdded ? guestShoppingList:guestShoppingSelection).map((e)=>{
if(e?.id===shopping[0]?.id){
return {...e,quantity:n}
}
return e;
});
if(isAdded) dispatch(setGuestShoppingList([...shoppings]));
if(selected) dispatch(setGuestShoppingSelection([...shoppings]));






      }
        }} />}
</View>
{isAdded && <BR height={5}/>}
<TouchableHighlight underlayColor={Colors.lightGray} style={{backgroundColor:isAdded?Colors.gray:Colors.lighterGray,padding:10,borderRadius:10}} onPress={async ()=>{
  if(shoppingUserType==="me"){

   if(!isAdded) dispatch(setMyShoppingList([...(myShoppingList||[]),{id:product?.id?.toString(),type:"product",quantity:1}]));
   else {
    if(shopping[0]||selection[0]){
    await AsyncStorage.setItem("EditRegistryItemId",JSON.stringify(shopping[0]||selection[0]))
                      // navigation.navigate("EditRegistryItem" as never);
                      router.push('/registry-screens/edit-registry-item' as never)
    }
    else{
console.log("can't fine the shopping item you are clicking");
    }
   }
  }
  else{
    //guest operation
    // console.log("handle guest user handled")
       if(!isAdded) {
        const newGuestList=[...guestShoppingList,{id:product?.id?.toString(),type:"product",quantity:1}]
        // console.log({newGuestList});
        dispatch(setGuestShoppingList(newGuestList));
        // console.log("fired dispatch for guest shopping list")
       }
   else {
    if(shopping[0]||selection[0]){
    await AsyncStorage.setItem("EditRegistryItemId",JSON.stringify(shopping[0]||selection[0]))
                      // navigation.navigate("EditRegistryItem" as never);
                      router.push('/registry-screens/edit-registry-item' as never)

    }
    else{
console.log("can't fine the shopping item you are clicking");
    }
   }
   }
}}>

{!isAdded ? <Text style={{color:Colors.color2,fontWeight:"800",textAlign:"center",width:"100%"}}>{shoppingUserType=="me" ? "Add to gift list":"Buy for me"}</Text>:
<Text style={{color:Colors.color2,fontWeight:"800",textAlign:"center",width:"100%"}}>{shoppingUserType=="me" ? "Edit product":"Product Details"}</Text>
}
</TouchableHighlight>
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
export default Product