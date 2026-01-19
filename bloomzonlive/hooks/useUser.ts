import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../configs/api";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  BloomzonTvAppState,
  CommonUser,
  setUser,
} from "../app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice";
import { getErrorMessage } from "../logics/date";

export default function useUser() {
  const user:CommonUser |any = useSelector(
    (state: { bloomzontv: BloomzonTvAppState }) => state.bloomzontv.user
  );
  const dispatch = useDispatch();
  const [token, setToken] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  /** 🔹 Save user + token in AsyncStorage */
  async function saveToStorage(user: any, token: string) {
    try {
      await AsyncStorage.setItem("user", JSON.stringify(user));
      await AsyncStorage.setItem("token", token);
    } catch (err) {
      console.error("Error saving user:", err);
    }
  }

  /** 🔹 Load user + token from AsyncStorage */
  async function loadFromStorage() {
    try {
      const storedUser = await AsyncStorage.getItem("user");
      const storedToken = await AsyncStorage.getItem("token");

      if (storedUser || storedToken) {
        setToken(storedToken);
        dispatch(setUser(JSON.parse(storedUser)));
        return { user: JSON.parse(storedUser), token: storedToken };
      }
    } catch (err) {
      console.error("Error loading user:", err);
    }
    return null;
  }

  /** 🔹 Fetch user from API @deprecated fetchUserData */

  async function fetchUserData(force = false) {
    try {
      console.log("fetching user data...");

      let currentToken = token;
      if (!currentToken) {
        currentToken =
          (await AsyncStorage.getItem("token"));;
        setToken(currentToken);
      }

      if (loading) return console.log("already loading....");
      if (user && !force) return console.log("user already exists...");

      setLoading(true);

      const res = await api.get("/Me", {
        headers: {
          "x-access-token": `${currentToken}`,
        },
      });

      const fetchedUser = res.data?.[0];
      if (fetchedUser) {
        dispatch(setUser(fetchedUser));
        await saveToStorage(fetchedUser, currentToken);
        console.log("✅ user fetched & saved!");
        return fetchedUser;
      }
    } catch (err) {
      console.error("❌ Error fetching user data:", getErrorMessage(err), err);
    } finally {
      setLoading(false);
    }
  }

  // On mount: load cached user first, then refresh from server
  useEffect(() => {
    (async () => {
      await loadFromStorage();
      // await fetchUserData(true); // refresh from server
    })();
  }, []);
  return { user, loading,  token };
}









export const mapUserDataToBloomzonLiveUser = (stateData: any) => {
  const {
    id,
    email,
    first_name,
    last_name,
    phone,
    picture,
    city_id,
  } = stateData;

  return {
    id,
    name: `${first_name || ''} ${last_name || ''}`.trim(),
    email: email || '',
    phone: phone || '',
    address: null,
    city: city_id ? String(city_id) : null,
    country: null,
    postal_code: null,
    avatar: picture || null,
    balance: 0,
    banned: 0,
    is_fast_food_grocery: 0,
    is_manufacturer: 0,
    is_professional: 0,
    is_rider: 0,
    loggedIN: 1,
    user_type: null,

    // Auth / verification
    password: '',
    email_verified_at: null,
    verification_code: null,
    new_email_verificiation_code: null,
    remember_token: null,

    // Referral / subscription
    referral_code: null,
    referred_by: null,
    subscription: null,
    customer_package_id: null,
    remaining_uploads: 0,
    contract_term: null,
    provider_id: null,

    // Coupons
    coupon_code: null,

    // Timestamps
    created_at: new Date().toISOString(),
    updated_at: null,
  };
};
