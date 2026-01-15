import React, { useEffect, useState } from 'react'
import globStyle, { screenPadding } from '../../../glob/style'
import { Alert, Text, View } from 'react-native'
import { BR } from '../../../utils/height'
import InputWithTitle from '../Create-Registry/steps/inputWithTitle'
import MyButton from '../../../utils/button'
import { Colors } from '../../../constants/Colors'
import { blozomRegistryState, setCurrentRegistryData } from '../../../redux/slices/giftRegistrySlice'
import { useDispatch, useSelector } from 'react-redux'
import { Chip } from 'react-native-elements'
import { api } from '../../../configs/api'
import { convertObjectValuesToString, getErrorMessage, parseJSONStringValues } from '../../../logics/date'
import Spinner from 'util/custom/Spinner';
import { registry } from '../registery.interface'

const CreateGiftTag = () => {
    const [name,setName]=useState<string>('');
    const [tags,setTags]=useState<string[]>([]);
    const [saved,setSaved]=useState<boolean>(true);
    const {shoppingUserType,currentRegistryData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
    useEffect(()=>{
        setTags(currentRegistryData?.tags||[]);
    },[currentRegistryData]);
useEffect(()=>{
if(tags?.length !=currentRegistryData?.tags?.length){
    // console.log(tags.length,currentRegistryData?.tags.length);
    setSaved(false)
}
},[tags,currentRegistryData?.tags])

const dispatch=useDispatch();
const [loading,setLoading]=useState<boolean>(false)
    const saveChanges=async ()=>{
        if(saved)return
try {
    setLoading(true)
    const data= {...(currentRegistryData||{}),tags};
    const res=await api.put("/update-registry/"+currentRegistryData?.id||"",{
        ...data,
       deliveryAddress: JSON.stringify(data.deliveryAddress)
    })
    Alert.alert("Success","Changes saved successfully")
    dispatch(setCurrentRegistryData(currentRegistryData ?{...currentRegistryData,tags}:null));
    setSaved(true)
} catch (error:any) {
    console.log(error);
    Alert.alert("Error",getErrorMessage(error))
}
finally{
    setLoading(false)
}
    }
  return (
    <View style={{
        padding:screenPadding
    }}>
<Text style={{fontWeight:"bold"}}>Create gift tags</Text>
<Text>
    Gift tags group items on your list. Make it easy for guests to  fid a gift, create tags to group items howevre you choose, name,room,item type,color etc.
</Text>
<BR height={10}/>
<InputWithTitle value={name} placeholder='Enter a name' name='Enter a gift tag name' onTextChange={(text)=>{
setName(text);
}}/>
<BR height={10}/>
<MyButton onPress={()=>{
    if(!name)return
    setTags([...tags,name]);
    setName("")
}} style={{backgroundColor:name? Colors.yellow:Colors.lightGray}}>
    <Text style={{fontWeight:"bold"}}>Create a gift tag</Text>
</MyButton>
<BR height={10}/>
<Text style={{fontWeight:"bold",fontSize:15}}>Your gift tags</Text>
<View style={{backgroundColor:Colors.lighterGray,borderRadius:10,padding:10}}>
    <Text>
    Gift tags can be seen by everyone viewing your gift list
    </Text>
<View style={[globStyle.flexItem,{gap:5,paddingVertical:10,flexWrap:"wrap"}]}>
{tags.map((e,index:number)=>{
    return <Chip
    style={{backgroundColor:Colors.color2}}
    title={e}
    key={index+""+Date.now()}
    icon={{
        name: "close",
        type: "font-awesome",
        size: 20,
        color: "white",
        onPress:()=>{
            console.log("close item pressed")
            setTags(tags.filter((item)=>item!=e));
        }
        }}
    
        iconRight
/>
})}
        </View>


        <Text style={{fontStyle:"italic",fontSize:12}}>Don't forget to save changes </Text>
</View>
<BR height={10}/>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexCenter]}>
    <MyButton onPress={saveChanges} style={{borderRadius:30,backgroundColor:(saved || loading)  ? Colors.gray:Colors.color2}}><Text style={{color:Colors.white,fontWeight:"bold"}}>{loading ? <>Processing <Spinner size={18}/></>:saved ? "Changes Saved":"Save Changes"}</Text></MyButton>
</View>
<BR height={10}/>

    </View>
  )
}

export default CreateGiftTag