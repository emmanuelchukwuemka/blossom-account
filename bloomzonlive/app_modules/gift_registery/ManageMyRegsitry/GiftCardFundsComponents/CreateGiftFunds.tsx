import React, { useState } from 'react';
import { Image, Switch, Text, View, Alert, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import InputWithTitle from '../../Create-Registry/steps/inputWithTitle';
import globStyle, { screenPadding, width } from '../../../../glob/style';
import CategoryButton from '../../../bloomzontalent/store/filters/categoryButton';
import { Colors } from '../../../../constants/Colors';
import { BR } from '../../../../utils/height';
import { formatToDollars } from '../../../../logics/format';
import MyButton from '../../../../utils/button';
import { Spinner, useToast } from 'native-base';
import { uploadImage } from '../../../../logics/uploadImage';
import { api } from '../../../../configs/api';
import useUser from '../../../blozomSearch/Hooks/useUser';
import { useDispatch, useSelector } from 'react-redux';
import { blozomRegistryState, setEditableGiftFund, setMyShoppingList } from '../../../../redux/slices/giftRegistrySlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Feather } from '@expo/vector-icons';
import { getErrorMessage } from '../../../../logics/date';
import { router } from 'expo-router';

const CreateGiftFunds: React.FC = () => {
  const user=useUser();
  const {currentRegistryData,editGiftFund,myShoppingList}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)

  const [data, setData] = useState<any>(editGiftFund? {...editGiftFund,image:editGiftFund.image_url}:{
    title: '',
    goal: '',
    comments: '',
    mostWanted: false,
    hideGoal: false,
    image: null,
    imageFile: null,
  });
// console.log(data.goal);
  const [errors, setErrors] = useState<any>({});
  const size = width / 2;

  // Function to validate form inputs
  const validate = () => {
    let newErrors: any = {};

    if (!data.title.trim()) newErrors.title = 'Title is required.';
    if (!data.goal.trim() || isNaN(Number(data.goal)) || Number(data.goal) < 10 || Number(data.goal) > 2000)
      newErrors.goal = 'Goal must be between $10 and $2000.';
    if (!data.comments.trim()) newErrors.comments = 'Comments are required.';
    if (!data.imageFile) newErrors.image = 'Please select an image.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const toast=useToast()
  // Function to handle image selection
  const selectImage = async () => {

    let permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert('Permission required', 'You need to grant permission to access photos.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 1 });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      const imageFile = {
        uri: imageUri,
        name: `image_${Date.now()}.jpg`,
        type: 'image/jpeg',
      };
      setData({ ...data, image: imageUri ,imageFile});
      
    }
  };

  // Function to submit data
  const [loading,setLoading]=useState<boolean>(false);
  const dispatch=useDispatch();
  const handleSubmit = async () => {
    if (!validate()) return;
    try{
      console.log("starting...")
      setLoading(true)
   const res=await uploadImage(data.image);
 
   
    console.log('Submitting:', 'creating');
    // TODO: Send formData to the server
    if(!user?.user?.id){
      setLoading(false);
      return Alert.alert("You most login to access this feature");
    }//even if edit its should create one for the user not edit the one that already exist for other people might have use it 
const response=await api.post("/registry-app/GiftCardFunds/create",{...data,image_url:res.url,userId:user?.user?.id||"",registryId:currentRegistryData?.id});
 const newGiftListCreated={
  id:Number(response?.data?.insertedId||0).toString(),
  type:"giftCard" as 'giftCard',
  quantity:1
 }
 await AsyncStorage.setItem("CreatedGiftCardFunds",JSON.stringify(newGiftListCreated))
if(editGiftFund){//updated now shopping list should remove the existing from user list and home page will add the newest
  dispatch(setMyShoppingList([...myShoppingList.filter((e)=>Number(e?.id)!=Number(editGiftFund?.id))]));
console.log("update existed");
}

 router.back();
toast.show({title:response?.data?.message||"Gift Card Created successfully"})
    }
    catch(err:any){
      console.log("Error",err.response.data,err.message);
    }
    finally{
      setLoading(false);
    }
  };

  const [updating,setUpdating]=useState<boolean>(false);
  const updateCreateFunds=async ()=>{
    try {
setUpdating(true);
      // const res=await api.post()
      const data_=myShoppingList.filter((e)=>Number(e?.id)!=Number(editGiftFund?.id));
      dispatch(setMyShoppingList(data_));
      const res=await api.post("/registry/buyforme/",{
          registryId:currentRegistryData?.id, ownerId:user?.user?.id, list:JSON.stringify(data_)
      });
      toast.show({title:"Operation successfully"})
//  navigation.goBack();
 router.back();
      dispatch(setEditableGiftFund(null));
    } catch (error:any) {
      Alert.alert("Error",getErrorMessage(error));
    }
    finally{
setUpdating(false)
    }
  }
  return (
    <ScrollView style={{ backgroundColor: Colors.white, padding: screenPadding }}>
      <View>
      <View style={[globStyle.flexItem, globStyle.flexCenter]}>
        <Image source={{ uri: data.image || 'https://res.cloudinary.com/dms52tipw/image/upload/v1739181192/Shop_by_age_vldm10.png' }} 
               style={{ width: size, height: size, borderRadius: size / 2,backgroundColor:Colors.lightGray }} />
      </View>
      <BR height={10} />
      <View style={[globStyle.flexItem, globStyle.flexCenter]}>
        <CategoryButton  click={selectImage} name={data?.imageUri? "Change image":"Select Image"} />
      </View>
      {errors.image && <Text style={{ color: 'red', textAlign: 'center' }}>{errors.image}</Text>}
      <BR height={20} />

      <InputWithTitle 
        value={data.title} 

        onTextChange={(text) => setData({ ...data, title: text })} 
        name="Gift Card Fund Title" 
        placeholder="Enter title" 
        error={errors.title} 
      />
      <BR height={10} />

      <InputWithTitle 
        value={data.goal.toString()} 
        onTextChange={(text) => {
          setData({ ...data, goal: text })
        }} 
        name="Goal" 
        subName={`You can enter an amount from ${formatToDollars(10)} up to ${formatToDollars(2000)}`} 
        placeholder="Enter amount" 
        type='number'
        error={errors.goal} 
      />
      <BR height={10} />

      <InputWithTitle 
        value={data.comments} 
        onTextChange={(text) => setData({ ...data, comments: text })} 
        name="Add Comments for Friends and Family" 
        placeholder="Enter comments" 
        error={errors.comments} 
        type={"textarea"}
      />
      <BR height={10} />
  

      <View style={[globStyle.flexItem, globStyle.flexGap16, globStyle.alignCenter]}>
        <Switch thumbColor={Colors.color2} value={data.mostWanted} onValueChange={(value) => setData({ ...data, mostWanted: value })} />
        <Text>Prioritized as <Text style={{ fontWeight: 'bold' }}>"Most Wanted"</Text></Text>
      </View>
      <BR height={10} />

      <View style={[globStyle.flexItem, globStyle.flexGap16]}>
        <Switch  thumbColor={Colors.color2}  value={data.hideGoal} onValueChange={(value) => setData({ ...data, hideGoal: value })} />
        <Text>Hide funds goal from guests</Text>
      </View>
      <BR height={20} />

      <MyButton onPress={handleSubmit} style={{ backgroundColor: Colors.yellow, padding: 10, borderRadius: 5, alignItems: 'center' }}>
        <Text style={{ color: Colors.white, fontSize: 16, fontWeight: '600' }}>{loading ? <>Creating... <Spinner style={{transform:[{translateY:5}]}} color={Colors.white} size={18}/></>:editGiftFund ? "Update":"Create"}</Text>
      </MyButton>
      <BR height={20}/>
      {editGiftFund && <MyButton onPress={updateCreateFunds} style={{ borderColor:Colors.red,borderWidth:2,backgroundColor:Colors.white, padding: 10, borderRadius: 5, alignItems: 'center' }}>
        {updating ? <Text style={{}}>Removing...<Spinner size={20}/></Text>:<Text style={{ fontSize: 16, fontWeight: '800',color:Colors.red }}> <Feather size={20} name="trash"/> {"Remove from list"}</Text>}

      </MyButton>}
      <BR height={50}/>
      </View>
    </ScrollView>
  );
};

export default CreateGiftFunds;
