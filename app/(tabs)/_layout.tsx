import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';

export default function TabLayout() {

   const iconSize = 20; // Set a default icon size
  return (
    <Tabs   screenOptions={{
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
      name="cart"
    
      options={{
        title: 'Cart',
        tabBarBadge: 0,
        tabBarIcon: ({ color, size, focused }) => (
          <AntDesign name="shoppingcart" size={iconSize} color={color} />
        ),
      }}
    />
      <Tabs.Screen 
      name="account"
      options={{
        title: 'Account',
        tabBarIcon: ({ color }) => (
            <FontAwesome5 name="user-circle" size={iconSize} color={color} />
        ),
      }} />
    </Tabs>
  );
}