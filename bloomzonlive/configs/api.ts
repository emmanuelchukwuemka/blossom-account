import axios from 'axios';
import * as SECURE_STORAGE from 'expo-secure-store';
export const environment:'production'|'local'|string=(()=>'local')();
export const forceLive=false;
export const serverAddress:string=process.env.NODE_ENV=="development" && !forceLive  ? 'http://10.170.137.112:3000/api' : 'https://bloomzonserver-1.onrender.com/api'//sometimes used to store images
export const api=axios.create({//192.168.209.9
    baseURL:serverAddress
});
api.defaults.headers.common['Authorization'] = process.env.AUTHORIZATION_TOKEN || '';//for app
//user login token is add to "x-access-token":"value";
export const bloomzonlive_url_base=process.env.NODE_ENV=="development" && !forceLive  ? 'http://10.170.137.112:3000/bloomzonlive' : 'https://bloomzonserver-1.onrender.com/bloomzonlive';

export const bloomzonlive_api=axios.create({
    baseURL:bloomzonlive_url_base
});
bloomzonlive_api.defaults.headers.common['Authorization'] ="Bearer "+SECURE_STORAGE.getItem('token') || process.env.AUTHORIZATION_TOKEN || '';//for app