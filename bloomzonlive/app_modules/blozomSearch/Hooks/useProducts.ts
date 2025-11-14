import { useSelector } from 'react-redux';
import { useState, useEffect } from "react";
import axios from "axios";
import { api } from "../../../configs/api";
import { token } from "../../../configs/auth/token";
// import { Product } from "../staticData/products.interface";
import { blozomSearchState } from '../../../redux/slices/blozomSearchSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../../app.interface';

// Define the interface for product data


// Define the parameters for the API request
interface ProductParams {
  category?: number | undefined;
  searchKeywords?: string | undefined;
  productId?: number | undefined;
  country?: number |undefined;
  max?:number | undefined
}

const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searching, setSearching] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
const props=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch);
const searchKeywordsOriginal=props.searchKeywords
const fireSearch=props.fireSearch
const prefer=props.fireSearch
let category, searchKeywords, productId, country,max;
category=props.selectedCategory;
searchKeywords=props.searchKeywords;
productId=null,
country=props.selectedCountry
const fetchProducts = async (searching?:boolean) => {
  setLoading(true);
  setError(null);
  try {
    const deliverTo=await AsyncStorage.getItem('deliverTo')
    const preferenceIndustry=JSON.parse((await AsyncStorage.getItem("sourcingPreferenceIndustry")||"null"))
    const preferenceData=JSON.parse((await AsyncStorage.getItem("sourcingPreference")||"null"));
    const search=searchKeywords||(await AsyncStorage.getItem("search"));
if(preferenceIndustry?.image)delete preferenceIndustry.image;
if(preferenceData?.image)delete preferenceData.image;
const body={
  category,
  searchKeywords:search,
  productId,
  country,
  max,
  deliverTo:deliverTo,
  preferenceData,
  preferenceIndustry
}
console.log('product request body:',body);
    const response = await api.post("/source-by-region/SearchProduct", body,{ 
        headers:{
        'x-access-token':await AsyncStorage.getItem('token')|| token
        }
    });
    setProducts(response.data.data); // Assuming the API returns data inside `data`
    console.log(response.data)
  } catch (err: any) {
    console.log(err.response)
    // console.error("Error fetching products:", err);
    setError("Failed to fetch products. Please try again.");
  } finally {
    setLoading(false);
    if(searching)return setSearching(false);
  }
};

  useEffect(() => {
    fetchProducts();
  }, [category, searchKeywords, productId, country]);


  useEffect(()=>{
if(!loading  && !searching){
  fetchProducts(true);
  setSearching(true);
}
else if(searchKeywordsOriginal==''){
  fetchProducts();
}
  },[searchKeywordsOriginal]);


  useEffect(()=>{
    console.log({fireSearch})
    if(!searching){
      fetchProducts(true)
      setSearching(true)
    }
  },[fireSearch]);

  return { products, loading, error,searching,fetchProducts };
};

export default useProducts;
