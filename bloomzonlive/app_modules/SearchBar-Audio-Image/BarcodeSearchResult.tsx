import React, { useEffect, useState } from 'react'
import { FlatList, KeyboardAvoidingView, Text, View } from 'react-native'
import { Product as ProductProps } from '../app.interface';
import { WinnersProduct } from '../bloomzontalent/productDetails/interface';
import { api } from '../../configs/api';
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

const BarcodeSearchResult:React.FC = () => {
  const {currentBarCode} = useSelector((state: {blozomRegistry:blozomRegistryState}) => state.blozomRegistry);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [products, setProducts] = useState<(ProductProps | WinnersProduct)[]>([]);
  const [productsData, setProductsData] = useState<(ProductProps | WinnersProduct)[]>([]);
const dispatch=useDispatch()
      const getProducts = async (currentBarCode:number) => {
        try {
          setLoading(true);
          console.log("fetch fired...")
          const res = await api.post(`http://18.232.170.225:5000/api/barcode-search/`,{
            barcode:currentBarCode
          });
          if (res.data.data) {
            setProducts(res.data.data);
            setProductsData(res.data.data)
            return
          }
           console.log(res.data.date.length);
        } catch (err: any) {
            console.log("result got error");
          const er = getErrorMessage(err);
          if (err !== error) setError(er);
        } finally {
          setLoading(false);
        }
      };
    
      useEffect(() => {
       if(currentBarCode) getProducts(currentBarCode);
      }, [currentBarCode]);
    

      if (!currentBarCode) {
        return  <RenderError text={"No barcode detected"} title='Please scan Bloomzon product barcode' retryButton={()=>{
          dispatch(setBottomSheet(false));
        }} retryButtonText='Close' more_styles={{width:"100%"}}/>}
      
  return (
 <KeyboardAvoidingView style={{backgroundColor:Colors.white,minHeight:height,width:"100%"}}>
{!loading && error && <RenderError text={error} title='Something went wrong' retryButton={()=>getProducts(currentBarCode)}/>}

{!loading && !error && productsData.length==0 && <RenderError retryButton={async ()=>{
  if(productsData.length==0 && !loading)getProducts(currentBarCode)
}} text={`No result found please try another Barcode`}  title='No Result Found'/>}


<BottomNavHeading text={`Barcode (${currentBarCode}) Search result `}/>

{loading &&<View style={{padding:0,width:"100%"}}>
        
        <Text style={{textAlign:"center",fontWeight:"bold"}}>Loading products... <Spinner  size={20} /> </Text>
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

export default BarcodeSearchResult
