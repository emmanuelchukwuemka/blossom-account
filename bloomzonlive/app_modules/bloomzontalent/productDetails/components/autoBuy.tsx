import React, { useEffect, useState } from 'react'
import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import globStyle, { height, screenPadding } from '../../../../glob/style'
import { BR } from '../../../../utils/height'
import { Colors } from '../../../../constants/Colors'
import { Feather } from '@expo/vector-icons'
import { blozomTalentState, setCurrentListSelectorList, setSelectionHeading, setUpAutoBuyData } from '../../../../redux/slices/bloomzonTalentSlice'
import { useDispatch, useSelector } from 'react-redux'
import { setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice'
import RNDateTimePicker from "@react-native-community/datetimepicker"
import MyButton from '../../../../utils/button'
import Spinner from 'util/custom/Spinner';
import { api } from '../../../../configs/api'
import moment from 'moment'
import { auto_buyProps_frm_Server } from '../interface'
import { getCurrentDateString } from '../../../../logics/lib'
import AsyncStorage from '@react-native-async-storage/async-storage'
import useUser from '../../../blozomSearch/Hooks/useUser'
import SheetIos from '../../../blozomSearch/CountryProductsView/SheetIos'


export interface AutoBuyProps{
    Quantity:number,
    DeliverDate:string,
    DeliveryFrequency:string,
    SetupAt:string,
    updatedAt:string
} 
const AutoBuy = () => {
    const {autoBuyData,currentListSelectorValue}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent);
    const dispatch=useDispatch()
    const user = useUser();
const [selectedType,setSelectionType]=useState<"quantity"|"month">()

    useEffect(()=>{
        if(selectedType=="quantity" && !isNaN(Number(currentListSelectorValue))){
dispatch(setUpAutoBuyData({
    DeliverDate:autoBuyData?.DeliverDate || "",
    DeliveryFrequency:autoBuyData?.DeliveryFrequency || "",
    SetupAt:autoBuyData?.SetupAt || "",
    updatedAt:autoBuyData?.updatedAt || "",
    Quantity:Number(currentListSelectorValue)|| autoBuyData?.Quantity||0 
}))
        }
        else if(selectedType==="month"){
            dispatch(setUpAutoBuyData({
                DeliverDate:autoBuyData?.DeliverDate || "",
                DeliveryFrequency: currentListSelectorValue?.toString() || autoBuyData?.DeliveryFrequency || "",
                SetupAt:autoBuyData?.SetupAt || new Date().toISOString(),
                updatedAt:autoBuyData?.updatedAt || new Date().toISOString(),
                Quantity:autoBuyData?.Quantity||0 
            }))
        }
    },[currentListSelectorValue])

    const [submitting,setSubmitting]=useState<boolean>(false);
    const [success,setSuccess]=useState<boolean>(false);
    const submit=async ()=>{
        if(submitting)return 
        try{
            if(!user.user)return 
setSubmitting(true);
const productId = (await AsyncStorage.getItem("productId"))||"";
const storeId = (await AsyncStorage.getItem("storeId"))||"";
const data:auto_buyProps_frm_Server={
    DeliverDate:autoBuyData?.DeliverDate || "",
    DeliveryFrequency: currentListSelectorValue?.toString() || autoBuyData?.DeliveryFrequency || "",
    Quantity:autoBuyData?.Quantity||0,
    id:0, 
    createdAt:getCurrentDateString(), 
    productId, 
    buyerId:user.user.id.toString(), 
    storeId,
}
console.log({data})
const res=await api.post("/AutoBuy",data);
if(res.data?.success){
setSuccess(true);
setTimeout(() => {
    setSuccess(false)
}, 4000);
}
        }
        catch(err:any){
            console.log(err);
            Alert.alert("Error on Saving Auto Buy:",`Server response with : ${err?.message}`||"Something went wrong")
        }
        finally{
            setSubmitting(false)
        }
    }


    const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const nextYear = new Date();
  nextYear.setFullYear(today.getFullYear() + 1);

  const [showDatePicker,setShowDatePicker]=useState<boolean>(false);
  return (<>
  {Platform.OS=='ios' && <SheetIos/>} 

    <View style={{padding:screenPadding,backgroundColor:"white",minHeight:height}}>
{/* <Text style={{fontWeight:"bold",fontSize:16}}>Setup Auto Buy</Text> */}
<BR height={14} />
<Text style={{fontSize:14,maxWidth:"97%"}}>
    Auto buy ensure you receive your favorites products at regular intervals without the need to reorder.
    Your selected item will be automatically purchased  based on your preference.
</Text>
<BR height={20}/>
<View style={{padding:1}}>
<Text style={[styles.inputText]}>Quantity</Text>
<TouchableOpacity onPress={()=>{
    dispatch(setBottomSheetComponent('select-quantity'))
    dispatch(setCurrentListSelectorList("dsadsdsadsadasdsaddsfdsfdsassdsadasdfasff".split("").map((e,i)=>i+1)))
    dispatch(setSelectionHeading("Select (Auto Buy) Quantity"))
    dispatch(setBottomSheet(true));
    setTimeout(() => {
        setSelectionType("quantity")
    }, 0);
}} style={[styles.input,globStyle.alignCenter,globStyle.flexItem,globStyle.flexBetween]}>
<Text style={[styles.placeholder]}>{autoBuyData?.Quantity || "Select Quantity"}</Text>
    <Feather size={13} name="chevron-down"/>
</TouchableOpacity>
</View>
<BR height={10}/>

<View style={{padding:1}}>
<Text style={[styles.inputText]}>Delivery Date</Text>


<TouchableOpacity onPress={()=>{
if(Platform.OS!="ios")setShowDatePicker(true) //test'
else{
dispatch(setBottomSheet(true))
dispatch(setBottomSheetComponent("date-picker"))
}
}} style={[styles.input,globStyle.alignCenter,globStyle.flexItem,globStyle.flexBetween]}>
<Text style={[styles.placeholder]}>{autoBuyData?.DeliverDate ? moment(autoBuyData?.DeliverDate).format("DD/MM/YYYY"): "Select Delivery Date"}</Text>

    <Feather size={13} name="chevron-down"/>
</TouchableOpacity>

</View>
<BR height={10}/>

<View style={{padding:1}}>
<Text style={[styles.inputText]}>Delivery Frequency</Text>
<TouchableOpacity onPress={()=>{
    dispatch(setBottomSheetComponent('select-quantity'))
    dispatch(setCurrentListSelectorList(["1 week","2 weeks","3 weeks","1 month","2 months","3 months","4 months","5 months","6 months"]))
    dispatch(setSelectionHeading("Select Delivery Frequency"))
    dispatch(setBottomSheet(true));
    setTimeout(() => {
        setSelectionType("month")
    }, 0);

}} style={[styles.input,globStyle.alignCenter,globStyle.flexItem,globStyle.flexBetween]}>
<Text style={[styles.placeholder]}>{autoBuyData?.DeliveryFrequency ? autoBuyData.DeliveryFrequency:"Select Frequency"}</Text>
    <Feather size={13} name="chevron-down"/>
</TouchableOpacity>
</View>
{showDatePicker && Platform.OS!='ios' && <RNDateTimePicker
      textColor={Colors.color2}
      style={{width:"100%",height:"80%",borderRadius:1}}
      onChange={(event, selectedDate) => {
        if (selectedDate) {
          const isoDate = new Date(selectedDate).toISOString();

          dispatch(setUpAutoBuyData({
            DeliverDate:isoDate || autoBuyData?.DeliverDate || "",
            DeliveryFrequency:autoBuyData?.DeliveryFrequency || "",
            SetupAt:autoBuyData?.SetupAt || "",
            updatedAt:autoBuyData?.updatedAt || "",
            Quantity:Number(currentListSelectorValue||0) || autoBuyData?.Quantity||0 
        }))

          // Perform additional logic if needed, like updating state
        }
        setShowDatePicker(false); // Close the date picker after selection
      }}
      minimumDate={today}
      mode="date"
    //   value={tomorrow}
value={autoBuyData?.DeliverDate ?new Date(autoBuyData.DeliverDate): tomorrow}

      maximumDate={nextYear}
    />}
    <BR height={50}/>
    <MyButton style={{backgroundColor:success ? Colors.green:Colors.yellow}} onPress={()=>{
submit()
    }}>{success ? <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexCenter]}><Text>Saved Successfully </Text><Feather name="check-circle"/> </View>:(submitting? <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexCenter]}><Text style={{color:"white"}}>Saving </Text> <Spinner size={"20px"} color="white"/> </View>:<Text style={{color:"white"}}>Set Up Now</Text>)}</MyButton>
        </View>
        </>
  )
}

const styles=StyleSheet.create({
    input:{
width:"100%",
padding:14,
borderRadius:2,
borderColor:Colors.lightGray,
borderWidth:1
    },
    inputText:{
color:Colors.gray,
fontWeight:"700",
paddingBottom:5
    },
    placeholder:{
        color:Colors.gray,

        fontSize:16
    }
})

export default AutoBuy