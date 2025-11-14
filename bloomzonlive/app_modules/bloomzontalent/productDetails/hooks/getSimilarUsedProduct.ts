import { api } from "../../../../configs/api";

const getSimilarUsedProducts=async (price:number)=>{
try{
const res=await api.get("/UsedSimilarProducts/"+price)
if(res.status==200)return res.data.result;
throw "Something went wrong client";
}
catch(error:any){
    console.log(error);
return {error}
}
finally{

}
}

export default getSimilarUsedProducts;