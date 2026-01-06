import { Tabs } from "expo-router"
import { AntDesign, Feather, FontAwesome5 } from "@expo/vector-icons"
import { useSelector } from "react-redux"
import { useGetCartQuery } from "../../Redux/Stores/cartApi"
import React from "react"

export default function TabLayout() {
  const iconSize = 20

 
  const userID = useSelector((state: any) => state.appState.userID)
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn)


  const {
    data: cart = [],
  } = useGetCartQuery(Number(userID) || 0)

  const cartCount =
    isLoggedIn && Array.isArray(cart) ? cart.length : 0

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: 'rgb(255,145,0)', // iOS blue
      }} >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => (
                <Feather name="home" size={iconSize} color={color} />
            ),
          }}
  
        />
        <Tabs.Screen
          name="category"
          
          options={{
            title: 'Category', 
            tabBarIcon: ({ color }) => (
               <AntDesign name="appstore-o" size={iconSize} color={color} />
            ),
          }}
        />

          <Tabs.Screen
          name="trueview"
          
          options={{
            title: 'TrueView', 
            tabBarIcon: ({ color }) => (
               <AntDesign name="eyeo" size={iconSize} color={color} />
            ),
          }}
        />


          <Tabs.Screen
      name="messages"
    
      options={{
        title: 'Messages',
        //tabBarBadge: 3,
        tabBarIcon: ({ color, size, focused }) => (
          <AntDesign name="message1" size={iconSize} color={color} />
        ),
      }}
    />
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
            <AntDesign name="appstore1" size={iconSize} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="messages"
        options={{
          title: "Messages",
          tabBarIcon: ({ color }) => (
            <AntDesign name="message1" size={iconSize} color={color} />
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
  )
}