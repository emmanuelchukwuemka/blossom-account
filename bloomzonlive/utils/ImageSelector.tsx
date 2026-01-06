import React from 'react'
import { Alert, View } from 'react-native'
import * as ImagePicker from 'expo-image-picker';
import CategoryButton from '../app_modules/bloomzontalent/store/filters/categoryButton';
import globStyle from '../glob/style';


interface props{
name:string,
onChange:(imageDetails:any,file:File)=>void,
style?:React.CSSProperties
}
const ImageSelector:React.FC<props> = ({onChange,name,style={}}) => {
    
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


    // Fetch the image as a blob
    const response = await fetch(imageUri);
    const blob = await response.blob();

    // Convert Blob to File
    const file = new File([blob], `image_${Date.now()}.jpg`, { type: 'image/jpeg' });

    // Pass the File object to the callback
    // onChange(file);

          onChange(imageFile,file)
        }
      };
    
      // Function to submit data
  return (
    // <View>
           <View style={[globStyle.flexItem, globStyle.flexCenter]}>
        <CategoryButton text_style={style} style={{width:"100%",padding:10,...style}} click={selectImage} name={name||"Select Image"} />
      {/* </View> */}
    </View>
  )
}

export default ImageSelector
