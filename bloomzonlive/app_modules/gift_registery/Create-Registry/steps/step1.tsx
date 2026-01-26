import React, { useEffect, useMemo, useState } from 'react'
import { Alert, StyleSheet, Text, View } from 'react-native'
import { BR } from '../../../../utils/height'
import globStyle, { screenPadding } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import InputWithTitle from './inputWithTitle'
import MyButton from '../../../../utils/button'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentStepIndex, setRegistryFormData } from '../../../../redux/slices/giftRegistrySlice'
import { registry } from '../../registery.interface'
import useUser from 'bloomzonlive/hooks/useUser'
import { CommonUser } from 'bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice'
interface props{
  editabledata?:registry,
  onEditChange?:(registryData:registry)=>void
}
const Step1:React.FC<props>= ({editabledata,onEditChange}) => {
  const dispatch=useDispatch();
  const {user}=useUser();
  const {currentStepIndex}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry) 
  const [collectedData,setCollectedData]=useState<registry>(editabledata? {...editabledata}:{
    ownerId:(user as CommonUser).id.toString(),
      firstAndLastName:user?.first_name + " "+user?.last_name,
        name:'',
        date:'',
        tags:[],
        city:'',
        state:'',
        deliveryAddress:'',
        shareMyAddressWithSellers:false,
        letAdditionalGiftNotInMyList:false,
        showWhatPeopleHavePurchasedForMe:false,
        listVisibility:"public",
        createdAt:"",
        updatedAt:"",
        selectedGiftsProducts:[],
        giftPurchasedForMe:[],
        giftCardFunds:[],
        thankYouMessage:{title:"",message:""},
        category:{id:"",image:"",name:""},
        backgroundImageUrl:""
  }
  )

  // useEffect(()=>{
// console.log(editabledata?.firstAndLastName)
// if(editabledata)setCollectedData({...editabledata})
  // },[editabledata])
  const validateField = (field: string, value: string) => {

    switch (field) {
      case "firstAndLastName":
        if (!value) return "First and last name is required.";
        if (value.length <= 5) return "Name must be at least 6 characters long.";
        if (value.split(" ").length < 2) return "Please enter both your first and last name.";
        break;
  
      case "name":
        if (!value) return "Gift List Name is required.";
        if (value.length < 3) return "Gift List Name must be at least 3 characters long.";
        break;
  
      case "date":
        if (!value || value.length < 3) return "Celebration date is required.";
     
        break;
  
      case "city":
        if (value && value.length < 2) return "City name must be at least 2 characters long.";
        break;
  
      case "state":
        if (!value) return "State is required.";
        break;
  
      default:
        return "";
    }
    return "";
  };
  
  const inputs = useMemo(() => {
    return [
      {
        name: "firstAndLastName",
        title: "Your first and last name ",
        subName: "Gifters will use this to search for your Gift List",
        placeholder: "First and last name",
        error: validateField("firstAndLastName", editabledata?.firstAndLastName||collectedData.firstAndLastName),
        type: "text",
        value: editabledata?.firstAndLastName||collectedData.firstAndLastName,
        onChange: (text: string) => {
          collectedData.firstAndLastName = text;
          onEditChange?  onEditChange({...collectedData}):setCollectedData({ ...collectedData });
        },
      },
      {
        name: "name",
        title: "Name your Gift List ",
        subName: "",
        error: validateField("name", editabledata?.name||collectedData.name),
        placeholder: "Enter Gift List Name",
        value:editabledata?.name|| collectedData.name,
        type: "text",
        onChange: (text: string) => {
          collectedData.name = text;
          onEditChange?  onEditChange({...collectedData}):setCollectedData({ ...collectedData });

        },
      },
      {
        name: "date",
        title: "When are you celebrating? ",
        subName: "Don’t know your date yet? Please put an estimated date.",
        placeholder: "MM/DD/YYYY",
        error: validateField("date", editabledata?.date||collectedData.date),
        value: editabledata?.date||collectedData.date,
        type: "date-selector",
        onChange: (text: string) => {
          collectedData.date = text;
          onEditChange?  onEditChange({...collectedData}):setCollectedData({ ...collectedData });

        },
      },
      {
        name: "city",
        title: "Where are you celebrating?",
        subName: "",
        placeholder: "City (Optional)",
        error: validateField("city",editabledata?.city|| collectedData.city),
        value: editabledata?.city||collectedData.city,
        type: "text",
        onChange: (text: string) => {
          collectedData.city = text;
          onEditChange?  onEditChange({...collectedData}):setCollectedData({ ...collectedData });

        },
      },
      {
        name: "state",
        title: "State",
        subName: "",
        error: validateField("state",editabledata?.state|| collectedData.state),
        placeholder: "State",
        value: editabledata?.state||collectedData.state,
        type: "state-selector",
        onChange: (text: string) => {
          console.log({text})
          collectedData.state = text;
          onEditChange?  onEditChange({...collectedData}):setCollectedData({ ...collectedData });
        },
      },
    ];
  }, [collectedData,editabledata]);

  const validateAll = (): boolean => {
    const errors = {
      firstAndLastName: validateField("firstAndLastName", editabledata?.firstAndLastName||collectedData.firstAndLastName),
      name: validateField("name", editabledata?.name||collectedData.name),
      date: validateField("date", editabledata?.date|| collectedData.date),
      city: validateField("city", editabledata?.city||collectedData.city),
      state: validateField("state",editabledata?.state|| collectedData.state),
    };
  
    console.log(errors);

    // Check if any of the errors is not null or undefined
    const hasErrors = Object.values(errors).some((error) => error !== null && error !== "");


    return !hasErrors; // Return true if no errors, false otherwise
  };
  
  return (
    <View style={{padding:screenPadding}}>
      <BR height={10}/>
<Text style={{fontWeight:"bold",fontSize:14}}>Please provide information to help guests find your list in search results</Text>
<BR height={5}/>
<View style={[globStyle.flexItem,globStyle.alignCenter]}>
  <Text style={{fontWeight:"bold",color:Colors.red}}>*</Text>
  <Text>Indicates required fields</Text>
</View>
<BR height={10}/>
{inputs.map((input) => (
  <>
  <InputWithTitle
    key={input.name+""+Date.now()}
    name={input.title}
    type={input.type as 'text'}
    error={input.error}//if value in collectedData is empty
    subName={input.subName}
    value={input.value}
    placeholder={input.placeholder}
    onTextChange={(text) => {
      // console.log(`${input.name}:`, text);
      input.onChange(text);
    }}
  />
  <BR height={10}/>
  </>
))}
<BR height={10}/>

{!editabledata &&<View style={[globStyle.flexItem,globStyle.flexBetween]}>
  <MyButton onPress={()=>{
    // dispatch(setCurrentStepIndex((currentStepIndex||0)-1))
  }} style={{backgroundColor:Colors.lightGray}}><Text style={{color:Colors.gray}}>Back</Text></MyButton>
  <MyButton onPress={()=>{
    if(validateAll()){
  dispatch(setCurrentStepIndex((currentStepIndex||0)+1))
  dispatch(setRegistryFormData({...collectedData}));
    }
    else{
    
      Alert.alert("Incomplete Form Submission","Please ensure all required fields are completed before proceeding.")
    }
    console.log(collectedData)
  }} style={{backgroundColor:Colors.yellow}}><Text style={{color:Colors.white}}>Next</Text></MyButton>
</View>}
    </View>
  )
}


const styles=StyleSheet.create({

})
export default Step1