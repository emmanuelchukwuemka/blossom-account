import React, { useEffect, useState } from 'react'
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import globStyle from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { Feather, MaterialIcons } from '@expo/vector-icons'
import RNDateTimePicker from '@react-native-community/datetimepicker'
import { blozomSearchState, setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice'
import { useDispatch, useSelector } from 'react-redux'
import moment from 'moment'
import { blozomTalentState, setCurrentListSelectorList, setSelectionHeading } from '../../../../redux/slices/bloomzonTalentSlice'
import { blozomRegistryState } from '../../../../redux/slices/giftRegistrySlice'
import { fireAfterStop } from 'bloomzonlive/logics/lib'
interface props{
    error?:string,
    name:string,
    placeholder:string,
    subName?:string,
    onTextChange:(text:string)=>void,
    optional?:boolean,
    type?:'textarea'|'date-selector' | 'state-selector' | 'text' | 'number' | undefined,
    value:string
}
const InputWithTitle:React.FC<props> = ({error,name,placeholder,subName="",onTextChange,optional,type='text',value}) => {
    const {bottomSheet}=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch);
    
    const {currentListSelectorValue}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent);
    const [txt,setTxt]=useState<string>(value);
    const {datePickerDefault,addressAutoCompleteData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);

    const [showDatePicker,setShowDatePicker]=useState<boolean>(false);
    const [selectedDate,setSelectedDate]=useState<string>('');
    const [selectionType,setSelectionType]=useState<"date" | "state" | undefined>()
    const today=new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const nextYear = new Date();
  nextYear.setFullYear(today.getFullYear() + 1);

  const dispatch=useDispatch();

  useEffect(()=>{
if(currentListSelectorValue){
if(selectionType=='date'){
    onTextChange(datePickerDefault||"")
}
else if(selectionType=='state'){
    console.log("state changes:",currentListSelectorValue);
    onTextChange(currentListSelectorValue.toString() as string)
}
}
  },[currentListSelectorValue,datePickerDefault]);

  useEffect(()=>{
if(datePickerDefault  && selectionType=='date'){
setSelectedDate(datePickerDefault);
onTextChange(datePickerDefault);
}
  },[datePickerDefault,selectionType])

  useEffect(()=>{
        //  console.log({addressAutoCompleteData},selectionType)
    if(selectionType=='state' && addressAutoCompleteData){
         console.log("state changes:",addressAutoCompleteData.state||(addressAutoCompleteData as any)?.description);
        onTextChange(addressAutoCompleteData.state||(addressAutoCompleteData as any)?.descriptio)
    }
    
      },[addressAutoCompleteData,selectionType]);


      useEffect(()=>{
if(!bottomSheet && selectionType=="state"){
    setSelectionType(undefined)
}
      },[bottomSheet])
  return (<>
    <View style={{width:"100%",maxWidth:"100%"}}>

<View style={[globStyle.flexItem,globStyle.alignCenter]}>
<Text style={{fontWeight:"bold"}}>{name}</Text>
  {!optional  &&<Text style={{fontWeight:"bold",color:Colors.red}}>*</Text>}
</View>
{subName ||error && <Text style={{color:error? Colors.red:value? Colors.gray:undefined,fontSize:12}}>{error?error:subName}</Text>}
    {type=='text' || type=='textarea' || type=="number" ?  <TextInput numberOfLines={type=='textarea'? 4:undefined} multiline={type=='textarea'} value={txt} keyboardType={type==="number"?'number-pad':undefined}  placeholder={placeholder} onChangeText={(text:string)=>{
        setTxt(text);
        fireAfterStop(()=>{
           onTextChange(text);
        },1000)
    }} style={[globStyle.input,error?{
        borderColor:Colors.red,
    
    }:{},type==='textarea' ? {height:100}:{},{minHeight:50}]} placeholderTextColor={Colors.gray}/>:type=='date-selector' ? <TouchableOpacity onPress={()=>{
        if(Platform.OS!="ios")setShowDatePicker(true) //test'
        else{
        dispatch(setBottomSheet(true))
        setSelectionType("date");
        dispatch(setBottomSheetComponent("date-picker-default"))
        }
        // setShowDatePicker(true)
    }} style={[globStyle.input,globStyle.flexItem,globStyle.flexBetween,{
        paddingVertical:10,
    }]}>
        <Text style={[{
            color:value? Colors.gray:"rgba(131, 130, 134, 0.8)",
            
        }]}>{selectedDate||value? moment( selectedDate||value).format("DD/MM/YYYY ") :name}</Text>
        <MaterialIcons size={20} name="date-range"/>
    </TouchableOpacity>: type=='state-selector'? 

<TouchableOpacity onPress={()=>{
        setSelectionType(()=>"state")
        
 dispatch(setBottomSheetComponent('auto-complete-address'))
    dispatch(setBottomSheet(true));
 setTimeout(()=>{

 },2000)


    }} style={[globStyle.input,globStyle.flexItem,globStyle.flexBetween,{
        paddingVertical:10,
    }]}>
        <Text style={[{
            color:value? Colors.gray:"rgba(131, 130, 134, 0.8)"
        }]}>{value||name}</Text>
        <Feather size={20} name="chevron-down"/>
    </TouchableOpacity>
    



    :<></>}
        
    </View>
    {showDatePicker && Platform.OS!='ios' && <RNDateTimePicker
        textColor={Colors.color2}
        style={{width:"100%",height:"80%",borderRadius:1}}
        onChange={(event, selectedDate) => {
            if(selectedDate){
            const isoDate = new Date(selectedDate).toISOString();
         setSelectedDate(isoDate)
         setShowDatePicker(false)
         onTextChange(isoDate);
            }
        }}
        minimumDate={today}
        mode="date"
      //   value={tomorrow}
  value={selectedDate ? new Date(selectedDate): tomorrow}
  
        maximumDate={nextYear}
      />}
    </>
  )
}


const styles=StyleSheet.create({
    
})
export default InputWithTitle