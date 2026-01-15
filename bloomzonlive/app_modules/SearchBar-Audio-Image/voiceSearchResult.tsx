import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, Image, KeyboardAvoidingView, Text, TextInput, View } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { Product as ProductProps } from '../app.interface';

import Spinner from 'util/custom/Spinner';
import AsyncStorage from '@react-native-async-storage/async-storage'
import { blozomRegistryState } from '../../redux/slices/giftRegistrySlice'
import { WinnersProduct } from '../bloomzontalent/productDetails/interface';
import { api } from '../../configs/api';
import { getErrorMessage } from '../../logics/date';
import RenderError from '../../utils/renderError';
import { Colors } from '../../constants/Colors';
import globStyle, { height, screenPadding } from '../../glob/style';
import { setSearchKeywords } from '../../redux/slices/blozomSearchSlice';
import { BR } from '../../utils/height';
import Product2 from '../gift_registery/ManageMyRegsitry/product2';
import { useFocusEffect } from 'expo-router';

const VoiceSearchResult= () => {
  const [isFocused,setIsFocused]=useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');
    const [products, setProducts] = useState<(ProductProps | WinnersProduct)[]>([]);
    const [productsData, setProductsData] = useState<(ProductProps | WinnersProduct)[]>([]);

   const {brandSearchKeyword,currentShoppingBrand}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
  const dispatch=useDispatch()
        const getProducts = async (search?:string) => {
            console.log("getting products with words",{search})
            if(!search)search=(await AsyncStorage.getItem("search"))||"";
          try {
            setLoading(true);
            const res = await api.post(`/SearchProduct`,{
  searchKeywords:search
                
            });
            console.log(res.data.data.length);
            if (res.data.data) {
              setProducts(res.data.data);
              setProductsData(res.data.data)
              return
            }
            console.log("result found")
          } catch (err: any) {
              console.log("result got error");
            const er = getErrorMessage(err);
            if (err !== error) setError(er);
          } finally {
            setLoading(false);
          }
        };
      useEffect(()=>{
        getProducts()
      },[])
        useEffect(() => {
          if(isFocused && !loading)  getProducts(brandSearchKeyword);
          }, [isFocused]);
      
  
   useFocusEffect(useCallback(()=>{
    // const getSearchWord=async ()=>{
    //     const searchWord=await AsyncStorage.getItem("SearchWord");
    //     console.log({searchWord});
    //     setMySearchKeyword(searchWord||"")
    // }
    // getSearchWord();
return ()=>{
    //clear memory
}
   },[]))
      useFocusEffect(useCallback(()=>{
           setIsFocused(true)
           return ()=>{
             setIsFocused(false);
           }
                     },[]))
   const filter=(text:string,products:any)=>{
     if(!isFocused)return
       // console.log("running filter",{text},products.length)
       dispatch(setSearchKeywords(text));
   setProductsData(products.filter((e:any)=>{
   return e.title.includes(text) || e.description.includes(text)
   }));
   }

 useEffect(()=>{
    console.log("init called.",products.length)
 if(!loading)filter(brandSearchKeyword,products)
 },[brandSearchKeyword])


  return (
   <KeyboardAvoidingView style={{padding:screenPadding,backgroundColor:Colors.white,minHeight:height}}>
{!loading && error && <RenderError text={error} title='Something went wrong' retryButton={()=>getProducts(brandSearchKeyword)}/>}

{!loading && !error && productsData.length==0 && <RenderError retryButton={async ()=>{
  await AsyncStorage.setItem("search",brandSearchKeyword);
  dispatch(setSearchKeywords(brandSearchKeyword));
  if(productsData.length==0 && !loading)getProducts(brandSearchKeyword)
}} text={`No result found for keywords (${brandSearchKeyword}) try other keywords`} retryButtonText='Keep Searching' title='No Result'/>}




{loading &&<View style={[globStyle.flexItem, globStyle.justifyCenter, { padding: 10 }]}>
        <Spinner size={35} />
      </View>}
      <FlatList
      keyboardShouldPersistTaps="always"
      data={productsData}
      numColumns={2} // Display 2 items per row
      keyExtractor={(item, index) => item.id?.toString() + index.toString() + Date.now().toString()}
      contentContainerStyle={{ padding: 10 }} // Padding around the entire list
      columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }} // Gap between rows
    ListFooterComponent={()=><BR height={160}/>}
      renderItem={({ item }) => <Product2 product={item as any} />}
    />
   </KeyboardAvoidingView>
  )
}





export default VoiceSearchResult
