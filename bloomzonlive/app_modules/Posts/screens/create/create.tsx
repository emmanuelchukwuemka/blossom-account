import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from "react-native";
import React, { useState } from "react";
import { router } from "expo-router";
import CreatePostPicker from "../../components/createPostPicker";
import { Colors } from "bloomzonlive/constants/Colors";
import SearchInputDefault from "bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault";
import useNavHeight from "bloomzonlive/hooks/useNavHeight";
import { GENERAL } from "bloomzonlive/app_modules/bloomzon-trueview/constant/colors";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import globStyle from "bloomzonlive/glob/style";

const CreatePostBody = () => {
  const height=useNavHeight();
  const [selectedFile,setSelectedFile]=useState<string>("");
  const continuePost=(file:string)=>{
    console.log("continueing .... ",file);
    router.push({
      pathname:`/posts/create-step2`,
      params:{file}
    });
  }

    // 📸 Pick from gallery
  const pickFromLibrary = async () => {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      alert("Permission required to access gallery");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes:"Images" as any,
      quality: 0.9,
    });

    if (!result.canceled) {
      const file = result.assets[0].uri;
      setSelectedFile(file);
       continuePost(file);
    }
  };

  // 📷 Take photo / video
  const takePhotoOrVideo = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      alert("Camera permission required");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      quality: 0.9,
    });

    if (!result.canceled) {
      const file = result.assets[0].uri;
      setSelectedFile(file);
      continuePost(file);
    }
  };

  // 📁 Pick any file
  const chooseFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "image/*",
      copyToCacheDirectory: true,
    });

    if (!result.canceled) {
      const file = result.assets[0].uri;
      setSelectedFile(file);
      continuePost(file);
    }
    // Alert.alert("Coming Soon!","This feature is still under development");
  };

  return (
    <View style={{flex:1,backgroundColor:GENERAL}}>
    <View style={{height}}/>
    <SearchInputDefault allowBack/>
    <View style={{height:20}}/>
    <View style={{backgroundColor:Colors.white,flex:1}}>

    <View style={styles.container}>
      {/* Illustration */}
      <View style={styles.imageWrapper}>
        <Image
          source={require("../../assets/create-post.png")} 
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>Create a shoppable post</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Share videos and photos to educate, entertain, and inspire other
        customers as they shop
      </Text>

      {/* Button */}
    
      <CreatePostPicker 
      
       onSelectMedia={pickFromLibrary}
  onTakePhoto={takePhotoOrVideo}
  onChooseImageFile={chooseFile}
  />

  <TouchableOpacity
  onPress={()=>{
    router.push("/posts/profile");
  }}
  style={[globStyle.button,{
    backgroundColor:GENERAL,
    marginTop:10
  }]}
  >
    <Text style={globStyle.buttonText}>My Posts</Text>
  </TouchableOpacity>

    </View>
    </View>

    </View>

  );
};

export default CreatePostBody;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 30,
  },

  imageWrapper: {
    width: "100%",
    height: 260,
    backgroundColor: "#FFE8CC",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },

  image: {
    width: "85%",
    height: "85%",
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
    marginBottom: 10,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 30,
    paddingHorizontal: 10,
  },

  button: {
    width: "100%",
    backgroundColor: "#FF7A00",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
