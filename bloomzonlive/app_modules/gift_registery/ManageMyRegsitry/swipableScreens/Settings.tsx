import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Alert, Pressable, ScrollView, Text, View } from 'react-native'
import globStyle, { height, screenPadding } from '../../../../glob/style'
import RegistryMenu from '../../Create-Registry/menu'
import { Colors } from '../../../../constants/Colors'
import TopPresenterAbleToChangeBackground from '../../Create-Registry/topPresenterAbleToChangeBackground'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentRegistryData, setRegistryFormData, setSwipableTapHeight } from '../../../../redux/slices/giftRegistrySlice'
import { getErrorMessage, parse } from '../../../../logics/date'
import DisplayTitleAndDate from '../../ManageMyRegsitry/DisplayTitleAndDate'
import ShareMoreDetails from '../../ManageMyRegsitry/ShareMoreDetails'
import { BR } from '../../../../utils/height'
import UserNameAndAddressTop from '../../ManageMyRegsitry/userNameAndAddressTop'
import CategoryButton from '../../../bloomzontalent/store/filters/categoryButton'
import Product from '../../ManageMyRegsitry/product'
import useProducts from '../../../blozomSearch/Hooks/useProducts'
import { Button, Spinner } from 'native-base'
import { Product  as ProductProps} from '../../../app.interface'
import RenderError from '../../../../utils/renderError'
import Step1 from '../../Create-Registry/steps/step1'
import { registry } from '../../registery.interface'
import MyButton from '../../../../utils/button'
import Step2 from '../../Create-Registry/steps/step2'
import Step3 from '../../Create-Registry/steps/step3'
import Step4 from '../../Create-Registry/steps/step4'
import { api } from '../../../../configs/api'
import { 
    Image, 
    StyleSheet, 
    TouchableOpacity, 
    Modal, 
  } from "react-native";
import { useFocusEffect } from 'expo-router'
const Settings:React.FC = () => {
    const [saved,setSaved]=useState<boolean>(false);
    const [working,setWorking]=useState<boolean>(false);
    const [deleting,setDeleting]=useState<boolean>(false);
    const {currentRegistryData,currentManageRegistryScreenIndex,registryFormData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
const [newDataUpdate,setNewDataUpdate]=useState<registry>(currentRegistryData as registry)
    const {loading,products,fetchProducts}=useProducts()
const dispatch=useDispatch();




useEffect(()=>{
  if(saved)setSaved(false)
},[registryFormData,newDataUpdate]);

       useFocusEffect(useCallback(()=>{
        if(currentManageRegistryScreenIndex===5){
            dispatch(setSwipableTapHeight(height*3))
            // console.log('settings');
        }
        // else{
        // console.log("setting index is",currentManageRegistryScreenIndex);
        // }
                  },[currentManageRegistryScreenIndex,loading,products]))

useEffect(() => {
        if(newDataUpdate && registryFormData?.id!=newDataUpdate?.id){
        dispatch(setRegistryFormData({...newDataUpdate,deliveryAddress:parse(newDataUpdate.deliveryAddress)}));
        }
        
}, [newDataUpdate]);

const SaveChanges=async ()=>{
try{
setWorking(true)
console.log("request sent to ","/update-registry/"+newDataUpdate?.id);
const data:registry={
    ...registryFormData,
    deliveryAddress:JSON.stringify(registryFormData.deliveryAddress),
   firstAndLastName:newDataUpdate.firstAndLastName,
   name:newDataUpdate.name,
   date:newDataUpdate.date,
   city:newDataUpdate.city,
   state:newDataUpdate.state

}
// console.log("update data is ",data)
const res=await api.put("/registry-app/update-registry/"+newDataUpdate?.id,data);
// console.log(res.data);
Alert.alert("Operation Success",res.data.message);
setSaved(true);
dispatch(setCurrentRegistryData(data))
}
catch(Err:any){
Alert.alert("Error",getErrorMessage(Err));
}
finally{
setWorking(false)
}

}



  const [showModal, setShowModal] = useState<boolean>(false);
const [isDeleting,setIsDeleting]=useState<boolean>(false);
  const deleteData = async () => {
    try {
      setIsDeleting(true);
      setShowModal(false); // Hide modal before executing deletion

      const res = await api.delete(`/delete-registry/${newDataUpdate.id}`);
      console.log(res.data);
      if (res.status <= 200) {
        Alert.alert("Operation Successful",newDataUpdate.name + " deleted successfully")
       
      }
    } catch (err: any) {
      Alert.alert("Success",getErrorMessage(err) );
    } finally {
      setIsDeleting(false);
    }
  };

  
return <View style={{flex:1,minHeight:700}}><View style={{padding:screenPadding,flex:1}}>
    <Text style={{fontSize:25,fontWeight:"bold",padding:16}}>Settings </Text>
<View>
    {currentRegistryData && <Step1 editabledata={newDataUpdate} onEditChange={setNewDataUpdate}/>}
</View>
<View>
{currentRegistryData && <Step2 editable/>}
</View>
<View>
{currentRegistryData && <Step3 editable/>}
</View>
<View>
{currentRegistryData && <Step4 editable/>}
</View>
<MyButton onPress={SaveChanges} style={{
    backgroundColor:saved || working ? Colors.lightGray:Colors.yellow
}}><Text style={{color:Colors.white}}>{working ? <><Spinner color={Colors.white} size={18}/> Saving Changes</>:"Save Changes"}</Text></MyButton>
<BR height={10}/>
<MyButton onPress={()=>{
  setShowModal(true)
  console.log("fired")
}} style={{backgroundColor:Colors.red}}><Text style={{color:Colors.white}}>{deleting ? <><Spinner color={Colors.white} size={18}/> Deleting</>:"Delete Registry"}</Text></MyButton>
    </View>




<Modal transparent visible={showModal} animationType="fade">
<View style={styles.modalContainer}>
  <View style={styles.modalContent}>
    <Text style={styles.modalText}>Are you sure you want to delete this registry?</Text>
    <View style={styles.modalButtons}>
      <Button onPress={() => setShowModal(false)} colorScheme="gray">
        Cancel
      </Button>
      <Button onPress={deleteData} colorScheme="red" isLoading={isDeleting}>
        Delete
      </Button>
    </View>
  </View>
</View>
</Modal>
</View>
}

const styles = StyleSheet.create({
    container: {
      width: "100%",
      padding: 10,
      borderRadius: 2,
    },
    image: {
      width: 50,
      height: 40,
      borderRadius: 5,
      backgroundColor: Colors.lightGray,
    },
    modalContainer: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContent: {
      width: "80%",
      backgroundColor: "white",
      padding: 20,
      borderRadius: 10,
      alignItems: "center",
    },
    modalText: {
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 20,
    },
    modalButtons: {
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
    },
  });
export default Settings