import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Box } from "native-base";
import { Colors } from "../../../constants/Colors";
import GiftCardFunds from "./swipableScreens/giftCardFunds";
import AddedGifts from "./swipableScreens/addedGifts";
import { useSelector } from "react-redux";
import { blozomRegistryState } from "../../../redux/slices/giftRegistrySlice";
import AddedGiftsGuest from "./swipableScreens/addGiftsGuest";

const SwipableTabsGuestUserIos = () => {
  const [activeTab, setActiveTab] = useState("addGifts");
  const { myShoppingList,guestShoppingList } = useSelector(
    (state: { blozomRegistry: blozomRegistryState }) => state.blozomRegistry
  );

  const tabs = useMemo(
    () => [
      { key: "addGifts", title: "Gifts", component: <AddedGiftsGuest /> },
      { key: "giftCardFunds", title: "Gift Card Funds", component: <GiftCardFunds /> },
      { key: "added", title: `Your Shoppings (${guestShoppingList.length})`, component: <AddedGifts /> },
    ],
    [guestShoppingList.length]
  );

  return (
    <View style={{ flex: 1 }}>
      {/* Tabs Header */}
      <ScrollView horizontal style={{ height: 50,width:"100%" }}>
        <Box flexDirection="row" style={{ gap: 4,minWidth:"100%" }}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={{
                  // borderBottomWidth: 2,
                  // borderBottomColor: isActive ? Colors.yellow : Colors.lightGray,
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

export default SwipableTabsGuestUserIos;
