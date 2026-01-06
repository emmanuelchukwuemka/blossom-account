import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, Alert, Platform } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import globStyle, { height, width } from '../../glob/style';
import { Colors } from '../../constants/Colors';
import { Animated } from 'react-native';
import { AntDesign, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import BottomBars from './bottomBars';
import HeaderBackArrow from '../../utils/headerBackArrow';
import { BR } from '../../utils/height';
import { setCurrentBarCode } from '../../redux/slices/giftRegistrySlice';
import { useDispatch } from 'react-redux';
import { setBottomSheet, setBottomSheetComponent } from '../../redux/slices/blozomSearchSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';

const ScanBarCode: React.FC = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<boolean>(false);
  const [scannedData, setScannedData] = useState<string>('');

const dispatch=useDispatch();

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0.2,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);
  


  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  // Handle barcode scanning
  const handleBarCodeScanned = (dataProps:any) => {
   const { type, data }: { type: string; data: string }=dataProps
  //  console.log(dataProps);
  
    // http://18.232.170.225:5000/api/barcode-search/     3830193093
    // alert(`Bar code with type ${type} and data ${data} has been scanned!`);
    if(isNaN(Number(data))){

      return Alert.alert("Invalid code","This code is not recognized at Bloomzon")
    }
    dispatch(setCurrentBarCode(Number(data)));
    dispatch(setBottomSheetComponent("barcode-search-result"))
    dispatch(setBottomSheet(true));
    setScanned(true);
    setScannedData(data);
    AsyncStorage.setItem("barcode",data);
  };

const [isFocused,setIsFocused]=useState<boolean>(false)

     useFocusEffect(useCallback(() => {
          StatusBar.setBarStyle("dark-content"); // This makes the status bar text dark, so it's visible on a white background
          StatusBar.setBackgroundColor('rgba(2, 2, 2, 0.68)'); // This makes the status bar background white
          setIsFocused(true)
          return () => {
            // Reset back to default when leaving the screen
            // StatusBar.setBarStyle(Colors.white);
            StatusBar.setBackgroundColor(Colors.color2);
            setIsFocused(false)
          };
        },[]));
// const [active,setActive]=useState<"search" | "upload" | "barcode">("search");
if(!isFocused)return<></>
  if (!permission) {
    return <Text>Requesting for camera permission...</Text>;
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

  return (
    <SafeAreaView>
          <CameraView
        style={[styles.camera,StyleSheet.absoluteFillObject]}
        // facing={CameraVie}
        barcodeScannerSettings={{
          barcodeTypes: ['qr', 'codabar','code128'], // Adjust types as needed
        }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

    <View style={styles.container}>
      
<View style={[{width:"100%",height:Platform.OS==="android" ?150:50},globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{position:"absolute",paddingHorizontal:15}]}>
{/* nav width */}
<HeaderBackArrow color={Colors.white}/>

<View style={[globStyle.flexItem,globStyle.alignCenter,{gap:5}]}>
<AntDesign size={18}color={Colors.white} name='scan1'/>
<Text style={{color:Colors.white,fontWeight:"bold"}}>Bloomzon Lens</Text>
</View>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{gap:5}]}>
    <MaterialCommunityIcons color={Colors.white} size={18} name="lightning-bolt"/>
    <Feather size={18}  color={Colors.white} name="info"/>
    </View>
</View>


      <View style={[{flex:1},globStyle.flexCenter]}>

        <View style={[globStyle.flexItem,globStyle.flexCenter]}>
        <Text style={{ textAlign: "center", maxWidth: "70%", color: Colors.white, padding: 10 }}>
  Scan the Bloomzon product barcode or QR code
</Text>

        </View>


        <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter]}>
            <View style={[styles.cameraContainer]}>
                <Animated.View style={[styles.angle1,styles.angleSize,{ opacity: fadeAnim }]}></Animated.View>
                <Animated.View style={[styles.angle2,styles.angleSize,{ opacity: fadeAnim }]}></Animated.View>
                <Animated.View style={[styles.angle3,styles.angleSize,{ opacity: fadeAnim }]}></Animated.View>
                <Animated.View style={[styles.angle4,styles.angleSize,{ opacity: fadeAnim }]}></Animated.View>
    
      </View>



      </View>
      <View style={{paddingTop:50}}>
    <TouchableOpacity onPress={()=>setScanned(false)} style={[{width:60,height:60,borderRadius:30,backgroundColor:Colors.white},globStyle.flexCenter]}>
<View style={[{width:52,height:52,borderRadius:26,borderWidth:2,borderColor:Colors.black,backgroundColor:Colors.white},globStyle.flexItem,globStyle.flexCenter]}>
    <Feather name='search' size={22} color={"#000000"}/>
</View>
    </TouchableOpacity>
</View>
      </View>
      {scanned && (
        <View style={styles.overlay}>
          <Text style={styles.scannedText}>Scanned Data: {scannedData}</Text>
          <TouchableOpacity onPress={() => setScanned(false)} style={styles.button}>
            <Text style={styles.buttonText}>Scan Again</Text>
          </TouchableOpacity>
          <BR height={40}/>
          <BR height={40}/>
        </View>
      )}




    </View>
    </SafeAreaView>

  );
};

const styles = StyleSheet.create({
  container: {
width:"100%",
height:"100%",
    // backgroundColor:"rgba(88, 93, 100, 0.69)"
     backgroundColor:"rgba(2, 2, 2, 0.69)",
     position:'relative'
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    alignItems: 'center',
  },
  scannedText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  camera:{
  
   width:width,
   height:height,
   borderRadius:1,
  //  margin:10,
   position:"absolute",
   left:0,
   top:0
  },
  cameraContainer:{
    width:220,
    height:220,
    position:"relative",
   borderRadius:5,


  },
  angleSize:{
width:50,
height:50,
position:"absolute",
borderRadius:4
  },
  angle1:{
borderTopColor:Colors.white,
borderTopWidth:2,
borderLeftColor:Colors.white,
borderLeftWidth:2,
  },
  angle2:{
    borderRightColor:Colors.white,
    borderRightWidth:2,
    borderTopColor:Colors.white,
    borderTopWidth:2,
    right:0
  },
  angle3:{
    borderBottomColor:Colors.white,
    borderBottomWidth:2,
    borderLeftColor:Colors.white,
    borderLeftWidth:2,
    bottom:0
  },
  angle4:{
    borderBottomColor:Colors.white,
    borderBottomWidth:2,
    borderRightColor:Colors.white,
    borderRightWidth:2,
    right:0,
    bottom:0
  },
  
});

export default ScanBarCode;
