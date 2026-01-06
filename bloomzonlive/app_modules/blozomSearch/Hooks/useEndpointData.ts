import { token } from '../../../configs/auth/token';
import { api, serverAddress } from '../../../configs/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

interface Country {
  id: number;          // Unique identifier
  code: string;        // Country code
  image: string;       // Image URL (can be empty)
  label: string;       // Display label
  name: string;        // Country name
  value: string;       // Country value
}


const useEndpointData = (url: string) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchData = async () => {
    try {
      console.log({serverAddress})
      setError(null);
      setLoading(true);

       console.log('fetching data...',api.getUri(),url)
       const response = await api.get(`${url || '/data'}`, {
        method: 'GET',
        headers: {
          'x-access-token':await AsyncStorage.getItem('token')|| token,
          'Content-Type': 'application/json',
        },
      });

      // Handle response
     
        setData(response?.data?.result||response?.data?.results||response?.data?.data||response?.data);
    //  console.log(response.data.data)
    //   setData(response.data);
    } catch (err: any) {
      // setError(err.message || 'Something went wrong');
      if(err?.response?.statusCode==404){
        setError("No data found");
      }else{
        setError(getErrorText(err));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
   
    fetchData();
  }, [url]);

  return { data, loading, error,fetchData }
};

export default useEndpointData;
export const getErrorText=(err:any)=>{
  return err.message.includes("Network") ? "No stable internet connection" :err.message.includes(404) ? "No data found" : err.message || 'Something went wrong'
}