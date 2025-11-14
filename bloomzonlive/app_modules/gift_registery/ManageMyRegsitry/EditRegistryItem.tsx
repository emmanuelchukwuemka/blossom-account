import React, { useCallback, useEffect, useState } from 'react'
import { Alert, Image, Text, View } from 'react-native'
import globStyle, { screenPadding, width } from '../../../glob/style'
import { Colors } from '../../../constants/Colors'
import { WinnersProduct } from '../../bloomzontalent/productDetails/interface'
import { Product } from '../../app.interface'
import { getErrorMessage, parse } from '../../../logics/date'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { api } from '../../../configs/api'
import { formatToDollars } from '../../../logics/format'
import AddReduceNumInProducts from '../../../utils/AddReduceNumInProducts'
import { BR } from '../../../utils/height'
import CheckBox from '../../../utils/CheckBox'
import { productOptions } from './swipableScreens/addedGifts'
import InputWithTitle from '../Create-Registry/steps/inputWithTitle'
import MyButton from '../../../utils/button'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setMyShoppingList } from '../../../redux/slices/giftRegistrySlice'
import { Spinner, useToast } from 'native-base'
import useUser from '../../blozomSearch/Hooks/useUser'
import { Feather } from '@expo/vector-icons'
import { router, useFocusEffect } from 'expo-router'
export interface myShoppingList{
    id:number | string,
    type:string |"giftCard" | "product",
    quantity:number | string,
    productOptions?:productOptions
}
const EditRegistryItem = () => {
    const {myShoppingList,currentRegistryData,shoppingUserType,guestShoppingList}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
    const [product,setProduct]=useState<WinnersProduct | Product | null>();
    const [quantity,setQuantity]=useState<number>(1);
    const [shoppingItem,setShoppingitem]=useState<myShoppingList>();
const [loading,setLoading]=useState<boolean>(false);


const [productOptions,setProductOptions]=useState<productOptions>({
    comment:"",
    wanted:false
})

useEffect(()=>{
setSaved(false)
},[productOptions])

useEffect(()=>{
if(shoppingItem?.productOptions){
    setProductOptions(shoppingItem.productOptions);
}
if(shoppingItem?.quantity){
    setQuantity(quantity);
}
},[shoppingItem])
    const getProductData=async ()=>{
try{
    setLoading(true)
       const data= await AsyncStorage.getItem("EditRegistryItemId");
       if(!data){
        Alert.alert("Error","Something went wrong")
        return router.back()
       }
       const shoppingData=parse(data);
      setShoppingitem(shoppingData);
       const res=await api.post("/source-by-region/SearchProduct",{productId:shoppingData?.id});
       const _=res.data.data[0]
       if(_)setProduct(_);
}
catch(err:any){
    Alert.alert("Error",getErrorMessage(err))
}
finally{
    setLoading(false);
}
    }

    useFocusEffect(useCallback(()=>{
        getProductData()
return ()=>{
    setProduct(null)
}
    },[]));



const dispatch=useDispatch();
    
      const [updating,setUpdating]=useState<boolean>(false);
      
      const toast=useToast();
      const {user}=useUser();
      const deleteProductRegistry=async ()=>{
        if(shoppingUserType!="me"){
          const data_=guestShoppingList.filter((e)=>Number(e?.id)!=Number(product?.id));
          dispatch(setMyShoppingList(data_));
          Alert.alert("Success","Item removed successfully")
        return  router.back();
        }
        try {
    setUpdating(true);
          // const res=await api.post()
          const data_=myShoppingList.filter((e)=>Number(e?.id)!=Number(product?.id));
          dispatch(setMyShoppingList(data_));
          const res=await api.post("/registry/buyforme/",{
              registryId:currentRegistryData?.id, ownerId:user?.id, list:JSON.stringify(data_)
          });
          toast.show({title:"Operation successfully"})
          Alert.alert("Success","Product deleted successfully")
     router.back()
        } catch (error:any) {
          Alert.alert("Error",getErrorMessage(error));
        }
        finally{
    setUpdating(false)
        }
      }
    

      const [saving,setSaving]=useState<boolean>(false);
const [saved,setSaved]=useState<boolean>(false);
    const SaveChanges=async ()=>{
        if(saved)return toast.show({title:"No Changes to save!"})
try{
    setSaving(true);
    if(shoppingUserType=="me"){
         // update item in list and save
         const data_=myShoppingList.map((e)=>{
            if(Number(e.id)==Number(shoppingItem?.id)){
                return {
                    ...e,
                    quantity,
                    productOptions,
                }
            }
            return e;
          });
const res=await api.post("/registry-app/registry/buyforme/",{
    registryId:currentRegistryData?.id, ownerId:user?.id, list:JSON.stringify(data_)
})

Alert.alert("Success",res.data?.message||"Operation successful");
setSaved(true)
    }
    else{
    await new Promise((e,j)=>{
        setTimeout(() => {
            toast.show({title:"Gift sent successfully"})
        }, 3000);
    })
    }
}
catch(err:any){
Alert.alert("Error",getErrorMessage(err))
}
finally{
    setSaving(false)
}
    }





  return (
    <View style={{padding:screenPadding,backgroundColor:"#fff",flex:1}}>
{loading ? (
  <View style={[globStyle.flexItem, globStyle.flexBetween]}>
    <View
      style={{
        width: width / 3,
        height: width / 3,
        borderRadius: 5,
        backgroundColor: Colors.lightGray,
      }}
    />
    <View style={{ padding: 10, width: "100%", position: "relative" }}>
      <View style={{ width: "90%", height: 14, backgroundColor: Colors.lightGray, borderRadius: 3, marginBottom: 5 }} />
      <View style={{ width: "70%", height: 18, backgroundColor: Colors.lightGray, borderRadius: 3, marginBottom: 5 }} />
      <View style={{ width: "50%", height: 14, backgroundColor: Colors.lightGray, borderRadius: 3, marginBottom: 10 }} />
      <View style={{ width: "100%", height: 40, backgroundColor: Colors.lightGray, borderRadius: 5 }} />
    </View>
  </View>
) : (
  <View style={[globStyle.flexItem, globStyle.flexBetween]}>
    <Image
      style={{
        width: width / 3,
        height: width / 3,
        borderRadius: 5,
        backgroundColor: Colors.lightGray,
      }}
      source={{ uri: product?.images?.split(",")[0] }}
    />
    <View style={{ padding: 10, width: "100%", position: "relative" }}>
      <Text style={{ width: "90%" }}>0 of 1 purchased</Text>
      <Text style={{ fontWeight: "bold", width: "70%" }}>{product?.title || ""}</Text>
      <Text>{formatToDollars(Number(product?.price || 0))}</Text>
      <AddReduceNumInProducts
        defaultNum={Number(quantity)}
        max={1000}
        min={1}
        onNumChange={(text: number) => {
        //   console.log({ text });
          setQuantity(text);
        }}
      />
    </View>
  </View>
)}

<BR height={10}/>
{shoppingUserType=="me" ? <View>
    <CheckBox title={<Text>Prioritize as <Text style={{fontWeight:"bold"}}>"Most Wanted"</Text></Text>} checked={productOptions.wanted} onPress={()=>setProductOptions((prev)=>({...prev,wanted:!productOptions.wanted}))}/>
    <BR height={10}/>
    <InputWithTitle type="textarea" onTextChange={(text:string)=>{
setProductOptions((prev)=>{
    return {
        ...prev,
        comment:text
    }
})
    }} placeholder='Leave a comment why you need this your guest to buy for you this item' value={productOptions.comment}
    name='Comment'

    />
    <BR height={20}/>
    <MyButton onPress={SaveChanges} style={{width:"100%",backgroundColor:saving || saved ? Colors.gray:Colors?.yellow}}>
            <Text style={{color:Colors.white,fontWeight:"bold"}}>{saving ?<>Saving <Spinner  color={Colors.white} size={15}/></>:saved?"Changes Saved":"Save Changes"}</Text>
        </MyButton>
    <BR height={10}/>
    <MyButton onPress={deleteProductRegistry} style={{ borderColor:Colors.red,borderWidth:2,backgroundColor:Colors.white, padding: 10, borderRadius: 5, alignItems: 'center' }}>
    {updating ? <Text style={{fontWeight:"bold",fontSize:15}}>Removing...<Spinner size={20}/></Text>:<Text style={{ fontSize: 16, fontWeight: '800',color:Colors.red }}> <Feather size={20} name="trash"/> {"Remove from list"}</Text>}
</MyButton>
</View>:<View style={{padding:10}}>
    {productOptions.wanted && <View style={{
      backgroundColor:Colors.yellow,
      padding:4,
      alignSelf:"flex-start",
      borderRadius:10
    }}>
      <Text style={{color:Colors.white,fontWeight:"bold"}}>Most wanted</Text>
      </View>}
      <BR height={10}/>
  <Text>{productOptions.comment ? productOptions.comment:"No comment note  found for this product"}</Text>
  

<BR height={20}/>
  <MyButton onPress={deleteProductRegistry} style={{ borderColor:Colors.red,borderWidth:2,backgroundColor:Colors.white, padding: 10, borderRadius: 5, alignItems: 'center' }}>
    {updating ? <Text style={{fontWeight:"bold",fontSize:15}}>Removing...<Spinner size={20}/></Text>:<Text style={{ fontSize: 16, fontWeight: '800',color:Colors.red }}> <Feather size={20} name="trash"/> {"Remove from list"}</Text>}
</MyButton>
</View>}
    </View>
  )
}

export default EditRegistryItem
