import { useState, useEffect } from 'react';
import { ReelUserProfile } from '../types/reels.profile';
import { getErrorMessage } from '../../logics/date';
import { bloomzonSellerAppApi } from '../../configs/sellerAppApi';

export const useProfile = (userId:string) => {
  const [profile, setProfile] = useState<ReelUserProfile | null>(null);
  const [loading,setLoading]=useState<boolean>(false);
  const [error,setError]=useState<string>("");

const fetchProfile=async(id?:string)=>{
    try{
const res=await bloomzonSellerAppApi.get("/api/v1/reels/profile/"+(id||userId));
if(res.data.data){
    setProfile(res.data.data)
}

    }
    catch(err:any){
setError(getErrorMessage(err));
    }
    finally{
        setLoading(false);
    }
}
  useEffect(() => {
 fetchProfile();
  }, []);

  return { profile,fetchProfile,error,loading};
};