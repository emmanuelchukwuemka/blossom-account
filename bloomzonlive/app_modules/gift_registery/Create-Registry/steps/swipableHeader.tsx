import { Animated, Dimensions, Pressable, TouchableOpacity } from "react-native";
import { SceneMap, TabView } from "react-native-tab-view";
import { ComponentType, memo, useEffect, useMemo, useState } from "react";
import { Box, useColorModeValue } from "native-base";
import { useDispatch, useSelector } from "react-redux";
import { height, width } from "../../../../glob/style";
import Step1 from "./step1";
import Step2 from "./step2";
import Step3 from "./step3";
import Step4 from "./step4";
import { Colors } from "../../../../constants/Colors";
import { blozomRegistryState, setCurrentStepIndex } from "../../../../redux/slices/giftRegistrySlice";
import { current } from "@reduxjs/toolkit";


const initialLayout = {
  width: width,
  height:height
};
const renderScene = SceneMap({
  step1:Step1 as ComponentType<any>,
  step2:Step2 as ComponentType<any>,
  step3:Step3 as ComponentType<any>,
  step4:Step4 as ComponentType<any>

});
interface props{
    // setCurrentProp:(prop:number)=>void
}
const  RegistrySwipableHeadingTaps:React.FC<props>=({})=> {
 
    const [index, setIndex] = useState(0);
    const {currentStepIndex}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry) 
    useEffect(()=>{
  setIndex(currentStepIndex-1);
    },[currentStepIndex])
    const routes = useMemo(()=>([{
      key: 'step1',
      title: `Step1`
    }, {
      key: 'step2',
      title: "Step2"
    },
    {
        key: 'step3',
        title: "Step3"
      },
      {
        key: 'step4',
        title: "Step4"
      }
])
  ,[index])


  const dispatch=useDispatch()
  // useEffect(()=>{
    // setCurrentProp(index+1)
  // },[index])


  const renderTabBar = (props:any) => {
    // console.log(props.navigationState.routes);
    const inputRange = props.navigationState.routes.map((x:any, i:number) => i);
    return <Box flexDirection="row" style={{gap:4}} justifyContent={"center"} key={Date.now().toString()}>
        {props.navigationState.routes.map((route:any, i:number) => {
        const opacity = props.position.interpolate({
          inputRange,
          outputRange: inputRange.map((inputIndex:any) => inputIndex === i ? 1 : 0.5)
        });
        const color = index === i ? Colors.color2 :Colors.lightGray;
        // const borderColor = index === i ? Colors.color2 :Colors.lighterGray;
        return <TouchableOpacity key={i+""+Date.now()} style={{width:13,height:13,borderRadius:6.5,backgroundColor:color}} onPress={() => {
          dispatch(setCurrentStepIndex(index+1))
          }}>
                <Animated.Text style={{
              color,
              fontWeight:i===index ? "bold":undefined,
              textAlign:"right",
            }}></Animated.Text>
              </TouchableOpacity>
      })}
      </Box>
  };
  return <TabView navigationState={{
    index,
    routes
  }} renderScene={renderScene} renderTabBar={renderTabBar} onIndexChange={(index:number)=>{
    dispatch(setCurrentStepIndex(index+1))
  }} initialLayout={initialLayout} style={{
    // marginTop: StatusBar.currentHeight
  }} />
}

export default memo(RegistrySwipableHeadingTaps)