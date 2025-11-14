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
       console.log('fetching data...')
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
      console.log(err);
      setError(err.message || 'Something went wrong');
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
