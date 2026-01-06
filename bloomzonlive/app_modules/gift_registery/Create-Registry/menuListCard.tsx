import React, { useRef, useState } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { menuDataProps } from "./menu";
import { Feather } from "@expo/vector-icons";
import globStyle from "../../../glob/style";

interface props {
  item: menuDataProps;
  setIsOpen: (newVal: boolean) => void;
}
const MenuListCard: React.FC<props> = ({ item, setIsOpen }) => {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={() => {
        if (item.click) item.click();
        if (!item.children) setIsOpen(false); // Close menu after selection
      }}
    >
      <Text style={styles.menuText}>{item.name} </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  menuItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuText: {
    fontSize: 14,
    color: "black",
  },
});
export default MenuListCard;


interface Props {
  item: menuDataProps;
  setIsOpen: (newVal: boolean) => void;
}

export const MenuListCardWithChildren: React.FC<Props> = ({ item, setIsOpen }) => {
  const [childrenOpen, setChildrenOpen] = useState<boolean>(false);
  const animatedOpacity = useRef(new Animated.Value(0)).current; // Initial opacity

  const toggleChildren = () => {
    setChildrenOpen(!childrenOpen);

    Animated.timing(animatedOpacity, {
      toValue: childrenOpen ? 0 : 1, // Toggle opacity
      duration: 300, // Animation duration
      useNativeDriver: true, // Use native driver for performance
    }).start();
  };

  return (
    <View style={[styles.menuItem, item.style]}>
      <TouchableOpacity
        style={[
          globStyle.flexItem,
          globStyle.flexGap5,
          childrenOpen
            ? {
                height: 40,
                width: "100%",
                padding: 2,
              }
            : {
                width: "100%",
              },
        ]}
        onPress={() => {
          if (item.click) item.click();
          setChildrenOpen(!childrenOpen);
          toggleChildren(); // Trigger the animation
        }}
      >
        <Text style={[styles.menuText, item.style]}>
          {item.name}{" "}
          <Feather
            style={{ fontWeight: "bold" }}
            size={18}
            name={!childrenOpen ? "chevron-down" : "chevron-up"}
          />
        </Text>
      </TouchableOpacity>

      {childrenOpen && (
        <Animated.View
          style={{
            paddingLeft: 20,
            opacity: animatedOpacity, // Bind opacity to the animated value
          }}
        >
          {item?.children?.map((e: any, i: number) => (
            <MenuListCard setIsOpen={(e:boolean)=>{console.log(
                "do something or open screen"
            )}} item={e} key={i} />
          ))}
        </Animated.View>
      )}
    </View>
  );
};

