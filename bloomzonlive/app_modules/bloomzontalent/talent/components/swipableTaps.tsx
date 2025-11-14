import { Animated, Dimensions, Pressable, TouchableOpacity } from "react-native";
import EpisodesList from "./episodesList";
import SeasonDetails from "./sessonDetails";
import { SceneMap, TabView } from "react-native-tab-view";
import { memo, useMemo, useState } from "react";
import { Box, useColorModeValue } from "native-base";
import { height, width } from "../../../../glob/style";
import { Colors } from "../../../../constants/Colors";
import { useSelector } from "react-redux";
import { blozomTalentState } from "../../../../redux/slices/bloomzonTalentSlice";


const initialLayout = {
  width: width,
  height:height
};
const renderScene = SceneMap({
  list: EpisodesList,
  details:SeasonDetails ,

});

const  SwipableTaps=()=> {
  const {CurrentSession,currentVideosList}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

    const [index, setIndex] = useState(0);
    const routes = useMemo(()=>{
      let name='Episodes';
// console.log({currentVideosList})
      switch(currentVideosList){
case 'videos':
  name="Episodes"
  break;
case 'trailers':
  name="Trailers"
  break;
case "WatchParty":
  name="Watch Party"
  break;
default:
  name="Episodes"
  break;
      }

      console.log("fina name",name,currentVideosList)
     return   [{
      key: 'list',
      title: `${name} (${CurrentSession?.[currentVideosList]?.length || 0})`
    }, {
      key: 'details',
      title: 'More Details'
    }]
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
        return <Box borderBottomWidth="3" borderColor={borderColor} flex={1} alignItems="center" p="3">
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

export default memo(SwipableTaps)