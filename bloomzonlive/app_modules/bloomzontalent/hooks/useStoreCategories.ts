import { token } from '../../../configs/auth/token';
import { api, serverAddress } from '../../../configs/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from 'expo-router';

const useStoreCategories = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchData = async () => {
    try {
      console.log({serverAddress})
      setLoading(true);
       console.log('fetching data...')
       const response = await api.get(`/StoreCategories`, {
        method: 'GET',
        headers: {
          'x-access-token':await AsyncStorage.getItem('token')|| token,
          'Content-Type': 'application/json',
        },
      });

      // Handle response
    //  console.log(response.data);
        setData(response.data.data);
     
    //   setData(response.data);
    } catch (err: any) {
      console.log(err);
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };
  const [isFocused,setIsFocused]=useState<boolean>(false);
  useEffect(() => {
    if(isFocused)fetchData();
  }, [isFocused]);
   useFocusEffect(
        useCallback(() => {
          // Runs when the screen is focused
          setIsFocused(true)
          return () => {
           setIsFocused(false)
          };
        }, [])
      );
  return { data, loading, error,fetchData }
};

export default useStoreCategories;
