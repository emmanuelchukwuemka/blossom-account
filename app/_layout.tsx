import { Slot } from 'expo-router';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { store } from "../Redux/store";
import { Provider } from "react-redux";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import IncomingCall from 'bloomzonlive/app_modules/voice-call/screens/IncommingCall';
import SheetIos from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SheetIos';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SelectedProductListener from 'bloomzonlive/app_modules/gift_registery/components/SelectedProductListener';
import VoiceSearchListener from 'bloomzonlive/app_modules/SearchBar-Audio-Image/VoiceSearch';
import { BackHandler, Platform } from 'react-native';
import { useSelector } from "react-redux";
import { RootState } from "../Redux/store";
import { logger, LogCategories, setupGlobalErrorHandlers } from '../utils/logger';

// Import tab screens
import HomeTab from './(tabs)/home';
import SearchTab from './(tabs)/search';
import CartTab from './(tabs)/cart';
import AccountTab from './(tabs)/account';

// Import additional screens
import LoginScreen from './login';
import AccountSettingsScreen from './account-settings';

// Import account settings screens
import SecurityScreen from './Account/AccountSettings/Security';
import PrivacyScreen from './Account/AccountSettings/Privacy';
import NotificationsScreen from './Account/AccountSettings/Notifications';
import ThemeScreen from './Account/AccountSettings/Theme';
import LanguageScreen from './Account/AccountSettings/Language';
import ProfileScreen from './Account/AccountSettings/ManageProfile';

const Tab = createBottomTabNavigator();
const MainStack = createNativeStackNavigator();

let persistor = persistStore(store)

//debugin mode
if (!(BackHandler as any).removeEventListener) {//some libraries like react-native-safe-area-context uses BackHandler.removeEventListener which is deprated so we have to wait for them to update before this error go away
  (BackHandler as any).removeEventListener = (...args: any) => {
    // console.warn('🚨 Deprecated BackHandler.removeEventListener called with:', args);
    // console.trace();
  };
}

// Initialize logging when the app starts
logger.info(LogCategories.APP, 'Bloomzon App initializing...', {
  platform: Platform.OS,
  timestamp: new Date().toISOString(),
});

// Setup global error handlers
setupGlobalErrorHandlers();

logger.info(LogCategories.APP, 'App components mounted successfully');

export default function RootLayout() {
  logger.debug(LogCategories.NAVIGATION, 'RootLayout rendered');
  
  return (
    <SafeAreaProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <SafeAreaView style={{ flex: 1 }}>
                <MainStack.Navigator id="RootStack" screenOptions={{ headerShown: false }}>
                  <MainStack.Screen name="MainTabs">
                    {() => (
                      <Tab.Navigator
                        id="MainTabNavigator"
                        screenOptions={({ route }) => ({
                          tabBarIcon: ({ focused, color, size }) => {
                            let iconName = 'home';

                            if (route.name === 'Home') {
                              iconName = focused ? 'home' : 'home-outline';
                            } else if (route.name === 'Search') {
                              iconName = focused ? 'search' : 'search-outline';
                            } else if (route.name === 'Cart') {
                              iconName = focused ? 'cart' : 'cart-outline';
                            } else if (route.name === 'Account') {
                              iconName = focused ? 'person' : 'person-outline';
                            }

                            return <Ionicons name={iconName as any} size={size} color={color} />;
                          },
                          tabBarActiveTintColor: '#007AFF',
                          tabBarInactiveTintColor: 'gray',
                          tabBarStyle: {
                            backgroundColor: '#fff',
                            borderTopColor: '#e0e0e0',
                            borderTopWidth: 1,
                          },
                          headerShown: false,
                        })}
                      >
                        <Tab.Screen 
                          name="Home" 
                          component={HomeTab}
                          options={{ title: 'Home' }}
                        />
                        <Tab.Screen 
                          name="Search" 
                          component={SearchTab}
                          options={{ title: 'Search' }}
                        />
                        <Tab.Screen 
                          name="Cart" 
                          component={CartTab}
                          options={{ title: 'Cart' }}
                        />
                        <Tab.Screen 
                          name="Account" 
                          component={AccountTab}
                          options={{ title: 'Account' }}
                        />
                      </Tab.Navigator>
                    )}
                  </MainStack.Screen>
                  
                  <MainStack.Screen 
                    name="Login" 
                    component={LoginScreen}
                    options={{ title: 'Login' }}
                  />
                  
                  <MainStack.Screen 
                    name="AccountSettings" 
                    component={AccountSettingsScreen}
                    options={{ title: 'Account Settings' }}
                  />
                  
                  {/* Account Settings Screens */}
                  <MainStack.Screen 
                    name="Profile" 
                    component={ProfileScreen}
                    options={{ title: 'Profile' }}
                  />
                  <MainStack.Screen 
                    name="Security" 
                    component={SecurityScreen}
                    options={{ title: 'Security' }}
                  />
                  <MainStack.Screen 
                    name="Privacy" 
                    component={PrivacyScreen}
                    options={{ title: 'Privacy' }}
                  />
                  <MainStack.Screen 
                    name="Notifications" 
                    component={NotificationsScreen}
                    options={{ title: 'Notifications' }}
                  />
                  <MainStack.Screen 
                    name="Theme" 
                    component={ThemeScreen}
                    options={{ title: 'Theme' }}
                  />
                  <MainStack.Screen 
                    name="Language" 
                    component={LanguageScreen}
                    options={{ title: 'Language' }}
                  />
                </MainStack.Navigator>
                </SafeAreaView>
              {/* global listeners  */}
              <IncomingCall />
              <SelectedProductListener />
              <VoiceSearchListener />
              <SheetIos />
              {/* end global listeners */}
            </PersistGate>
          </Provider>
        </GestureHandlerRootView>
    </SafeAreaProvider>
  )
}
