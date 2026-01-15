import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Animated, Platform, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native';
import globStyle from '../../glob/style';
import { useSpeechDetection } from './hooks/useSpeechDetection';
import { Colors } from '../../constants/Colors';
import { useDispatch, useSelector } from 'react-redux';
import { blozomRegistryState, setBrandSearchKeyword, setShowVoiceSearch } from '../../redux/slices/giftRegistrySlice';
import { fireAfterStop } from '../../logics/lib';
import Spinner from 'util/custom/Spinner';
import { serverAddress } from '../../configs/api';
import { setSearchKeywords } from '../../redux/slices/blozomSearchSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';

const VoiceSearch: React.FC = () => {
  const { isSpeaking, loudness, startRecording, stopRecording, recording } = useSpeechDetection();
  const dispatch = useDispatch();

  // Animated values for the bars
  const bar1 = useRef(new Animated.Value(10)).current;
  const bar2 = useRef(new Animated.Value(15)).current;
  const bar3 = useRef(new Animated.Value(20)).current;
const [working,setWorking]=useState<boolean>(false);
  useEffect(() => {
    if (isSpeaking) {
      animateBars(loudness*5);
    } else {
      resetBars();
    }
    if(Platform.OS==="ios" && loudness >25){
      console.log("fire proceed for ios");
      stopRecording()
    proceed();
    }
    else if(loudness >15 && Platform.OS==="android"){
      stopRecording()
      proceed();
    }
  }, [loudness]);


  const proceed=()=>{
    fireAfterStop(async ()=>{
      stopRecording();
      try{
      setWorking(true)
      //get the text  record
      // set the text record and 
      

        const fileUrl = (recording) || "";
        console.log("audio file uri", fileUrl);
        
        const uriParts = fileUrl.split(".");
        const fileType = uriParts[uriParts.length - 1]; // Extracts file extension
        const type = "audio"; // Correct MIME type category
        
        const audioFile = {
          uri: fileUrl,
          name: fileUrl.split("/").slice(-1)[0], // Extracts filename from URI
          type: `${type}/${fileType}`, // Sets correct MIME type
        };

        
        const formData = new FormData();
        formData.append("file", audioFile as any); // Append audio file
        
        console.log("fetch fired...", audioFile);
        const response = await fetch("http://18.232.170.225:5000/api/transcribe", {
          method: "POST",
          body: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        // console.log("search fired",)
        const responseData = await response.json();
        console.log("Response:", responseData);
        if(!responseData?.data)return 
        const responseServerText=responseData.data//test

        dispatch(setBrandSearchKeyword(responseServerText));
        dispatch(setSearchKeywords(responseServerText));
 await AsyncStorage.setItem("search",responseServerText);
dispatch(setShowVoiceSearch(false))

// navigation.navigate("VoiceSearchResult" as never)
router.push("/talent-catch-screens" as never);

console.log({responseServerText});
    }
    catch(err:any){
Alert.alert("Something went wrong",err.message,   [
          {
            text: "Record Again",
            onPress: () => startRecording(),
            isPreferred: true,
          },
          {
            text: "Dismiss",
            onPress: () => {
dispatch(setShowVoiceSearch(false))
            },
            isPreferred: true,
          },
        ])
      

    }
    finally{
      setWorking(false)
    }
    },2000)
  }
  // Dynamically update bars based on loudness
  const animateBars = (loudness:number) => {
    Animated.parallel([
      Animated.timing(bar1, {
        toValue: Math.max(10, loudness * 0.8),
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(bar2, {
        toValue: Math.max(10, loudness * 1.1),
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(bar3, {
        toValue: Math.max(10, loudness * 0.9),
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  };

  // Reset bars
  const resetBars = () => {
    bar1.setValue(10);
    bar2.setValue(10);
    bar3.setValue(10);
  };

  useFocusEffect(
    useCallback(() => {
      startRecording();
      return () => {
        stopRecording();
      };
    }, [])
  );




  return (
    <>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => {
          dispatch(setShowVoiceSearch(false));
        }}
      >
        <Text style={{ color: Colors.white, fontSize: 20 }}>✕</Text>
      </TouchableOpacity>

      <View style={[styles.container, globStyle.flexItem, globStyle.flexCenter]}>
        <View style={{ position: 'relative' }}>
         {working ? <Spinner size={30}/>: <View style={[styles.animationContainer, globStyle.flexItem, globStyle.flexCenter, { height: 20 }]}>
            <Animated.View style={[styles.animationStroke, { height: bar1 }]} />
            <Animated.View style={[styles.animationStroke, { height: bar2, backgroundColor: Colors.color2 }]} />
            <Animated.View style={[styles.animationStroke, { height: bar3 }]} />
          </View>}
          <TouchableHighlight onPress={stopRecording}>
            <Text style={styles.text}>{working ? "Searching...":'Listening...'}</Text>
          </TouchableHighlight>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    zIndex: 999,
    position: 'absolute',
    left: 0,
    top: 0,
    backgroundColor: 'rgba(14, 17, 24, 0.72)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    margin: 1,
    marginTop: 60,
    zIndex: 9999,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animationContainer: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  animationStroke: {
    width: 10,
    borderRadius: 5,
    backgroundColor: '#ff4757', // Red color
  },
  text: {
    color: '#cccccc',
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

const VoiceSearchListener = () => {
  const { showVoiceSearch } = useSelector((root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry);
  return showVoiceSearch ? <VoiceSearch /> : null;
};

export default VoiceSearchListener;
