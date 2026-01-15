import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import InputWithTitle from '../../Create-Registry/steps/inputWithTitle';
import { Colors } from '../../../../constants/Colors';
import globStyle, { screenPadding, width } from '../../../../glob/style';
import { BR } from '../../../../utils/height';
import MyButton from '../../../../utils/button';
import Spinner from 'util/custom/Spinner';
import { useDispatch, useSelector } from 'react-redux';
import { blozomRegistryState, setCurrentRegistryData } from '../../../../redux/slices/giftRegistrySlice';
import { api } from '../../../../configs/api';
import { getErrorMessage } from '../../../../logics/date';
import { registry } from '../../registery.interface';

export interface ThankYouMessage {
  title: string;
  message: string;
}

const CreateThankYouMessage: React.FC = () => {
  const {currentRegistryData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);

  const [data, setData] = useState<ThankYouMessage>({
    title:currentRegistryData?.thankYouMessage.title||"",
    message:currentRegistryData?.thankYouMessage.message||""
  });

  const [errors, setErrors] = useState<{ title?: string; message?: string }>({});
const [loading,setLoading]=useState<boolean>(false);
  const validateForm = () => {
    let newErrors: { title?: string; message?: string } = {};
    
    if (!data.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!data.message.trim()) {
      newErrors.message = 'Message cannot be empty';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
const dispatch=useDispatch();
  const handleSubmit =async () => {
    if (validateForm()) {
      // console.log('Submitting:', data);
      // Submit data to the server here
      try{
        setLoading(true);
        const formData={
          ...currentRegistryData,
          thankYouMessage:{
    title:data.title||"",
    message:data.message||""
          }
         }
       const res=await api.put(`/registry-app/update-registry/${currentRegistryData?.id}`,formData)
       if(res.status===200){
        Alert.alert(`Thank you message ${currentRegistryData?.thankYouMessage?.title? " updated":"Created"} successfully`)
      dispatch(setCurrentRegistryData(formData as registry));
      }
       else{
        console.log("Something went wrong in creation",res.data);
       }
      }
      catch(err:any){
        Alert.alert("Error",getErrorMessage(err));
      }
      finally{
        setLoading(false)
      }
    }
  };
// console.log(currentRegistryData?.thankYouMessage)
  return (
    <View style={{ padding: screenPadding,width:width-(width/10)}}>
      <Text style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 16 }}>
        Create a Thank You Message
      </Text>
      <BR height={10} />
      
      <InputWithTitle
        value={data.title}
        onTextChange={(text) => setData({ ...data, title: text })}
        name="Title"
        placeholder="Enter title"
        error={errors.title}
      />
      <BR height={10} />

      <InputWithTitle
        value={data.message}
        onTextChange={(text) => setData({ ...data, message: text })}
        name="Message"
        placeholder="Write a heartfelt thank you message..."
        error={errors.message}
        type='textarea'
      />
      <BR height={10} />

      <MyButton style={{ backgroundColor: Colors.color2 }} onPress={handleSubmit}>
        <Text style={{ textAlign: 'center', color: Colors.white, fontWeight: 'bold' }}>
        <Text style={{ color: Colors.white, fontSize: 16, fontWeight: '600' }}>{loading ? <>Creating... <Spinner style={{transform:[{translateY:5}]}} color={Colors.white} size={18}/></>:"Create"}</Text>
        </Text>
      </MyButton>
    </View>
  );
};

export default CreateThankYouMessage;
