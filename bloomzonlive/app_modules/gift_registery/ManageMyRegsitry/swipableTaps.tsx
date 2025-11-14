import { Animated, Dimensions, Platform, Pressable, ScrollView, TouchableOpacity } from "react-native";
import { SceneMap, TabView } from "react-native-tab-view";
import { memo, useEffect, useMemo, useState } from "react";
import { Box, useColorModeValue } from "native-base";
import { useDispatch, useSelector } from "react-redux";
import { current } from "@reduxjs/toolkit";
import { height, width } from "../../../glob/style";
import Home from "./swipableScreens/home";
import AddGift from "./swipableScreens/addGifts";
import GiftCardFunds from "./swipableScreens/giftCardFunds";
import ThankYouMessage from "./swipableScreens/thankYouMessage";
import { blozomRegistryState, setCurrentManageRegistryScreenIndex } from "../../../redux/slices/giftRegistrySlice";
import { Colors } from "../../../constants/Colors";
import AddedGifts from "./swipableScreens/addedGifts";
import Settings from "./swipableScreens/Settings";


const initialLayout = {
  width: width,
  height:height
};
const renderScene = SceneMap({
  home:Home,
  addGifts:AddGift,
  giftCardFunds:GiftCardFunds,
  thankYouMessage:ThankYouMessage,
  added:AddedGifts,
  settings:Settings
});
interface props{
    // setCurrentProp:(prop:number)=>void
}
const  SwipableTaps:React.FC<props>=({})=> {
 
    const [index, setIndex] = useState(0);
    const {currentManageRegistryScreenIndex,myShoppingList}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry) 
   

    // home:Home,
    // addGifts:AddGift,
    // giftCardFunds:GiftCardFunds,
    // thankYouMessage:ThankYouMessage
    const routes = useMemo(()=>([{
      key: 'home',
      title: 'Home'
    }, {
      key: 'addGifts',
      title: "Add Gifts"
    },
    {
        key: 'giftCardFunds',
        title: "Gift Cards Funds"
      },
      {
        key: 'thankYouMessage',
        title: "Thank You Message"
      },
      {
        key: 'added',
        title: `Added (${myShoppingList.length})`
      },
      {
        key: 'settings',
        title: `Settings`
      }
])
  ,[index,myShoppingList])


  const dispatch=useDispatch()
  useEffect(()=>{
 setIndex(currentManageRegistryScreenIndex-1||0);
  },[currentManageRegistryScreenIndex])


  const renderTabBar = (props:any) => {
    // console.log(props.navigationState.routes);
    const inputRange = props.navigationState.routes.map((x:any, i:number) => i);
    return <ScrollView horizontal style={{height:50,maxHeight:50}}><Box flexDirection="row" style={{gap:4,borderBottomColor:Colors.lightGray,borderBottomWidth:2,maxHeight:50}} justifyContent={"center"} key={Date.now().toString()}>
        {props.navigationState.routes.map((route:any, i:number) => {
        const opacity = props.position.interpolate({
          inputRange,
          outputRange: inputRange.map((inputIndex:any) => inputIndex === i ? 1 : 0.5)
        });
        const color = index === i ? Colors.yellow :Colors.lightGray;

        return <TouchableOpacity key={i+""+Date.now()} style={{borderRadius:2,borderBottomWidth:2,borderBottomColor:color,padding:10,transform:[{translateY:2}]}} onPress={() => {
        if(Platform.OS==="ios"){
dispatch(setCurrentManageRegistryScreenIndex(i+1))

        } 
        else{
          dispatch(setCurrentManageRegistryScreenIndex(i+1))
        }

          }}>
                <Animated.Text style={{
              color:index === i ? color:Colors.gray,
              fontWeight:i===index ? "bold":undefined,
              textAlign:"right",
            }}>{route.title}</Animated.Text>
              </TouchableOpacity>
      })}
      </Box>
      </ScrollView>
  };
  return <TabView swipeEnabled={Platform.OS!=='ios'} overScrollMode={'never'} navigationState={{
    index,
    routes
  }} renderScene={renderScene} renderTabBar={renderTabBar} onIndexChange={(index:number)=>{
    if(Platform.OS==='ios'){
      dispatch(setCurrentManageRegistryScreenIndex(index+1))
   
    }
    else{
    dispatch(setCurrentManageRegistryScreenIndex(index+1))
    }
  }} initialLayout={initialLayout} style={{
  }} />
}

export default memo(SwipableTaps)