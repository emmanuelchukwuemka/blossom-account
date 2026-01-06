import { useState, useEffect } from "react";
import { Product } from "../../app.interface";
import { giftCardFundsProps } from "../registery.interface";
import { api } from "../../../configs/api";
import { getErrorMessage } from "../../../logics/date";
import { myShoppingList } from "../ManageMyRegsitry/EditRegistryItem";

interface DataItem {
  type: "product" | "giftCard"| string;
  data: Product | giftCardFundsProps |any;
}

interface UseFetchProductsResult {
  data: DataItem[];
  loading: boolean;
  error: string | null;
  fetchProducts:any
}

const useFetchProductsAndGiftCards = (myShoppingList: myShoppingList[]): UseFetchProductsResult => {
  const [data, setData] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);


  const fetchProducts = async (list:myShoppingList[]=myShoppingList) => {
    if (list.length === 0) return setLoading(false);
    try {
        setLoading(true)
      const productIds = list.filter((item) => item.type === "product")
      const giftCardIds = list.filter((item) => item.type === "giftCard")
      const products_res = await api.get(`/registry-app/ProductsOfIds/?ids=${JSON.stringify(productIds)}`) 
    const  giftcard_res = await api.get(`/registry-app/ProductsOfIds/?ids=${JSON.stringify(giftCardIds)}`) 
    
    const products=products_res.data.results
    const giftCards=giftcard_res.data.results
      const orderedData: DataItem[] = (myShoppingList||[]).map((item) => ({
        type: item.type,
        data: item.type === "product"
          ? ((products ||[]) as any).find((p:any) => p.id == item.id)||{}
          : ((giftCards||[]) as any).find((gc:any) => gc.id == item.id)||{},
      }));

      setData(orderedData);
      return orderedData;
    } catch (error: any) {
      setError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

    fetchProducts(myShoppingList);
  }, [myShoppingList]);

  return { data, loading, error,fetchProducts };
};

export default useFetchProductsAndGiftCards;
