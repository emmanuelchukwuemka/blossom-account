import { faker } from "@faker-js/faker/.";
import { ProductPiecesPrices, ShippingCompanies } from "../productDetails/interface";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../../configs/api";



export default function useShippingCompanies(productId:string){
  const [data, setData] = useState<ShippingCompanies[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData=useCallback(async ()=>{
    setLoading(true)
    setError("");
try{
const res=await api.get("/ShippingCompanies/"+productId,{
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
    fetchData();
  },[])
    return {
        data,
        loading,
        error
    }
}