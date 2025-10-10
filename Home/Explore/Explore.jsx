import  { useEffect, useState } from 'react';
import { View} from 'react-native';
import List from './List';
import ProductSkeleton from '../Products/Skeleton/Product.Skeleton'
import { useSelector } from 'react-redux';
import ProductService from '../../services/products/productServices';
import Header from './Header';




const  Explore = () => {

  
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const refreshHome = useSelector((data)=>data.appState.refreshHome)

  
   const FetchProducts = async () => {
    
     try {
    
      
      const products = await ProductService.getRetailerProducts();
      setData(products.data); 
      setLoading(false);
      

    } 
    catch(error) 
    {
      alert(error.message);
      setLoading(false);
      console.error(error);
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


// 