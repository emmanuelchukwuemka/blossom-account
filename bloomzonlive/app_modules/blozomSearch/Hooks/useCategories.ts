
import { useEffect, useState } from 'react';
import CategoryService from 'services/category/categoryServices';
import { randomArrayShuffle } from 'components/Random';
export interface Category {
  id: number;
  image: string;
  label: string;
  name: string;
  status: number;
}
export const noneCategoryItem={
           "image": "https://res.cloudinary.com/dms52tipw/image/upload/v1739371881/none_m4mgwd.png",
          id:0,
            label:"None",
  name: "none",
  status: 1
          }

const useCategories = (url?: string,removeNone?:boolean) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchCategories = async () => {
    try {
      console.log("fetching categories")
      setLoading(true);

  const res = await CategoryService.getMainCategories();
  const category = res.data
const data=randomArrayShuffle(category);
 
        setCategories(removeNone? data:[noneCategoryItem,...data]);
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
