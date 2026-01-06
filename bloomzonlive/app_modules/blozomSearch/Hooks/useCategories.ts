import { token } from '../../../configs/auth/token';
import { api, serverAddress } from '../../../configs/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
export interface Category {
  level: number;
  meta_description: string | null;
  meta_title: string;
  name: string;
  parent_id: number;
  slug: string;
  top: number;
  updated_at: string; // ISO Date format
  banner?: string; // Optional field
  commision_rate?: number;
  created_at?: string; // ISO Date format, optional
  deleted_at?: string | null;
  digital?: number;
  featured?: number;
  food?: number;
  icon?: string;
  id?: number;
  image?: string; // Can be a base64-encoded string
}


const useCategories = (url?: string,removeNone?:boolean) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchCategories = async () => {
    try {
      console.log("fetching categories")
      setLoading(true);
      //  console.log('fetching categories...')
      setError("");
       const response = await api.get('/source-by-region/Categories', {
        method: 'GET',
        headers: {
          'x-access-token':await AsyncStorage.getItem('token')|| token,
          'Content-Type': 'application/json',
        },
      });
      // Handle response
        setCategories(removeNone? response.data.result:[{"banner": "", "commision_rate": 
          0, "created_at": "2022-09-13T15:14:20.000Z", "deleted_at": "2021-10-30T07:56:45.000Z", "digital": 2, "featured": 0, "food": 0, "icon": "299", "id": 31, "image": "https://res.cloudinary.com/dms52tipw/image/upload/v1739371881/none_m4mgwd.png", "level": 0, "meta_description": "amazon ebooks", "meta_title": "EBOOKS", "name": "None", "parent_id": 0, "slug": "BOOKS-oGej6", "top": 0, "updated_at": "2021-10-30T07:56:45.000Z"},...response.data.result]);
    //   setcategories(response.data);
    } catch (err: any) {
      console.log(err);
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
   
    fetchCategories();
  }, [url]);

  return { categories, loading, error,fetchCategories }
};

export default useCategories;
