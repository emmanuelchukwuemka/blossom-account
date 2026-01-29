import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Colors } from "../../../../constants/Colors";

interface TabProps {
  tabs: string[];
  onChange?: (tab: any) => void;
  tabIndex?:number

}

const Tabs: React.FC<TabProps> = ({ tabs, onChange,tabIndex}) => {
  const [activeTab, setActiveTab] = useState<string>(tabs[0]);
useEffect(() => {
  console.log("should reset active tab",tabIndex);

if(typeof tabIndex=='number' && tabs?.[tabIndex]){
  setActiveTab(tabs[tabIndex])
}
else{
  console.log("tab index not found",tabIndex);
}  
},[tabIndex]);

  const handlePress = (tab: string) => {
    setActiveTab(tab);
    onChange?.(tab);
    
  };

  return (
    <View
      style={styles.container}
    >
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[
            styles.tab,
            activeTab === tab ? styles.activeTab : styles.inactiveTab,
          ]}
          onPress={() => handlePress(tab)}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === tab ? styles.activeText : styles.inactiveText,
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor:Colors.color,
    height:50,
    paddingVertical:10,
    width:'100%',
    display:'flex',
    justifyContent:"space-between",
    alignItems:'center',
    flexDirection:"row"
  },
  tab: {
    width:"30%",
    paddingVertical: 8,
    paddingHorizontal: 18,
    marginRight: 10,
    height:35
  },
  activeTab: {
    borderBottomWidth:3,
    borderBottomColor:Colors.primary
  },
  inactiveTab: {
    
  },
  tabText: {
    fontSize: 14,
    textAlign:'center',
    fontWeight: "600",
  },
  activeText: {
    fontWeight:"400",
    color: Colors.primary,
  },
  inactiveText: {
    color: "#333",
  },
});

export default Tabs;
