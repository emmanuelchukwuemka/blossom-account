import axios from 'axios';
import { Platform } from 'react-native';

// Conditional import for expo-secure-store to support web
let SECURE_STORAGE: any = null;

if (Platform.OS !== 'web') {
  try {
    SECURE_STORAGE = require('expo-secure-store');
  } catch (error) {
    console.warn('expo-secure-store not available:', error);
  }
}

export const environment:'production'|'local'|string=(()=>'local')();
export const forceLive=false
export const serverAddress:string=process.env.NODE_ENV=="development" && !forceLive  ? 'http://10.240.64.112:3000/api' : 'https://bloomzonserver-1.onrender.com/api'//sometimes used to store images
export const api=axios.create({//192.168.209.9
    baseURL:serverAddress
});
api.defaults.headers.common['Authorization'] = process.env.AUTHORIZATION_TOKEN || '';//for app
//user login token is add to "x-access-token":"value";
export const bloomzonlive_url_base=process.env.NODE_ENV=="development" && !forceLive  ? 'http://10.240.64.112:3000/bloomzonlive' : 'https://bloomzonserver-1.onrender.com/bloomzonlive';

export const bloomzonlive_api=axios.create({
    baseURL:bloomzonlive_url_base
});

// Get token from secure storage or fallback to environment variable
const getToken = () => {
  if (SECURE_STORAGE && SECURE_STORAGE.getItem) {
    return SECURE_STORAGE.getItem('token');
  }
  return process.env.AUTHORIZATION_TOKEN || '';
};

bloomzonlive_api.defaults.headers.common['Authorization'] = "Bearer " + getToken();//for app
