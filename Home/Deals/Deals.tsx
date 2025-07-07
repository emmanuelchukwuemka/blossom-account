import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import List from './List';
import ProductSkeleton from '../Products/Skeleton/Product.Skeleton'
import API from '../../constants/BackendAPI';
import Header from './Header';
import {randomArrayShuffle} from "../../components/Random"


interface DealProps {
  dealID: string;
  dealTitle: string;
  endDate: string;
  startDate: string;
  image: string;
  color: string;
}

const Deal: React.FC<DealProps> = ({ dealID, dealTitle, endDate, startDate, image, color }) => 
{

  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
 
  const FetchProducts = () => {
    const requestOptions = {
      method: 'POST',
      Accept:'application/json',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({"id":`${dealID}`})
       };
     const fetchProducts = fetch(`${API.BASE_URL}/getDealProductsByID`,requestOptions);
    
        fetchProducts
        .then((response)=>{
            if(!response.ok){
              throw new Error(`HTTP error:${response.status}`)
            }
            return response.json();// Passes the response to the next promise .then()
        })
        .then((data)=>{
          setData(randomArrayShuffle(data));  
          setLoading(false); 
        })
        .catch((error)=>{
          alert(`Could not fetch products:${error}`)
        })
  }

    useEffect(() => 
    {
      FetchProducts();    
    
    }, []);
  

  return (
      <View style={{alignItems:'center'}}>  
           <Header  title={dealTitle} endDate={endDate} image={image} color={color} />         
           {isLoading?<ProductSkeleton isLoading={isLoading} />:<List data = {data} />}
      </View>
  );
};

export default Deal;