import React, { useEffect, useState } from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { storeStyles } from '../style';
import { formatToNaira } from '../../../../logics/lib';
import globStyle from '../../../../glob/style';
import { Colors } from '../../../../constants/Colors';
import { GeneralAdsStore, Product } from '../../../app.interface';
import { WinnersProduct } from '../../productDetails/interface';
import { api } from '../../../../configs/api';
import { parse, truncateString } from '../../../../logics/date';
import { blozomTalentState } from '../../../../redux/slices/bloomzonTalentSlice';
import { useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import ProductService from 'services/products/productServices';
import { SwapSearchProductsToRetailType } from 'bloomzonlive/app_modules/blozomSearch/funcs/SwapSearchProductsToRetailType';

interface Props {
  ads?: GeneralAdsStore;
  onlyLoader?:boolean
}

export const ProductAdsV: React.FC<Props> = ({ ads,onlyLoader }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [productData, setProductData] = useState<WinnersProduct | Product>();
  const {productStyle}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

  const fetchProduct = async (ads: GeneralAdsStore) => {
    if (!ads) return console.log('No ads data found');
    if (ads.type !== 'product') return console.log('Ads is not a product. Use another component.');
    if (parse(ads?.data)?.images) return setProductData(parse(ads.data));
     

    setLoading(true);

    try {
      const response = await api.post('/SearchProduct', {
        productId: ads.adsIdInTable,
      });
      if (response.data.data?.[0]) setProductData(response.data.data[0]);
      // console.log(response.data.data)
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (ads) fetchProduct(ads);
  }, []);
const url:string | false | undefined=(productData?.images?.split(",")?.length||0) > 0 ? productData?.images?.split(",")[0]:false
console.log(url);
  return (
    <TouchableOpacity onPress={async()=>{
      if(productData?.id || ads?.adsIdInTable){
        try{
         // find the product and go to it details
     if(productData){
router.push({
  pathname:"/Product/ProductDetails/ProductDetails",
  params:{data:JSON.stringify(SwapSearchProductsToRetailType(productData as any))}
})
     }
     else{
      Alert.alert("Could not fetch product data please try again");
      
     }
          }
          catch(err:any){
Alert.alert("Something went wrong",err.message)
          }
          finally{
          }
      }
    }} style={[globStyle.flexItem, globStyle.flexBetween, globStyle.flexGap10]}>
      {loading ? (
        <View style={[styles.imageSkeleton,{
          borderRadius:productStyle==="rounded" ? 20:undefined
        }]} />
      ) : (
        <Image style={{ height: 100, width: 100 ,
          borderRadius:productStyle==="rounded" ? 20:undefined
        }} source={url ? {uri:url}:require('../../assets/dresssample.webp')} />
      )}

      <View style={{minWidth:"80%"}}>
        {loading ? (
          <View style={styles.textSkeleton} />
        ) : (
          <Text style={{ fontWeight: 'bold' }}>{truncateString(productData?.title || 'Checked shirt for women black color',35)}</Text>
        )}

        {loading ? (
          <View style={[styles.textSkeleton, styles.vendorInfoSkeleton]} />
        ) : (
          <Text style={{ color: Colors.color2 }}>
            { 'Bloomzon Elite'} <Feather size={12} color={Colors.color2} name="check" />
          </Text>
        )}

        <View style={[globStyle.flexItem, globStyle.alignCenter, globStyle.flexGap5]}>
          {loading ? (
            <>
              <View style={styles.priceSkeleton} />
              <View style={styles.priceCanceledSkeleton} />
            </>
          ) : (
            <>
              <Text style={[storeStyles.priceStyle]}>{formatToNaira(productData?.price || 2000, true)}</Text>
              <Text style={[storeStyles.priceCanceled, { fontSize: 12 }]}>
                {formatToNaira(productData?.price || 2900, true)}
              </Text>
            </>
          )}
        </View>

        {loading ? (
          <View style={[styles.promoParentSkeleton]}>
            <View style={styles.promoTextSkeleton} />
            <View style={styles.promoAngleSkeleton} />
          </View>
        ) : (
          <View style={[storeStyles.promoParent]}>
            <Text style={[storeStyles.promoText]}>Save {productData?.percentageOff || '5'}%</Text>
            <View style={[storeStyles.promoAngle]}></View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  imageSkeleton: {
    height: 100,
    width: 100,
    backgroundColor: Colors.lightGray,
    borderRadius: 8,
  },
  textSkeleton: {
    height: 14,
    backgroundColor: Colors.lightGray,
    borderRadius: 4,
    marginBottom: 8,
  },
  vendorInfoSkeleton: {
    width: 150,
  },
  priceSkeleton: {
    width: 70,
    height: 16,
    backgroundColor: Colors.lightGray,
  },
  priceCanceledSkeleton: {
    width: 50,
    height: 12,
    backgroundColor: Colors.lightGray,
  },
  promoParentSkeleton: {
    position: 'relative',
    width: 50,
    height: 24,
    backgroundColor: Colors.lightGray,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 8,
  },
  promoTextSkeleton: {
    position: 'absolute',
    top: 4,
    left: 4,
    width: 40,
    height: 12,
    backgroundColor: Colors.gray,
  },
  promoAngleSkeleton: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 12,
    height: 24,
    backgroundColor: Colors.lightGray,
    transform: [{ skewY: '-45deg' }],
  },
});
