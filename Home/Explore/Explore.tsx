import  { useEffect, useState } from 'react';
import { View} from 'react-native';
import List from './List';
import ProductSkeleton from '../Products/Skeleton/Product.Skeleton'
import { useSelector } from 'react-redux';
import API from '../../constants/BackendAPI'
import Header from './Header';




const  Explore = () => {

  
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const refreshHome = useSelector((data:any)=>data.appState.refreshHome)

  
   const FetchProducts = async () => {
    
    const requestOptions = {
      method: 'GET',
      Accept:'application/json',
      headers: { 'Content-Type': 'application/json' },
       };

     try {
    
      const response = await fetch(`${API.BASE_URL}/exploreProducts`,requestOptions)
      const data = await response.json();
      setData(data.data);   
      setLoading(false);
      
    } 
    catch(error) 
    {
      if (error instanceof Error) {
        alert(error.message);
        console.error(error);
      } else {
        alert('An unknown error occurred.');
        console.error(error);
      }
      setLoading(false);
    }
     finally 
     {
         
    }
  }
     

    useEffect(() => 
    {
      FetchProducts();    
    
    },[refreshHome]);
  

  return (
      <View style={{alignItems:'center'}}>  
          <Header  />         
           {isLoading?<ProductSkeleton isLoading={isLoading} />:<List  data = {data} />}
      </View>
  );
};

export default  Explore;