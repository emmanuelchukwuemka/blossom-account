import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, ImageBackground, Animated, Dimensions, Pressable } from 'react-native';
import globStyle, { height, screenDimension, statusBarHeight, width } from '../../../../glob/style';
import { AntDesign, Feather, FontAwesome } from '@expo/vector-icons';
import Presenter_Buttons from './presenter-sub-component/Presenter_Buttons';
import ImageBottomButtons from './presenter-sub-component/imageBottomButtons';
import { Colors } from '../../../../constants/Colors';
import { BR } from '../../../../utils/height';
import SearchInputDefault from '../../../blozomSearch/CountryProductsView/SearchInput/searchInputDefault';
import { HeaderHeightContext } from '@react-navigation/elements'; // For header height
import { StatusBar } from 'expo-status-bar';
import { useDispatch } from 'react-redux';
import { setDisableProductDetailsScroll } from '../../../../redux/slices/bloomzonTalentSlice';
// import PagerView from 'react-native-pager-view';
import { fireAfterStop } from '../../../../logics/lib';
import { useFocusEffect, useNavigation } from 'expo-router';

interface props {
  photos: string[];
  buttons: any[];
  activeIndex: number;
  setActive: (index: number) => void;
  setShowImagePlayer: (status: boolean) => void;
}

const ImageGalaryDisplay: React.FC<props> = ({ buttons, activeIndex, setActive,setShowImagePlayer,photos }) => {
  const translateX = useRef(new Animated.Value(-width)).current;
  const [visible,setVisible]=useState<boolean>(true)
  const navigation=useNavigation();
const dispatch=useDispatch()
  useEffect(() => {
    if (visible) {
      Animated.timing(translateX, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
      navigation.setOptions({headerShown:false})
     
    } else {
      Animated.timing(translateX, {
        toValue: -Dimensions.get('window').width,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setShowImagePlayer(false)
        
   
  }
  );
   
  navigation.setOptions({
    headerTitle:()=><SearchInputDefault/>,
    headerStyle:{
      backgroundColor:Colors.color
        },
    headerRight: undefined,
    headerLeft:undefined,
    headerShown:true
  })
    }


    dispatch(setDisableProductDetailsScroll(visible))
  }, [visible]);
          // const pagerViewRef = useRef<PagerView>(null);

const handlePageChange = (event: { nativeEvent: { position: number } }) => {
  setIndex(event.nativeEvent.position);
};

const [autoScrollEnabled,setAutoScrollEnabled]=useState<boolean>(true);
const [showImagePlayerButton,setShowPlayerButton]=useState<boolean>(false);


useEffect(()=>{
let intervalId:any;
if(autoScrollEnabled){
  let index=0;
intervalId=setInterval(() => {
  
if(index<photos.length-1){
index=index+1
}
else{
index=0
  // console.log("running else",Index,photos.length)
}
setIndex(()=>index)
}, 2000);
}
else{
clearInterval(intervalId);
}

console.log({autoScrollEnabled})
return ()=>{
  clearInterval(intervalId)
}
},[autoScrollEnabled])

  const [Index,setIndex]=useState<number>(0)
    // useEffect(()=>{
    //     pagerViewRef.current?.setPage(Index);
    // },[Index]);


     useFocusEffect(
          useCallback(() => {
            // Runs when the screen is focused
            return () => {//when user leave the screen should turn it off
            setVisible(false);
            };
          }, [])
        );
  return (
    <>
    <StatusBar hidden={visible} />
    <Animated.View style={[styles.container, { transform: [{ translateX }] ,height:height+statusBarHeight
    }
    ]
    }>
      {/* Header */}
      
      <View style={[globStyle.flexItem, globStyle.flexBetween,{padding:10}]}>
        <TouchableOpacity onPress={()=>{
          setVisible(false)
        }} style={styles.iconButton}>
          <AntDesign name="close" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity>
          <View style={[globStyle.flexItem,globStyle.flexCenter]}>
        <AntDesign size={18}color={Colors.white} name='scan1'/>
        </View>
          <Text style={[styles.text]}>Find Similar</Text>
        </TouchableOpacity>
      </View>
      {/* Image Background */}
       {/* <PagerView onPageSelected={handlePageChange} ref={pagerViewRef}  style={styles.backgroundImage} initialPage={0}>
       {photos.slice(0,1).map((e:string,i:number)=><Pressable key={i+Date.now()} style={{height:"100%",width:"100%"}} onPress={()=>{
setShowPlayerButton(true);
fireAfterStop(()=>{
setShowPlayerButton(false);
},3000);
       }}>
        <ImageBackground  imageStyle={{height:"100%"}} source={{uri:e}} style={{height:"100%",width:"100%", ...StyleSheet.absoluteFillObject,display:"flex",alignItems:"center",justifyContent:"center"}}>
        {showImagePlayerButton && <TouchableOpacity onPress={()=>{
          setAutoScrollEnabled(!autoScrollEnabled)
        }} style={styles.iconButton}>
          <FontAwesome name={!autoScrollEnabled ? "play":"pause"} size={30} color={Colors.black} />
        </TouchableOpacity>}

            <Text style={styles.indexText}>
                  {Index + 1}/{photos?.length||0}
                </Text>
      </ImageBackground>
      </Pressable>)}
            </PagerView> */}


{/* 
      <Pressable style={{height:"100%",width:"100%"}} onPress={()=>{
setShowPlayerButton(true);
fireAfterStop(()=>{
setShowPlayerButton(false);
},3000);
       }}>
        <ImageBackground  imageStyle={{height:"100%"}} source={require("../../assets/AdsImage.jpg")} style={{height:"100%",width:"100%", ...StyleSheet.absoluteFillObject,display:"flex",alignItems:"center",justifyContent:"center"}}>
        {showImagePlayerButton && <TouchableOpacity onPress={()=>{
          setAutoScrollEnabled(!autoScrollEnabled)
        }} style={styles.iconButton}>
          <FontAwesome name={autoScrollEnabled ? "play":"pause"} size={30} color={Colors.black} />
        </TouchableOpacity>}
      </ImageBackground>
      </Pressable> */}




      
<View>
      {/* Presenter Buttons */}
      <View style={[globStyle.flexItem,globStyle.flexCenter,{height:48}]}>
      <Presenter_Buttons clickCallback={()=>{
        setVisible(false);
      }} black buttons={buttons} setActive={setActive} activeIndex={activeIndex} />
      </View>
      <BR height={20}/>

      {/* Bottom Buttons */}
      <ImageBottomButtons />
      </View>
    </Animated.View>
    </>

  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 0, 0, 0.97)',
    zIndex: 9999,
    top:0,
    height,
    width,
    left:0,
    position:"absolute",
    display:"flex",
    justifyContent:"space-between",
    gap:10,
    paddingVertical:10
  },
  iconButton: {
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: 'rgba(240, 231, 231, 0.24)',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor:"rgba(196, 176, 176, 0.42)",
    borderWidth:2
  },
  text: {
    textAlign: 'center',
    color: Colors.lightGray,
    fontSize: 10,
    
  },
  backgroundImage: {
   
    position:"relative",
    backgroundColor:Colors.black,
    width: '100%',
    height: '50%', // Covers half the screen
    justifyContent: 'center',
    alignItems: 'center',
  },
  indexText: {
    display:"flex",
    color: '#fff',
    left:0,
    bottom:0,
    margin:10,
position:"absolute",
    backgroundColor: 'hsla(0, 2.30%, 8.40%, 0.46)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    fontSize: 14,
    zIndex:999
  }
});

export default ImageGalaryDisplay;
