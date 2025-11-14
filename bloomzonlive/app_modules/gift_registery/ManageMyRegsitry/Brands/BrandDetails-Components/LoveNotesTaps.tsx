import { Animated, Dimensions, Pressable, TouchableOpacity } from "react-native";
import { SceneMap, TabView } from "react-native-tab-view";
import { memo, useMemo, useState } from "react";
import { Box, useColorModeValue } from "native-base";

import { useSelector } from "react-redux";
import { blozomTalentState } from "../../../../../redux/slices/bloomzonTalentSlice";
import { height, width } from "../../../../../glob/style";
import { Colors } from "../../../../../constants/Colors";
import LoveNotesReceived from "./LoveNotesReceived";
import LoveNotesGiven from "./LoveNotesGiven";


const initialLayout = {
  width: width,
  height:height
};
const renderScene = SceneMap({
  received:LoveNotesReceived,
  given:LoveNotesGiven,

});

const  LoveNotesTaps=()=> {
  const {CurrentSession,currentVideosList}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

    const [index, setIndex] = useState(0);
    const routes = useMemo(()=>{
     return   [{
      key: 'received',
      title: 'Received'
    },
    {
      key: 'given',
      title: `Given`
    }
  ]
  },[CurrentSession,currentVideosList])
  const renderTabBar = (props:any) => {
    const inputRange = props.navigationState.routes.map((x:any, i:number) => i);
    return <Box flexDirection="row" key={Date.now().toString()}>
        {props.navigationState.routes.map((route:any, i:number) => {
        const opacity = props.position.interpolate({
          inputRange,
          outputRange: inputRange.map((inputIndex:any) => inputIndex === i ? 1 : 0.5)
        });
        const color = index === i ? Colors.yellow :Colors.gray;
        const borderColor = index === i ? Colors.yellow :"#efefef";
        return <Box key={i+Date.now()} borderBottomWidth="3" borderColor={borderColor} flex={1} alignItems="center" p="3">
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

  return <TabView navigationState={{
    index,
    routes
  }} renderScene={renderScene} renderTabBar={renderTabBar} onIndexChange={setIndex} initialLayout={initialLayout} style={{
    // marginTop: StatusBar.currentHeight
  }} />
}

export default memo(LoveNotesTaps)