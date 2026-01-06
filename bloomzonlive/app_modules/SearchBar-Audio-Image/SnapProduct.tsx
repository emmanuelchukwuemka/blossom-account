import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, Image, Platform } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import globStyle, { height, width } from '../../glob/style';
import { Colors } from '../../constants/Colors';
import { AntDesign, Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useDispatch } from 'react-redux';
import { setBottomSheet, setBottomSheetComponent } from '../../redux/slices/blozomSearchSlice';
import { setFile } from '../../redux/slices/giftRegistrySlice';
import HeaderBackArrow from '../../utils/headerBackArrow';
import { useFocusEffect } from 'expo-router';

const SnapProduct: React.FC = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [cameraType, setCameraType] = useState<CameraType>("back");
  const [zoom, setZoom] = useState(0);
  const cameraRef = useRef<CameraView>(null);
  const dispatch = useDispatch();

  useFocusEffect(() => {
    StatusBar.setBarStyle("dark-content");
    StatusBar.setBackgroundColor('rgba(2, 2, 2, 0.68)');
    return () => {
      StatusBar.setBackgroundColor(Colors.color2);
    };
  });

  if (!permission) {
    return <Text>Requesting camera permission...</Text>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text>No access to camera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCapture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setCapturedPhoto(photo?.uri || "");
      dispatch(setFile({ fileUrl: photo?.uri || "" }));
      dispatch(setBottomSheetComponent("image-search-result"));
      dispatch(setBottomSheet(true));
    }
  };

  const toggleCameraType = () => {
    setCameraType(prevType => (prevType === 'back' ? "front" : "back"));
  };

  const handleZoom = (zoomIn: boolean) => {
    setZoom(prevZoom => {
      let newZoom = zoomIn ? prevZoom + 0.1 : prevZoom - 0.1;
      return Math.min(Math.max(newZoom, 0), 1); // Keep zoom between 0 and 1
    });
  };

  return (
    <SafeAreaView>


<View style={{position:"relative",backgroundColor:"red"}}>


<View style={[{width:"100%",height:Platform.OS==="android" ?140:50},globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{position:"absolute",paddingHorizontal:15,zIndex:9999}]}>
<HeaderBackArrow  color={Colors.white}/>
<View style={[globStyle.flexItem,globStyle.alignCenter,{gap:5}]}>
<AntDesign size={18}color={Colors.white} name='scan1'/>
<Text style={{color:Colors.white,fontWeight:"bold"}}>Bloomzon Lens</Text>
</View>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{gap:5}]}>
    <MaterialCommunityIcons color={Colors.white} size={18} name="lightning-bolt"/>
    <Feather size={18}  color={Colors.white} name="info"/>
    </View>
</View> 




      <CameraView
        ref={cameraRef}
        style={[styles.camera, StyleSheet.absoluteFillObject]}
        facing={cameraType}
        zoom={zoom}
      />

      <View style={styles.container}>
        {capturedPhoto ? (
          <Image source={{ uri: capturedPhoto }} style={styles.preview} />
        ) : (
          <Text style={styles.instructions}>Tap the button to take a picture</Text>
        )}

        <View style={styles.controls}>
          <TouchableOpacity onPress={() => handleZoom(false)} style={styles.zoomButton}>
            <Ionicons name='remove' size={24} color={Colors.white} />
          </TouchableOpacity>

          <TouchableOpacity onPress={handleCapture} style={styles.captureButton}>
            <View style={styles.innerButton}>
              <Feather name='camera' size={22} color={Colors.black} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handleZoom(true)} style={styles.zoomButton}>
            <Ionicons name='add' size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={toggleCameraType} style={styles.switchButton}>
          <Ionicons name='camera-reverse' size={28} color={Colors.white} />
        </TouchableOpacity>
      </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(2, 2, 2, 0.69)",
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  camera: {
    width: width,
    height: height,
    position: "absolute",
    left: 0,
    top: 0,
  },
  preview: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  instructions: {
    color: Colors.white,
    textAlign: "center",
    marginBottom: 20,
  },
  captureButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: Colors.black,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: height/8,
  },
  zoomButton: {
    padding: 10,
    marginHorizontal: 20,
  },
  switchButton: {
    position: 'absolute',
    bottom:height/4,
    alignSelf: 'center',
  },
});

export default SnapProduct;
