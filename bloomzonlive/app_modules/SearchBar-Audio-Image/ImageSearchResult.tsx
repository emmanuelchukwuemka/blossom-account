import React, { useEffect, useState } from 'react'
import { FlatList, Image, KeyboardAvoidingView, Text, View } from 'react-native'
import { Product as ProductProps } from '../app.interface';
import { WinnersProduct } from '../bloomzontalent/productDetails/interface';
import { api, serverAddress } from '../../configs/api';
import { getErrorMessage } from '../../logics/date';
import globStyle, { height, screenPadding } from '../../glob/style';
import { Colors } from '../../constants/Colors';
import RenderError from '../../utils/renderError';
import Spinner from 'util/custom/Spinner';
import { BR } from '../../utils/height';
import ProductItem from '../blozomSearch/components/product-components/productItem';
import ProductItemSkeleton from '../blozomSearch/components/product-components/productItemSkeleton';
import { blozomRegistryState } from '../../redux/slices/giftRegistrySlice';
import { useDispatch, useSelector } from 'react-redux';
import { setBottomSheet } from '../../redux/slices/blozomSearchSlice';
import Product2 from '../gift_registery/ManageMyRegsitry/product2';
import BottomNavHeading from '../../utils/bottomNavHeading';
import axios from 'axios';

const ImageSearchResult:React.FC = () => {
  const {fileUrl} = useSelector((state: {blozomRegistry:blozomRegistryState}) => state.blozomRegistry);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [products, setProducts] = useState<(ProductProps | WinnersProduct)[]>([]);
  const [productsData, setProductsData] = useState<(ProductProps | WinnersProduct)[]>([]);
const dispatch=useDispatch()
      const getProducts = async (fileUrl:string) => {
        if(!fileUrl) return
        try {
          setLoading(true);
          setError("")
          const uriParts = fileUrl.split(".");
  const fileType = uriParts[uriParts.length - 1];
  const type = "image";
const imageFile= {
  uri:fileUrl,
  name:fileUrl.split("/").slice(-1)[0],
  type: `${type}/${fileType}`,
};
    const formData=new FormData();
    formData.append("file",imageFile as never);
          // console.log("fetch fired...",imageFile);
          const response = await fetch("http://13.60.157.229:5000/image_match/", {
            method: "POST",
            body: formData,
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        
          const data = await response.json();
          console.log("response image matched ", data);
          if(!Array.isArray(data))throw "Something went wrong";
          const ids=(data as number[]).map((n:number)=>{
return {id:n,type:"product"}
          });
          const res=await api.get(`/registry-app/ProductsOfIds/?ids=${JSON.stringify(ids)}`)
if(res.data.results){
  setProducts(res.data.results);
  setProductsData(res.data.results);
}
          
    
        } catch (err: any) {
            console.log("result got error",error);
          const er = getErrorMessage(err);
          if (err !== error) setError(er);
        } finally {
          setLoading(false);
        }
      };
    
      useEffect(() => {
        if(fileUrl)getProducts(fileUrl);
      }, [fileUrl]);
    

      if (!fileUrl) {
        return  <RenderError text={"Please select a photo to find similar product on Bloomzon"} title='No photo selected' retryButton={()=>{
          dispatch(setBottomSheet(false));
        }} retryButtonText='Close' more_styles={{width:"100%"}}/>}
      
  return (
 <KeyboardAvoidingView style={{backgroundColor:Colors.white,minHeight:height,width:"100%"}}>
{!loading && error && <RenderError text={error} title='Something went wrong' retryButton={()=>getProducts(fileUrl)}/>}

{!loading && !error && productsData.length==0 && <RenderError retryButton={async ()=>{
  if(productsData.length==0 && !loading)getProducts(fileUrl)
}} text={`No result found please try another photo`}  title='No Result Found'/>}

<BottomNavHeading text={<View style={[globStyle.alignCenter,globStyle.flexItem,{gap:10}]}><Image width={30} height={30} style={{borderRadius:3}} source={{uri:fileUrl}}/><Text>Image search result</Text> </View>}/>


{loading &&<View style={{padding:0,width:"100%"}}>
        
        <Text style={{textAlign:"center",fontWeight:"bold"}}>Finding style... <Spinner  size={20} /> </Text>
        <FlatList
      keyboardShouldPersistTaps="always"
      data={[1,2,3,4,5,6]}
      numColumns={2} // Display 2 items per row
      keyExtractor={(item, index) =>  index.toString()}
      contentContainerStyle={{ padding: 5 }} // Padding around the entire list
      columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }} // Gap between rows
    ListFooterComponent={()=><BR height={260}/>}
      renderItem={({ item }) => <ProductItemSkeleton  />}
    //   style={{width:"100%",padding:}}
    />
      </View>}
      <FlatList
      keyboardShouldPersistTaps="always"
      data={productsData}
      numColumns={2} // Display 2 items per row
      keyExtractor={(item, index) => item.id?.toString() + index.toString() + Date.now().toString()}
      contentContainerStyle={{ padding: 5 }} // Padding around the entire list
      columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }} // Gap between rows
    ListFooterComponent={()=><BR height={260}/>}
      renderItem={({ item }) => <Product2 product={item as any} />}
    />
   </KeyboardAvoidingView>
  )
}

export default ImageSearchResult
