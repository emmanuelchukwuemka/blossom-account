import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Colors } from "../../../constants/Colors";
import Home from "./swipableScreens/home";
import AddGift from "./swipableScreens/addGifts";
import GiftCardFunds from "./swipableScreens/giftCardFunds";
import ThankYouMessage from "./swipableScreens/thankYouMessage";
import AddedGifts from "./swipableScreens/addedGifts";
import { useSelector } from "react-redux";
import { blozomRegistryState } from "../../../redux/slices/giftRegistrySlice";
import Settings from "./swipableScreens/Settings";
import Box from "util/custom/box";

const SwipableTabsIos = () => {
  const [activeTab, setActiveTab] = useState("home");
  const { myShoppingList} = useSelector(
    (state: { blozomRegistry: blozomRegistryState }) => state.blozomRegistry
  );


  // useEffect(()=>{
  //   if(tabs[currentManageRegistryScreenIndex-1]?.key)setActiveTab(tabs[currentManageRegistryScreenIndex-1]?.key)
  //     console.log("taps changes to ",currentManageRegistryScreenIndex)
  // },[currentManageRegistryScreenIndex])
  const tabs = useMemo(
    () => [
      { key: "home", title: "Home", component: <Home /> },
      { key: "addGifts", title: "Add Gifts", component: <AddGift /> },
      { key: "giftCardFunds", title: "Gift Cards Funds", component: <GiftCardFunds /> },
      { key: "thankYouMessage", title: "Thank You Message", component: <ThankYouMessage /> },
      { key: "added", title: `Added (${myShoppingList.length})`, component: <AddedGifts /> },
      { key: "settings", title: `Settings`, component: <Settings /> },
    ],
    [myShoppingList.length]
  );

  return (
    <View style={{ flex: 1 }}>
      {/* Tabs Header */}
      <ScrollView horizontal style={{ height: undefined}} showsHorizontalScrollIndicator>
        <Box flexDirection="row" style={{ gap: 4}}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key+""+Date.now()}
                style={{
                  borderBottomWidth: isActive ? 2:0,
                  borderBottomColor: isActive ? Colors.yellow :undefined,
                  padding: 10,
                }}
                onPress={() => setActiveTab(tab.key)}
              >
                <Text style={{ color: isActive ? Colors.yellow : Colors.gray, fontWeight: isActive ? "bold" : "normal" }}>
                  {tab.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </Box>
      </ScrollView>

      {/* Render Active Component */}
      <View style={{ flex: 1 }}>
        {tabs.find((tab) => tab.key === activeTab)?.component}
      </View>
    </View>
  );
};

export default SwipableTabsIos;
