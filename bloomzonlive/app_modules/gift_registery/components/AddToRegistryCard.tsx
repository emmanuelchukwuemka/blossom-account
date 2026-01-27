import React, { memo, useMemo } from 'react'
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../constants/Colors'
import globStyle from '../../../glob/style'
import { registry } from '../registery.interface';

import { useState, useEffect } from "react";
import Animated, { Easing, useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setCurrentManageRegistryScreenIndex, setCurrentRegistryData } from '../../../redux/slices/giftRegistrySlice';
import { useDispatch } from 'react-redux';
import { api } from '../../../configs/api';
import { getErrorMessage, parse } from '../../../logics/date';
import { Feather } from '@expo/vector-icons';
import useUser from '../../blozomSearch/Hooks/useUser';
import useEndpointData from '../../blozomSearch/Hooks/useEndpointData';
import { setBottomSheet } from '../../../redux/slices/blozomSearchSlice';
import { router } from 'expo-router';
import Spinner from 'util/custom/Spinner';

interface props{
data:registry
}
const AddToRegisteryListCard:React.FC<props> = ({data}) => {
  const {user}=useUser();
  const dispatch=useDispatch();
  const [isupdating,setIsupdating]=useState<boolean>(false);
  const addedProductsId=useEndpointData(`/registry/buyforme/${data?.id}`)
const [haveUpdated,setHaveUpdated]=useState<boolean>(false);


const [addedProducts,setAddedProducts]=useState<{id:number,type:"product"|"giftCard"|string}[]>([])
useEffect(()=>{
 if(!haveUpdated) {setAddedProducts(()=>{

    if(addedProductsId.loading)return []
return parse((addedProductsId?.data as any)?.entry?.list);
})}

},[addedProductsId])

const [added,setAdded]=useState<boolean>();
const [productId,setProductId]=useState<string>()
useEffect(() => {
  (async ()=>{
 const productId=await AsyncStorage.getItem("addThisProductIdToRegistry")
 
console.log({productId});
setProductId(productId||"");
setAdded((addedProducts?.filter((e:any)=>Number((e?.id).toString() == Number(productId).toString())).length > 0));
  })()
  console.log("re-rendering add product");
}, [addedProducts]);
const AddOrRemove=async ()=>{
    try{
      setIsupdating(true)
      let myUpdatedShoppingList=[];
      if(added){//remove it from list
        myUpdatedShoppingList=addedProducts.filter((e)=>Number(e?.id)!=Number(productId));
      }
      else{//add it to the list if it does not exist
      if(addedProducts.filter((e)=>Number(e?.id)==Number(productId)).length ==0)myUpdatedShoppingList=[...addedProducts,{type:"product",id:productId}]
      else myUpdatedShoppingList=addedProducts///bcs it already exist but somehow added did not retun true 
      }
      // console.log(myUpdatedShoppingList);
const res=await api.post("/registry/buyforme/",{
    registryId:data?.id, ownerId:user?.id, list:myUpdatedShoppingList}
)

if(res.status<=220){
setAddedProducts([...myUpdatedShoppingList as {id:number,type:string}[]]);
setHaveUpdated(true)
setAdded(!added)
Alert.alert("Success","Product  successfully added to "+data.name);
}
    }
    catch(err:any){
      console.log(err);
      Alert.alert("Error",getErrorMessage(err))
    }
    finally{
      setIsupdating(false)
    }
  }
//   console.log('userid is :',user?.id)
  return (
    <TouchableOpacity onPress={async ()=>{
      dispatch(setBottomSheet(false));
      dispatch(setCurrentRegistryData(data));

                dispatch(setCurrentManageRegistryScreenIndex(0))
      await AsyncStorage.setItem("currentRegistryId",(data.id||"").toString())
  //  navigation.navigate("Registry",{screen:"ManageMyRegistry"});
   router.push('/registry-screens/manage-my-registry' as never)
console.log("go to manage my registry")

   }} style={[globStyle.flexItem,globStyle.flexGap10,styles.container]}>
<Image style={styles.image} source={{uri:data.backgroundImageUrl||""}} />
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{width:"80%"}]}>
<View >
  <Text style={{fontWeight:"700"}}>{data.name}</Text>
  <Text>{data.listVisibility}</Text>
</View>

{data?.ownerId?.toString() && data?.ownerId?.toString()==user?.id?.toString() && <TouchableOpacity onPress={AddOrRemove} style={{backgroundColor:added ? Colors.lightGray:Colors.color2,paddingHorizontal:10,paddingVertical:5,borderRadius:10}}>{isupdating?<Spinner size={18}/>: <Text>{added ? "added":"Add"}</Text>}</TouchableOpacity>}

</View>
    </TouchableOpacity>
  )
}


const styles=StyleSheet.create({
  container:{
    width:"100%",
    padding:10,
    borderRadius:2,
  },
  image:{
    width:50,
    height:40,
    borderRadius:5,
    backgroundColor:Colors.lightGray
  }
})
export default memo(AddToRegisteryListCard)





