import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { token } from '../../../configs/auth/token';
import { api } from '../../../configs/api';

import * as Location from 'expo-location';
import { Alert } from 'react-native';

export interface Country {
  id: number;          // Unique identifier
  code: string;        // Country code
  image: string;       // Image URL (can be empty)
  label: string;       // Display label
  name: string;        // Country name
  value: string;       // Country value
    created_at: string;
  currency_id: number;
  flag: string;
  iso2: string;
  iso3: string;
  region_id: number;
  status: number;
  updated_at: string;
}

const LOCAL_STORAGE_KEY = 'countries_list';

const useCountries = (url?: string) => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
const [location ,setLocation]=useState<any>('');

const [countryName, setCountryName] = useState<string | null>(null);

  async function getCurrentLocation() {
    // Request permissions to access location
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.log("Permission not granted");
      return;
    }

    try {
      // Get the current position (latitude and longitude)
      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      // Perform reverse geocoding to get address details
      let reverseGeocode = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      // console.log(reverseGeocode);

      if (reverseGeocode?.length > 0) {
        const country = reverseGeocode[0]?.country || 'Unknown';
        // console.log("country name got:",country)
        setCountryName(country);
        return country
      }
    } catch (error) {
      console.error("Error getting location or reverse geocoding:", error);
    }
  }


  // Function to fetch fresh data
  const fetchCountries = async () => {
    try {
    
      const response = await api.get('/source-by-region/Countries', {
        method: 'GET',
        headers: {
          'x-access-token':await AsyncStorage.getItem('token')|| token,
          'Content-Type': 'application/json',
        },
      });
      let l:any;
      if(!location)l=await getCurrentLocation()
        const result=response?.data?.result?.filter((e:Country)=>!e.name?.toLowerCase().includes(l?.toLowerCase()));
      const userCountry=response?.data?.result?.filter((e:Country)=>e?.name?.toLowerCase().includes(l?.toLowerCase()))
      
      const priorityCountries = [
        "China",
        "United States",
        "United Kingdom",
        "Mexico",
        "Japan",
        "Vietnam",
        "Nigeria",
        "Qatar",
        "Spain",
        "Italy"
      ];
      
      // const sortedCountries = result.sort((a: Country, b: Country) =>
      //   a.name.localeCompare(b.name)
      // )
      const sortedCountries = result.sort((a: Country, b: Country) => {
        const aPriority = priorityCountries.indexOf(a.name);
        const bPriority = priorityCountries.indexOf(b.name);
      
        // If both countries are in the priority list, sort by priority order
        if (aPriority !== -1 && bPriority !== -1) {
          return aPriority - bPriority;
        }
      
        // If only one country is in the priority list, it comes first
        if (aPriority !== -1) return -1;
        if (bPriority !== -1) return 1;
      
        // Otherwise, sort alphabetically by name
        return a?.name?.localeCompare(b.name);
      });

// console.log({userCountry,sortedCountries})
const perfectData=[{"code": "Global", "id": 238649, "image": "", "label": "Global", "name": "Global", "Global": "Global"},...userCountry,...sortedCountries].map((e)=>{
if(e.name=='Global')return e;
else return {...e,image:`https://flagsapi.com/${e?.code?.toUpperCase()||""}/flat/64.png`}
})
      // Save to AsyncStorage
      await AsyncStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(perfectData));
      setCountries(perfectData);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
      console.error(err.message || 'Something went wrong');
      console.log(err.response);
    } finally {
      setLoading(false);
    }
  };

  // Function to load cached data
  const loadCountries = async () => {
    try {
      const cachedData = await AsyncStorage.getItem(LOCAL_STORAGE_KEY);
      if (cachedData) {
        setCountries(JSON.parse(cachedData)); // Load from cache immediately
      }
      setLoading(false); // Stop loading
      fetchCountries(); // Fetch in the background
    } catch (err) {
      console.log(err);
      fetchCountries(); // Fallback to fetching if cache fails
    }
  };

  useEffect(() => {
    loadCountries();
  }, [url]);

  return { countries, loading, error, fetchCountries };
};

export default useCountries;
