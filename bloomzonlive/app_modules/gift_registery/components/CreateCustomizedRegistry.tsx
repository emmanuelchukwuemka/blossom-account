import React, { useState } from 'react'
import { Alert, Image, ScrollView, Text, View } from 'react-native'
import { screenPadding } from '../../../glob/style'
import BottomNavHeading from '../../../utils/bottomNavHeading'
import InputWithTitle from '../Create-Registry/steps/inputWithTitle'
import ImageSelector from '../../../utils/ImageSelector'
import { BR } from '../../../utils/height'
import MyButton from '../../../utils/button'
import { api } from '../../../configs/api'
import { Colors } from '../../../constants/Colors'
import { uploadImage } from '../../../logics/uploadImage'
import Spinner from 'util/custom/Spinner';
import { getErrorMessage } from '../../../logics/date'
import { Feather } from '@expo/vector-icons'
import { useDispatch } from 'react-redux'
import { setCurrentRegistryCategory } from '../../../redux/slices/giftRegistrySlice'
import { setBottomSheet } from '../../../redux/slices/blozomSearchSlice'
import useUser from '../../blozomSearch/Hooks/useUser'
import { router } from 'expo-router'

const CreateCustomizedRegistry = () => {
    const [uri, setUri] = useState<string | null>(null);
    const [name, setName] = useState<string>("");
    const [error, setError] = useState<string>("");
const dispatch=useDispatch();
const {user}=useUser()
    const validateData = () => {
        if (!uri) return setError("Image is required.");
        if (!name.trim()) return setError("Name is required.");
        if (name.trim().split(/\s+/).length > 5) return setError("Name must be 1-5 words.");
        setError(""); // Clear error if valid
        return true;
    };
const [loading,setLoading]=useState<boolean>(false)
    const submit = async () => {
        if (!validateData()) return;
if(!user?.id)return Alert.alert("Login to continue","This operation  require you to login")
        try {
            setLoading(true)
            const response = await api.post("/Create-registry-category",{image:uri,name});
            console.log("Registry created successfully:", response.data);

           const id= response.data.data.insertId
         const res=await api.get(`/registry-gift-categories-id/${id}`);
dispatch(setCurrentRegistryCategory(res.data.results))

// navigation.navigate("CreateRegistry" as never);
            dispatch(setBottomSheet(false));
            router.push('/registry-screens/create-registry' as never)
        } catch (error: any) {
            console.error("Error creating registry:", getErrorMessage(error));
        }
        finally{
            setLoading(false)
        }
    };
const [uploading,setUploading]=useState<boolean>(false);
const [uploadCompleted,setUploadCompleted]=useState<boolean>(false);
    return (
        <ScrollView style={{ padding: screenPadding, width: "100%" }}>
            <BottomNavHeading text="Create a gift category"  />
            <BR height={10} />
            <Text>{uploading ? "Uploading":uploadCompleted ? <Text style={{color:'rgb(14, 128, 14)',fontWeight:"bold"}}>Upload completed <Feather name="check-circle"/></Text>:""}</Text>
            {uri && <Image source={{ uri }} style={{ width: "100%", height: 200, borderRadius: 10 }} />}
            <BR height={10} />
            <ImageSelector
                onChange={async (d: any, file: File) => {
                    console.log('file change', { d, file });
                    setUri(d.uri);
                    try{
                        setUploading(true)
                        console.log("uploading")
            const imageResponse=await uploadImage(d.uri);
            setUri(imageResponse.url);
            setUploadCompleted(true)
            }
            catch(Err:any){
            Alert.alert(getErrorMessage(Err))
            setUri(null)
                console.log("something went wrong",Err);
            }
            finally{
            setUploading(false)
            }
                }}
                name={uri ? "Change background image" : "Registry background image"}
            />
            <BR height={5} />
            <InputWithTitle
                value={name}
                error={error.includes("Name") ? error : ""}
                onTextChange={(text) => setName(text)}
                placeholder="Type of registry"
                name="Enter registry category name"
                subName="Enter your registry name Ex: (Wedding ceremony)"
                type="text"
            />
            <BR height={10} />
            {error && <Text style={{ color: "red", marginBottom: 10 }}>{error}</Text>}
            <MyButton style={{ backgroundColor: Colors.color2 }} onPress={submit}>
                {loading ? <Text style={{fontWeight:"bold"}}>Processing <Spinner size={18}/></Text>:<Text style={{ color: Colors.white }}>Create</Text>}
            </MyButton>
        </ScrollView>
    );
};

export default CreateCustomizedRegistry;
