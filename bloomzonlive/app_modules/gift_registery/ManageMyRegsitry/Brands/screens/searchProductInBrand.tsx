import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, Image, Text, TextInput, View } from 'react-native'
import { blozomRegistryState, setBrandSearchKeyword } from '../../../../../redux/slices/giftRegistrySlice'
import { useDispatch, useSelector } from 'react-redux'
import { Colors } from '../../../../../constants/Colors'
import useProducts from '../../../../blozomSearch/Hooks/useProducts'
import Spinner from 'util/custom/Spinner';
import globStyle, { height, screenPadding, width } from '../../../../../glob/style'
import { BR } from '../../../../../utils/height'
import Product from '../../product'
import { fireAfterStop } from '../../../../../logics/lib'
import { setSearchKeywords } from '../../../../../redux/slices/blozomSearchSlice'
import RenderError from '../../../../../utils/renderError'
import { useFocusEffect } from 'expo-router'
import { useNavigation } from 'expo-router'

const SearchProductInBrand = () => {
    const {brandSearchKeyword,currentShoppingBrand}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
    const {loading,products,error,fetchProducts}=useProducts()
const [productsData,setProductsData]=useState<any>([]);

const dispatch=useDispatch()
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
filter(brandSearchKeyword,products)
},[products,brandSearchKeyword])
const [isFocused,setIsFocused]=useState<boolean>(false);
   useFocusEffect(useCallback(()=>{
        setIsFocused(true)
        return ()=>{
          setIsFocused(false);
        }
                  },[]))

const navigation=useNavigation()
          useEffect(()=>{
if(isFocused){
navigation.setOptions({
                 headerTitle:()=><SearchHeader placeholder={`Search products  in ${currentShoppingBrand?.name||''}`}/>,
  
})



}
          },[isFocused])


          

  return (
   <View style={{padding:screenPadding,backgroundColor:Colors.white,minHeight:height}}>

{loading && <View style={[globStyle.flexItem, globStyle.justifyCenter, { padding: 30 }]}>
        <Spinner size={35} />
      </View>}


{!loading && error && <RenderError text={error} title='Something went wrong' retryButton={fetchProducts}/>}

{!loading && !error && products.length==0 && <RenderError text={`No result found for keywords (${brandSearchKeyword})`} title='No Result'/>}




<FlatList
 keyboardShouldPersistTaps={'handled'}
      data={productsData}
      numColumns={2} // Display 2 items per row
      keyExtractor={(item, index) => item.id?.toString() + index.toString() + Date.now().toString()}
      contentContainerStyle={{ padding: 10 }} // Padding around the entire list
      columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }} // Gap between rows
    ListFooterComponent={()=><BR height={60}/>}
      renderItem={({ item }) => <Product product={item as any} />}
      
    />
   </View>
  )
}


export const SearchHeader:React.FC<{placeholder?:string,width_?:number}>=({placeholder,width_})=>{
    const {currentShoppingBrand,brandSearchKeyword}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
const dispatch=useDispatch();
const inputRef = useRef<TextInput>(null);
const [searchText,setSearchText]=useState<string>(brandSearchKeyword)

useFocusEffect(useCallback(() => {
  setTimeout(() => {
    // inputRef.current?.focus();
    // console.log( inputRef.current? "key board focused":"no input for keyboard found")
  }, 100); // Delay for keyboard rendering
}, []));


useEffect(() => {
  setSearchText(brandSearchKeyword)
  return () => {
    
  };
}, [brandSearchKeyword]);
    return (
        <View style={{width:width_||(width-(width/10))}}>
          <TextInput placeholderTextColor={Colors.gray} value={searchText} onChangeText={(text:string)=>{
            setSearchText(text);
            
fireAfterStop(()=>{
dispatch(setBrandSearchKeyword(text));

},500)
          }}
          
          onPressIn={()=>{
            inputRef.current?.focus();
          
           }}
          ref={inputRef}
         
          
          
          style={{width:"100%",height:40,borderRadius:30,backgroundColor:Colors?.lighterGray,paddingHorizontal:10}} placeholder={placeholder|| "Search "+currentShoppingBrand?.name}/>
        </View>
    )
}

export default SearchProductInBrand
