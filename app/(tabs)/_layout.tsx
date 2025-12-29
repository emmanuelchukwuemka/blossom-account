import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons";
import { Feather } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { selectCartTotalItems } from "util/selectors/cart";
import { useGetCartQuery, useSelectAllMutation } from '../../Redux/Stores/cartApi'
import { AppDispatch } from "Redux/store";
import React from "react";


export default function TabLayout() {
  const iconSize = 20; // Set a default icon size
  const dispatch = useDispatch<AppDispatch>();
  const userID = useSelector((data: any) => data.appState.userID);
  const { data: cart = [], isLoading } = useGetCartQuery(userID)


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
            <AntDesign name="appstore" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: "Messages",
          //tabBarBadge: 3,
          tabBarIcon: ({ color, size, focused }) => (
            <AntDesign name="message" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarBadge: cart.length > 0 ? cart.length : 0,
          tabBarBadgeStyle: {
            backgroundColor: "rgb(255,145,0)",
            color: "#fff",
          },
          tabBarIcon: ({ color, size, focused }) => (
            <AntDesign name="shopping-cart" size={iconSize} color={color} />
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
