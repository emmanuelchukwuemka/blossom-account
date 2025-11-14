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
import { blozomRegistryState, setEditableGiftFund, setMyShoppingList, setMyShoppingSelection } from '../../../redux/slices/giftRegistrySlice'
import AddReduceNumInProducts from '../../../utils/AddReduceNumInProducts'
import { AntDesign, Feather, FontAwesome } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { giftCardFundsProps } from '../registery.interface'
import { router } from 'expo-router'
interface props{
    giftcardfund:giftCardFundsProps
}
const GiftCardFundItems:React.FC<props> = ({giftcardfund}) => {
  const {shoppingUserType,myShoppingList}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
  const shopping=useMemo(()=>{
return myShoppingList.filter((e)=>e?.id===giftcardfund?.id.toString());

  },[myShoppingList]);

 
  const isAdded:boolean=shopping.length>0;
  const dispatch=useDispatch();
  return (
<View style={{width:"48%"}}>
<Pressable onPress={()=>{
    
    
}}>
<ImageBackground source={giftcardfund.image_url ? {uri:giftcardfund.image_url||""} :require("../../../assets/images/react-logo.png")} style={[styles.image]}>
{giftcardfund.most_wanted &&
<View style={[styles.icon,globStyle.shadowLight,{borderWidth:1,borderColor:Colors.lighterGray,backgroundColor:Colors.black,
  paddingHorizontal:5,
  paddingVertical:5,
  borderRadius:5
}]}>
            <Text style={{color:Colors.white,fontSize:10}}>Most wanted</Text>
</View>}

  </ImageBackground>

<Text style={{padding:5}}>
{giftcardfund.title}
</Text>
</Pressable>

<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween]}>
<Text style={{padding:5}}>{formatToDollars(Number(giftcardfund?.goal||0))}</Text>
        
</View>
{isAdded && <BR height={5}/>}
<TouchableHighlight underlayColor={Colors.lightGray} style={{backgroundColor:isAdded?Colors.gray:Colors.lighterGray,padding:10,borderRadius:10}} onPress={()=>{
    if(shoppingUserType!=="me"){
        AsyncStorage.setItem("contributeGiftCardFunds",JSON.stringify(giftcardfund))
        // navigation.navigate("ContributeToGiftCard" as never);
        router.push("/registry-screens/contribute-to-gift-card" as never);
        console.log("contribute")
        return 
    }
   if(!isAdded) dispatch(setMyShoppingList([...myShoppingList,{id:giftcardfund?.id.toString(),type:"product",quantity:1}]));
   else {
       dispatch(setEditableGiftFund(giftcardfund as giftCardFundsProps))
                  // navigation.navigate("CreateGiftFunds" as never)
                  router.push("/registry-screens/create-gift-funds" as never);

                  return 
    // dispatch(setMyShoppingList([...myShoppingList.filter((e)=>e?.id!=giftcardfund?.id.toString())]))
   }
}}>

{!isAdded ? <Text style={{color:Colors.color2,fontWeight:"800",textAlign:"center",width:"100%"}}>{shoppingUserType==="me" ? "Add to gift list":"Contribute"}</Text>:
<Text style={{color:Colors.color2,fontWeight:"800",textAlign:"center",width:"100%"}}>{shoppingUserType=="me" ? "Edit Item":"Contribute"}</Text>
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
    // right: 1,
    backgroundColor: "white",
    // width: 33,
    // height: 33,
    // borderRadius: 0,
    padding:0,
    alignItems: "center",
    justifyContent: "center",

  },
  image: {
    height: 180,
    borderRadius: 10,
    width:"100%"
  },
})
export default GiftCardFundItems