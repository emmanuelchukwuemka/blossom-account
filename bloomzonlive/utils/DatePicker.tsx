import React, { useState } from "react";
import { StyleSheet, View, Text, TouchableOpacity, Platform } from "react-native";
import RNDateTimePicker from "@react-native-community/datetimepicker"
import globStyle from "../glob/style";
import { useDispatch, useSelector } from "react-redux";
import { blozomTalentState, setUpAutoBuyData } from "../redux/slices/bloomzonTalentSlice";
import MyButton from "./button";
import { current } from "@reduxjs/toolkit";
import { Colors } from "../constants/Colors";
import { setBottomSheet } from "../redux/slices/blozomSearchSlice";

const DatePickerComponent = () => {
  const {autoBuyData}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent);
  const dispatch=useDispatch();
  const [currentDate,setCurrentDate]=useState<string>("");
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    const onChange = (event:any, selectedDate:any) => {
        if (event.type === "set") {
          const currentDate = selectedDate
          // console.log(currentDate);
          setCurrentDate(currentDate);
        } else {
        
        }
      };
return <><View style={[globStyle.flexItem,globStyle.flexCenter]}><RNDateTimePicker
testID="dateTimePicker"
value={autoBuyData?.DeliverDate ?new Date(autoBuyData.DeliverDate): tomorrow}
textColor="black"
style={{width:"100%"}}
mode="datetime" // Choose 'date', 'time', or 'datetime'
// is24Hour={true}
display={Platform.OS === "ios" ? "spinner" : "default"} // iOS spinner style
onChange={onChange}
/>   
</View>
<View style={[globStyle.flexItem,globStyle.flexCenter]}>
<MyButton style={{backgroundColor:Colors.color2}} onPress={()=>{
   dispatch(setUpAutoBuyData({
    DeliverDate:currentDate||autoBuyData?.DeliverDate || "",
    DeliveryFrequency:autoBuyData?.DeliveryFrequency || "",
    SetupAt:autoBuyData?.SetupAt || "",
    updatedAt:autoBuyData?.updatedAt || "",
    Quantity: autoBuyData?.Quantity||0 
}))
dispatch(setBottomSheet(false));
}
}><Text>SET {currentDate.toString()}</Text> </MyButton>
</View>
</>
};
export default DatePickerComponent