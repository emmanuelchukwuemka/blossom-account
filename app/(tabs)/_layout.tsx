import { Tabs } from "expo-router"
import { AntDesign, Feather, FontAwesome5 } from "@expo/vector-icons"
import { useSelector } from "react-redux"
import { useGetCartQuery } from "../../Redux/Stores/cartApi"
import React from "react"

export default function TabLayout() {
  const iconSize = 20

  // ✅ ALWAYS RUN HOOKS
  const userID = useSelector((state: any) => state.appState.userID)
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn)

  // ✅ SAFE: always pass a number
  const {
    data: cart = [],
  } = useGetCartQuery(Number(userID) || 0)

  // ✅ compute badge safely
  const cartCount =
    isLoggedIn && Array.isArray(cart) ? cart.length : 0

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "rgb(255,145,0)",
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
          tabBarIcon: ({ color }) => (
            <AntDesign name="message" size={iconSize} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: "rgb(255,145,0)",
            color: "#fff",
          },
          tabBarIcon: ({ color }) => (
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
  )
}