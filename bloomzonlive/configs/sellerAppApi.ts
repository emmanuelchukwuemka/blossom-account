import axios from 'axios';
import { forceLive } from './api';
export const environment:'production'|'local'|string=(()=>'local')();
export const serverAddress:string='https://blosom-tv-server.onrender.com'
export const api=axios.create({//192.168.209.9
    baseURL:serverAddress
});
api.defaults.headers.common['Authorization'] = process.env.AUTHORIZATION_TOKEN || '';//for app
//user login token is add to "x-access-token":"value";
export const bloomzonSellerAppServerUrl=process.env.NODE_ENV=="production" || forceLive || true? "https://bloomzon-seller-server.onrender.com":"http://192.168.0.2:3001"

export const bloomzonSellerAppApi=axios.create({
    baseURL:bloomzonSellerAppServerUrl
});
bloomzonSellerAppApi.defaults.headers.common['x-access-token'] = process.env.AUTHORIZATION_TOKEN || '';//for app