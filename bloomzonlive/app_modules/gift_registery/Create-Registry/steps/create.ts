import { api } from "../../../../configs/api";
import { registry } from "../../registery.interface";

export default async function createRegistry_submit_to_server(data:registry){
try{
const res=await api.post("/registry-app/create-registry",{...data,userId:"",deliveryAddress:typeof data.deliveryAddress=='object'? JSON.stringify(data.deliveryAddress):data.deliveryAddress})
return res.data
}

catch(err:any){
return err
}
finally{

}
}