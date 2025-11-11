import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons";
import { Feather } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { selectCartTotalItems } from "util/selectors/cart";
import { AppDispatch } from "Redux/store";
import React from "react";
import { syncCartWithServer } from "Redux/thunks/cart.thunks";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TabLayout() {
  const iconSize = 20; // Set a default icon size
  const dispatch = useDispatch<AppDispatch>();
  const userID = useSelector((data: any) => data.appState.userID);
  const totalItems = useSelector(selectCartTotalItems("mainCart"));
  const hasSyncedRef = React.useRef(false);

  React.useEffect(() => {
    if (userID && !hasSyncedRef.current) {
      hasSyncedRef.current = true;
      dispatch(syncCartWithServer(userID));
      console.log("Syncing cart for userID:", userID);
    }
  }, [userID, dispatch]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "rgb(255,145,0)", // iOS blue
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="category"
        options={{
          title: "Category",
          tabBarIcon: ({ color }) => (
            <AntDesign name="appstore-o" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: "Messages",
          //tabBarBadge: 3,
          tabBarIcon: ({ color, size, focused }) => (
            <AntDesign name="message1" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarBadgeStyle: {
            backgroundColor: "rgb(255,145,0)",
            color: "#fff",
          },
          tabBarIcon: ({ color, size, focused }) => (
            <AntDesign name="shoppingcart" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="user-circle" size={iconSize} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
