import React from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";

const Toastify = () => {
    return (
      <View style={{zIndex: 9999999, backgroundColor: 'white'}}><Toast /></View>
    )
};

export default Toastify;