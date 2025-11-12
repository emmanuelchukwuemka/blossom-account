<<<<<<< HEAD
const API = {
BASE_URL:"https://api-bloomzon-com-zopp.onrender.com",
//BASE_URL:"http://localhost:3000",  // my own api for local testing
=======
import { Platform } from "react-native";
>>>>>>> with-cart

const API = {
  //BASE_URL: "https://api-bloomzon-com-zopp.onrender.com",
  //BASE_URL: "http://localhost:8080", // my own api for local testing
  BASE_URL:
    Platform.OS === "ios" ? "http://localhost:8080" : "http://10.0.2.2:8080",
};

export default API;
