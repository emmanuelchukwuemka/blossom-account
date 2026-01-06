import { Alert } from "react-native";
import { User } from "../../../app_modules/app.interface";
import { token } from "../../../configs/auth/token";
import { api, serverAddress } from "../../../configs/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

//replace this with the actually user hook existed in the app

const useUser = (showAlert?: boolean) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchUser = async () => {
    try { 
      //   console.log({serverAddress})
      setLoading(true);
      const savedUser = await AsyncStorage.getItem("user");

      if (savedUser) setUser(JSON.parse(savedUser));


      //   setUser(response.data);
    } catch (err: any) {
      // if (!showAlert)
      //   Alert.alert(
      //     "Please login to load contents from sever",
      //     'Please click the "Login" button to authenticate as developer then restart the app to load content!',
      //     [
      //       {
      //         text: "Login",
      //         onPress: () => loginDeveloper(),
      //         isPreferred: true,
      //       },
      //       {
      //         text: "Guests User",
      //         onPress: () => {
                
      //         },
      //         isPreferred: true,
      //       },
          // ],
          // {
            // onDismiss: () => loginDeveloper(),
          // }
        // );
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);


  return { user, loading, error, fetchUser };
};

export default useUser;
