import { token } from '../../../configs/auth/token';
import { api, serverAddress } from '../../../configs/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { TalentSession } from '../interface';
import { getErrorText } from 'bloomzonlive/app_modules/blozomSearch/Hooks/useEndpointData';



const useSession = (max?:number) => {
  const [data, setData] = useState<TalentSession[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchData = async () => {
    console.log("fetching season.....")
    setError("");
    try {
      setLoading(true);
       const response = await api.get(`/bloomzon-talent/Sessions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Handle response
   if(!response?.data?.result && response.data.error){
    setError(response.data.message);
   }
        setData(response.data.result);
     
    } catch (err: any) {

      if(err?.response?.statusCode==404){
        setError("No Session video yet!")
        return
      }
      setError(getErrorText(err)||err.message || 'Something went wrong');
    } finally {
      setLoading(false);
      console.log("fetch seasion - finished..")
    }
  };

  useEffect(() => {
   
    fetchData();
  }, []);

  const data_=(data||[]).map((e) => {
    // Parse `WatchParty` if it's a string, handle invalid JSON
    if (e.WatchParty) {
      if (typeof e.WatchParty === 'string') {
        try {
          e.WatchParty = JSON.parse(e.WatchParty);
        } catch {
          e.WatchParty = [];
        }
      } else if (typeof e.WatchParty !== 'object') {
        e.WatchParty = [];
      }
    } else {
      e.WatchParty = [];
    }

    // Parse `videos` if it's a string, handle invalid JSON
    if (e.videos) {
      if (typeof e.videos === 'string') {
        try {
          e.videos = JSON.parse(e.videos);
        } catch {
          e.videos = [];
        }
      } else if (typeof e.videos !== 'object') {
        e.videos = [];
      }
    } else {
      e.videos = [];
    }

    // Parse `trailers` if it's a string, handle invalid JSON
    if (e.trailers) {
      if (typeof e.trailers === 'string') {
        try {
          e.trailers = JSON.parse(e.trailers);
        } catch {
          e.trailers = [];
        }
      } else if (typeof e.trailers !== 'object') {
        e.trailers = [];
      }
    } else {
      e.trailers = [];
    }

    return e;
  })
  const sortedData = data_.sort((a, b) => {
    const dateA = new Date(a.date).getTime(); // Convert to timestamp
    const dateB = new Date(b.date).getTime(); // Convert to timestamp
    return dateB-dateA ; // Compare the timestamps
  });
  return { data:sortedData, loading, error,fetchData }
};

export default useSession;
