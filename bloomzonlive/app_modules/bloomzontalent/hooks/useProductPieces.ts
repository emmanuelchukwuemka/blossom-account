import { faker } from "@faker-js/faker/.";
import { ProductPiecesPrices } from "../productDetails/interface";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../../configs/api";



export default function useProductPieces(productId:string){
  const [data, setData] = useState<ProductPiecesPrices[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData=useCallback(async (productId:string)=>{
    setLoading(true)
try{
const res=await api.get("/ProductPiecesPrices/"+productId,{
    headers:{
        "x-access-token":""
    }
})
setData(res.data.data);
}
catch(error:any){
setError(error?.message||"Something went wrong")
}
finally{
setLoading(false)
}
  },[]);

  useEffect(()=>{
  if(productId)fetchData(productId);
  },[productId])


    return {
        data,
        loading,
        error,
        fetchData
    }
}