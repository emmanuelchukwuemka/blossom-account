import { Animated, Dimensions, Platform, Pressable, TouchableOpacity } from "react-native";

import { SceneMap, TabView } from "react-native-tab-view";
import { useCallback, useState } from "react";
import { Box, useColorModeValue } from "native-base";
import { height, width } from "../../../glob/style";
import { Colors } from "../../../constants/Colors";
import Invention from "./Invention";
import StoreNav from "./components/nav";
import Fashion from "./Fashion";
import SheetIos from "../../blozomSearch/CountryProductsView/SheetIos";
import { useDispatch } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setProductStyle } from "../../../redux/slices/bloomzonTalentSlice";
import { useFocusEffect } from "expo-router";


const initialLayout = {
  width: width,
  height:height
};
const renderScene = SceneMap({
  fashion: Fashion,
  invention:Invention 

});

export default function SwipableTaps() {
    const [index, setIndex] = useState(0);
    const [routes] = useState([{
      key: 'fashion',
      title: 'Fashion'
    }, {
      key: 'invention',
      title: 'Invention'
    }])



    const dispatch=useDispatch();
    
    
    
       useFocusEffect(
          useCallback(() => {
            const get=async()=> {
              const style=  await AsyncStorage.getItem("storeStyleType")
                dispatch(setProductStyle((style||"block") as 'block'));
               }
               get();
          }, [])
        );


  const renderTabBar = (props:any) => {
    const inputRange = props.navigationState.routes.map((x:any, i:number) => i);
    return <Box flexDirection="row"  key={Date.now()}>
        {props.navigationState.routes.map((route:any, i:number) => {
        const opacity = props.position.interpolate({
          inputRange,
          outputRange: inputRange.map((inputIndex:any) => inputIndex === i ? 1 : 0.5)
        });
        const color = index === i ? Colors.yellow :Colors.gray;
        const borderColor = index === i ? Colors.yellow :"#efefef";
        return <Box key={i+""+Date.now()} borderBottomWidth="3" borderColor={borderColor} flex={1} alignItems="center" p="3">
              <TouchableOpacity onPress={() => {
            setIndex(i);
          }}>
                <Animated.Text style={{
              color,
              fontWeight:i===index ? "bold":undefined
            }}>{route.title}</Animated.Text>
              </TouchableOpacity>
            </Box>
      })}
      </Box>
  };

  return <>
  <StoreNav/>
  <TabView navigationState={{
    index,
    routes
  }}  renderScene={renderScene} renderTabBar={renderTabBar} onIndexChange={setIndex} initialLayout={initialLayout} style={{
     backgroundColor:"white"
  }} />
  {Platform.OS=='ios' && <SheetIos/>} 

  </>
}