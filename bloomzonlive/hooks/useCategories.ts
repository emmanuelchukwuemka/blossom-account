import { useEffect, useState } from "react";
import { bloomzonlive_api } from "../configs/api";

export const useCategories = () => {
    const [categories, setCategories] = useState<Array<any>>([]);
    const [loading,setLoading]=useState<boolean>(false);
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
            const res=await bloomzonlive_api.get("/categories");
            const data=res.data;
            // console.log(data.result);
                 setCategories(data.result);
            } catch (error) {
                console.log(error);
            }
            finally{
                setLoading(false);
            }
        })();
    }, []);

    return {loading,categories}
};
