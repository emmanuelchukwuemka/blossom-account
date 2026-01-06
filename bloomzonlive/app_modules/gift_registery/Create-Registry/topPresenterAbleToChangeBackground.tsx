import React, { useEffect, useState } from 'react';
import {
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker'; // For selecting images
import { useDispatch, useSelector } from 'react-redux';
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice';
import { Colors } from '../../../constants/Colors';
import { Feather } from '@expo/vector-icons';
import { Spinner, useToast } from 'native-base';
import { api } from '../../../configs/api';
import { uploadImage } from '../../../logics/uploadImage';
import { setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice';


interface props{
  showCamera?:boolean,
  bg?:string,
  showReselect?:boolean,
  onBackgroundChange?:(serverRes:any)=>void
}
const TopPresenterAbleToChangeBackground:React.FC<props> = ({showCamera,bg,showReselect,onBackgroundChange}) => {
  const { currentRegistryCategory } = useSelector(
    (root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry
  );
  const [uploading,setUploading]=useState<boolean>(false);
const toast=useToast()
  const [backgroundImage, setBackgroundImage] = useState(
    currentRegistryCategory?.image || ''
  );
  useEffect(() => {
      // if(!currentRegistryCategory && !bg){
      //    navigation.navigate("CreateRegistry" as never);
      // }
  
      return () => {
          
      };
  }, []);
    useEffect(()=>{
        // console.log(currentRegistryCategory)
        setBackgroundImage(currentRegistryCategory?.image||"");
    },[currentRegistryCategory]);
  const handleSelectImage = async () => {
    // Ask for permissions to access media
    setUploading(true)
    try{
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      // Alert.alert('Permission required', 'You need to enable permissions to upload an image.');
      toast.show({
          title:'Permission required',
          variant: "subtle",
          description: 'You need to enable permissions to upload an image.',
        
      })
      return;
    }

    // Open the image picker
    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false, // Disable cropping to validate aspect ratio
    });

    if (!pickerResult.canceled) {
      const { uri, width, height } = pickerResult.assets[0];

      // Validate if the image is rectangular
      if (Math.abs(width - height) < 100) {
        // Alert.alert('Error', 'Please select a rectangular image.');
      //   toast.show({
      //     title:'Error',
      //     variant: "subtle",
      //     description: 'Please select a rectangular image.',
        
      // })
      Alert.alert("Error","Please select a rectangular image")
        return;
      }

      // Convert the selected image to an HTML File-like object

      // Set the new background image
      setBackgroundImage(uri);
const uploadImageResponse=await uploadImage(uri)
console.log('server says:',uploadImageResponse.data)
if(onBackgroundChange)await onBackgroundChange(uploadImageResponse)


      // Use the `file` object to submit to the server
    }

  }
  catch(err:any){
    Alert.alert("Error",err.message)
  }
  finally{
    console.log("finally runs on ....")
    setUploading(false);
  }
  };

  // Function to convert URI to File-like object :: deprecated
  const convertUriToFile = async (uri: string, filename: string): Promise<File> => {
    const response = await fetch(uri);
    const blob = await response.blob();
    return new File([blob], filename, { type: blob.type });
  };
const dispatch=useDispatch();
  return (
    <View>
      <ImageBackground
        style={styles.container}
        imageStyle={{ resizeMode: 'cover' }}
        source={{ uri: bg||backgroundImage }}
      >
        {showCamera && <TouchableOpacity disabled={uploading} style={styles.cameraButton} onPress={handleSelectImage}>
          
          {!uploading? <Feather name="camera" size={20} color={"#111111"} />:<Spinner size={20} color={"#111111"}/>}

        </TouchableOpacity>}

        {showReselect && <TouchableOpacity disabled={uploading} style={[styles.cameraButton,{right:62}]} onPress={()=>{
            dispatch(setBottomSheetComponent('registry-categories-selector'))
                      dispatch(setBottomSheet(true))
        }}>
        <Feather name="repeat" size={20} color={"#111111"} />
        </TouchableOpacity>}

      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 200,
    width: '100%',
    backgroundColor: Colors.color,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraButton: {
    backgroundColor: Colors.white,
    borderRadius: 50,
    padding: 10,
    position: 'absolute',
    bottom: 15,
    right: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 2, height: 4 },
  },
});

export default TopPresenterAbleToChangeBackground;
