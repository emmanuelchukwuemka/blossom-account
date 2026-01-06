import { useEffect, useState } from "react";
import { adminSettings } from "../app_modules/bloomzon-live/types/bloomzonlive.types";
import { bloomzonlive_api } from "../configs/api";
import useUser from "./useUser";
import { getErrorMessage } from "../logics/date";


export const useAdminSettings = () => {
  const [adminSettings, setAdminSettings] = useState<adminSettings>({} as adminSettings);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {user,token}=useUser();
  const getSettings = async () => {
    try {
        console.log("getting stream.")
      setLoading(true);
      const res = await bloomzonlive_api.get("/live/settings/admin", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

       setAdminSettings(res.data);
    
    } catch (err: any) {
        console.log(err)
        console.log(err.response.data);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSettings();
  }, []);

  return { adminSettings, loading, error, getSettings };
};
