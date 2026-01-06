import React, { useState } from 'react'
import { Alert, Text, View } from 'react-native'
import { CreditCardInput, LiteCreditCardInput } from "react-native-credit-card-input";
import { screenPadding, width } from '../../../glob/style';
import { BR } from '../../../utils/height';
import BottomNavHeading from '../../../utils/bottomNavHeading';
import MyButton from '../../../utils/button';
import { Colors } from '../../../constants/Colors';
import { useDispatch, useSelector } from 'react-redux';
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice';
import { parse } from '../../../logics/date';
import { setBottomSheet } from '../../../redux/slices/blozomSearchSlice';
import { router } from 'expo-router';

const CollectCardDetails = () => {
    const [status,setStatus]=useState<"Processing" |"Transaction in progress" | "Transaction Successful" | null>()
    const {currentRegistryData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
const dispatch=useDispatch()
    const pay=async ()=>{
        try{
            //sumulation of payment please add payment logic here
setStatus("Processing")
const message=parse(currentRegistryData?.thankYouMessage)

setTimeout(() => {
    console.log("timeout 1")
    setStatus("Transaction in progress")
    setTimeout(() => {
    console.log("timeout 2")
        setStatus("Transaction Successful")
        setTimeout(() => {
    console.log("timeout 3")
    // Alert.alert(message?.title,message?.message)
Alert.alert(message?.title||"Operation successful",message?.message)

dispatch(setBottomSheet(false));

    router.back();
        }, 2000);
    }, 3000);
}, 3000);
        }
        catch(err:any){

        }
        finally{

        }
    }
  return (
    <View style={{padding:screenPadding,height:300}}>
<BottomNavHeading text={<Text style={{width:width/2}}>{"Enter your Credit Card Information to proceed"}</Text>}></BottomNavHeading>

<CreditCardInput onChange={(form:any)=>{
console.log(form.number);
}}/>
<BR height={20}/>
<MyButton onPress={()=>pay()} style={{
    backgroundColor:status  ?Colors.lightGray:Colors.yellow,

}}><Text style={{color:Colors.white,fontWeight:"bold"}}>{status||"Continue to payment"}</Text></MyButton>
<BR height={300}/>
    </View>
  )
}

export default CollectCardDetails