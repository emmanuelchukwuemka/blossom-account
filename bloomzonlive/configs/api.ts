import axios from 'axios';
export const environment:'production'|'local'|string=(()=>'local')();
export const serverAddress:string='https://bloomzonserver-1.onrender.com'//sometimes used to store images
export const api=axios.create({//192.168.209.9
    baseURL:serverAddress
});
export const forceLive=true
api.defaults.headers.common['Authorization'] = process.env.AUTHORIZATION_TOKEN || '';//for app
//user login token is add to "x-access-token":"value";
export const bloomzonlive_url_base=process.env.NODE_ENV=="development" != forceLive  ? 'http://192.168.0.2:5500/bloomzonlive' : 'https://bloomzonserver-1.onrender.com/api/bloomzonlive';

export const bloomzonlive_api=axios.create({
    baseURL:bloomzonlive_url_base
});
bloomzonlive_api.defaults.headers.common['x-access-token'] = process.env.AUTHORIZATION_TOKEN || '';//for app