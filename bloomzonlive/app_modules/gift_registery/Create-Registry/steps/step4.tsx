import React, { useCallback, useState } from 'react'
import { Text, TouchableHighlight, View } from 'react-native'
import globStyle, { screenPadding } from '../../../../glob/style'
import CheckBox from '../../../../utils/CheckBox'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentStepIndex, setRegistryFormData } from '../../../../redux/slices/giftRegistrySlice'
import { Colors } from '../../../../constants/Colors'
import RadioBox from '../../../../utils/RadioBox'
import { BR } from '../../../../utils/height'
import MyButton from '../../../../utils/button'
import validateRegistryForm from './validateRegistryForm'
import { Spinner, useToast } from 'native-base'
import createRegistry_submit_to_server from './create'
import AsyncStorage from '@react-native-async-storage/async-storage'
import useUser from '../../../blozomSearch/Hooks/useUser'
import { router, useFocusEffect } from 'expo-router'

interface props{
  editable?:boolean
}
const Step4:React.FC<props> = ({editable}) => {
  const dispatch=useDispatch()
  const {registryFormData,currentStepIndex,currentRegistryCategory}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
  const toast=useToast();
const [loading,setLoading]=useState<boolean>(false);
const {user,fetchUser}=useUser();


useFocusEffect(useCallback(()=>{
  console.log("call me",fetchUser)
},[]))

  const submit=useCallback(async ()=>{
     
if(loading)return console.log({loading})
setLoading(true);
try{
  // console.log(currentRegistryCategory?.image)
  // return setLoading(false);
  const savedUser = await AsyncStorage.getItem("user");

  const user=JSON.parse(savedUser||"{}")

const response=  await createRegistry_submit_to_server({...registryFormData,backgroundImageUrl:currentRegistryCategory?.image || "",ownerId:(user?.id||0)?.toString()});
// console.log({response.});
toast.show({
  title:"Success",
  description:response.message
})
await AsyncStorage.setItem("currentRegistryId",response.data.id.toString());
// navigation.navigate("ManageMyRegistry" as never);
router.push("/registry-screens/manage-my-registry" as never)
dispatch(setCurrentStepIndex(1))
}
catch(err:any){
  toast.show({
    title:err.message,
    description:"Something went wrong please try again"
  })
}
finally{
  setLoading(false);
}
  },[registryFormData])
  return (
     <View style={{padding:screenPadding}}>
      <BR height={10}/>
 <Text style={{fontWeight:"bold",fontSize:17}}>Your gift list privacy</Text>
 <Text style={{paddingVertical:5}}>
  Select who can see your gift list. if you change your mind, you can update preference in settings
 </Text>
<BR height={20}/>
<RadioBox onPress={()=>{
  
  dispatch(setRegistryFormData({...registryFormData,listVisibility:'public'}))
  
  
  }} checked={registryFormData.listVisibility==='public'} title={<Text style={{width:"60%"}} >
<Text style={{fontWeight:"bold"}}>Public. </Text>
<Text>Anyone can see this gift list</Text>
  </Text>}/>
<BR height={20}/>

<RadioBox onPress={()=>{
  
  dispatch(setRegistryFormData({...registryFormData,listVisibility:'shareable'}))
  
  
  }} checked={registryFormData.listVisibility==='shareable'} title={<Text style={{width:"60%"}} >
<Text style={{fontWeight:"bold"}}>Shareable.</Text>
<Text>Only people with a link can see this gift list, but it will not be searchable</Text>
  </Text>}/>
<BR height={20}/>

<RadioBox onPress={()=>{
  
  dispatch(setRegistryFormData({...registryFormData,listVisibility:'private'}))
  
  
  }} checked={registryFormData.listVisibility==='private'} title={<Text style={{width:"60%"}} >
<Text style={{fontWeight:"bold"}}>Private.</Text>
<Text>Only you can see this gift list</Text>
  </Text>}/>
  <BR height={20}/>

{!editable && <View style={[globStyle.flexItem,globStyle.flexBetween]}>
  <MyButton onPress={()=>{
    dispatch(setCurrentStepIndex((currentStepIndex||0)-1))
  }} style={{backgroundColor:Colors.lightGray}}><Text style={{color:Colors.gray}}>Back</Text></MyButton>
  <MyButton onPress={()=>{
const data=validateRegistryForm(registryFormData);
//if is empty  create
const errors:string[]=Object.values(data);
if(errors.filter((e)=>e!=="").length==0){
  submit();
}
else{
errors.forEach((e:string)=>{//show all errors in toast go
  toast.show({title:"Error",description:e})
})
dispatch(setCurrentStepIndex(1))
}
  }}  style={{backgroundColor:loading?Colors.lightGray:Colors.yellow}}><Text style={{color:Colors.white}}>{loading ? <Text style={{color:Colors.black}}>Please Wait <Spinner size={15} color={Colors.black}/></Text>:"Create"}</Text></MyButton>
</View>}
    </View>
  )
}

export default Step4