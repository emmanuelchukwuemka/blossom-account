import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductSkeleton from '../Products/Skeleton/Product.Skeleton'
import API from '../../constants/BackendAPI';
import { useSelector,useDispatch } from 'react-redux';
import { setRefreshHome } from '../../Redux/Stores/appSettings';
import Deal from './Deals';
const Stack = createNativeStackNavigator();

const  AllDeal = () => {

  const dispatch = useDispatch()
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const refreshHome = useSelector((data:any)=>data.appState.refreshHome)
  const FetchProducts = () => {
    setLoading(true); 
    const requestOptions = {
      method: 'POST',
      Accept: 'application/json',
      headers: { 'Content-Type': 'application/json' },
     
       };
     const fetchProducts = fetch(`${API.BASE_URL}/getDealsApp`,requestOptions);
    
        fetchProducts
        .then((response)=>{
            if(!response.ok){
              throw new Error(`HTTP error:${response.status}`)
            }
            return response.json();// Passes the response to the next promise .then()
        })
        .then((data)=>{
          setData(data); 
          setLoading(false); 
          dispatch(setRefreshHome("Done"))
        })
        .catch((error)=>{
          alert(`Could not fetch products:${error}`)
        })
  }

    useEffect(() => 
    {
      FetchProducts();    
    
    }, [refreshHome]);


interface DealType {
  id: string | number;
  image: string;
  title: string;
  color: string;
  end_date: string;
  start_date: string;
  // add other fields if needed
}

const List: React.FC<{ data: DealType[] }> = ({ data }) => {
    return(
        <View>
          {
            data.map((deal: DealType) => (
              <Deal
                key={deal.id}
                dealID={deal.id.toString()}
                image={deal.image}
                dealTitle={deal.title}
                color={deal.color}
                endDate={deal.end_date}
                startDate={deal.start_date}
              />
            ))
          }
        </View>
    )
}
  

  return (
      <View style={{}}>  
        
           {isLoading?<ProductSkeleton isLoading={isLoading} />:<List data = {data} />}
      </View>
  );
};

export default AllDeal;