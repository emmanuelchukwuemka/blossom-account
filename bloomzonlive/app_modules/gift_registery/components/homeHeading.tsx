import { Animated, Dimensions, Pressable, TouchableOpacity } from "react-native";
import { SceneMap, TabView } from "react-native-tab-view";
import { memo, useMemo, useState } from "react";
import { Box, useColorModeValue } from "native-base";
import { useSelector } from "react-redux";
import { height, width } from "../../../glob/style";
import RegistryList from "./RegistryList";
import FriendsRegistryList from "./FriendsRegistryList";
import { Colors } from "../../../constants/Colors";


const initialLayout = {
  width: width,
  height:height
};
const renderScene = SceneMap({
  list:RegistryList,
  friendsList:FriendsRegistryList

});

const  SwipableHomeHeadingTaps=()=> {
 
    const [index, setIndex] = useState(0);
    const routes = useMemo(()=>([{
      key: 'list',
      title: `Your Lists`
    }, {
      key: 'friendsList',
      title: "Your Friend's Lists"
    }])
  ,[index])
  const renderTabBar = (props:any) => {
    // console.log(props.navigationState.routes);
    const inputRange = props.navigationState.routes.map((x:any, i:number) => i);
    return <Box flexDirection="row" style={{borderBottomColor:Colors.lighterGray,borderBottomWidth:4}} key={Date.now().toString()}>
        {props.navigationState.routes.map((route:any, i:number) => {
        const opacity = props.position.interpolate({
          inputRange,
          outputRange: inputRange.map((inputIndex:any) => inputIndex === i ? 1 : 0.5)
        });
        const color = index === i ? Colors.color2 :Colors.gray;
        const borderColor = index === i ? Colors.color2 :Colors.lighterGray;
        return <Box  borderBottomWidth="3" borderColor={borderColor}  style={{
            padding:10,
            justifyContent:"flex-start",
            transform:[{translateY:3}]
        }} key={i}>
              <TouchableOpacity onPress={() => {
            setIndex(i);
          }}>
                <Animated.Text style={{
              color,
              fontWeight:i===index ? "bold":undefined,
              textAlign:"right",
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

export default memo(SwipableHomeHeadingTaps)