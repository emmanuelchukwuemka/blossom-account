import React, { memo, useMemo, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Box } from "native-base";
import { useSelector } from "react-redux";
import { Colors } from "../../../constants/Colors";
import RegistryList from "./RegistryList";
import FriendsRegistryList from "./FriendsRegistryList";

const SwipableHomeHeadingTapsIos = () => {//deprecated
  const [activeTab, setActiveTab] = useState("list");

  const tabs = useMemo(
    () => [
      { key: "list", title: "Your Lists", component: <RegistryList /> },
      { key: "friendsList", title: "Your Friend's Lists", component: <FriendsRegistryList /> },
    ],
    []
  );

  return (
    <View style={{ flex: 1 }}>
      {/* Tabs Header */}
      <ScrollView horizontal style={{ height: 50 }}>
        <Box flexDirection="row" style={{ borderBottomWidth: 4, borderBottomColor: Colors.lighterGray }}>
          {tabs.map((tab,index:number) => {
            const isActive = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key+index.toString()}
                style={{
                  borderBottomWidth: 3,
                  borderBottomColor: isActive ? Colors.color2 : Colors.lighterGray,
                  padding: 10,
                }}
                onPress={() => setActiveTab(tab.key)}
              >
                <Text style={{ color: isActive ? Colors.color2 : Colors.gray, fontWeight: isActive ? "bold" : "normal" }}>
                  {tab.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </Box>
      </ScrollView>

      {/* Render Active Component */}
      <View style={{ flex: 1 }}>{tabs.find((tab) => tab.key === activeTab)?.component}</View>
    </View>
  );
};

export default memo(SwipableHomeHeadingTapsIos);