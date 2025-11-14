import { Platform } from "react-native";

const API = {
  //BASE_URL: "https://api-bloomzon-com-zopp.onrender.com"
  BASE_URL:
    Platform.OS === "ios" ? "http://localhost:3000" : "http://10.0.2.2:3000",
};

export default API;
