import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, Image, KeyboardAvoidingView, Text, TextInput, View } from 'react-native'
import { blozomRegistryState, setBrandSearchKeyword } from '../../../redux/slices/giftRegistrySlice'
import { useDispatch, useSelector } from 'react-redux'
import { Colors } from '../../../constants/Colors'
import useProducts from '../../blozomSearch/Hooks/useProducts'
import Spinner from 'util/custom/Spinner';
import globStyle, { height, screenPadding } from '../../../glob/style'
import { BR } from '../../../utils/height'
import Product from '../ManageMyRegsitry/product'
import { fireAfterStop } from '../../..//logics/lib'
import { blozomSearchState, setSearchKeywords } from '../../../redux/slices/blozomSearchSlice'
import RenderError from '../../../utils/renderError'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useFocusEffect } from 'expo-router'

const ShopSelectedCategriesProduct= () => {
    const {brandSearchKeyword}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
    const {selectedCategory}=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch);
    const {loading,products,error,fetchProducts}=useProducts()
const [productsData,setProductsData]=useState<any>([]);

const dispatch=useDispatch()
const filter=async (text:string,products:any)=>{
  if(!isFocused)return

    console.log("running filter",{text},products.length)
const filteredProduct=products.filter((e:any)=>{
  return e.title.includes(text) || e.description.includes(text)
  });
setProductsData(filteredProduct);
await AsyncStorage.setItem("search",text);
// if(filteredProduct.length==0 && !loading)fetchProducts()

}

useEffect(()=>{
    console.log("init called.",products.length)
filter(brandSearchKeyword,products)
},[products,brandSearchKeyword])

const [isFocused,setIsFocused]=useState<boolean>(false);
   useFocusEffect(useCallback(()=>{
        setIsFocused(true)
        return ()=>{
          setIsFocused(false);
        }
                  },[]))
  return (
   <KeyboardAvoidingView style={{padding:screenPadding,backgroundColor:Colors.white,minHeight:height,flex:1}}>
{!loading && error && <RenderError text={error} title='' retryButton={fetchProducts}/>}

{!loading && !error && productsData.length==0 && <RenderError retryButton={async ()=>{
  await AsyncStorage.setItem("search",brandSearchKeyword);
  dispatch(setSearchKeywords(brandSearchKeyword));
  if(productsData.length==0 && !loading)fetchProducts()
}} text={`No result found for keywords (${brandSearchKeyword ? brandSearchKeyword:selectedCategory ? selectedCategory.name:""} ) try other keywords`} retryButtonText='Keep Searching' title='No Result'/>}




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
      renderItem={({ item }) => <Product product={item as any} />}
    />
   </KeyboardAvoidingView>
  )
}





export default ShopSelectedCategriesProduct
