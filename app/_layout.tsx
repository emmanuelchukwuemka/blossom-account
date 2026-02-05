import { Slot, Stack } from 'expo-router';
import { store } from "../Redux/store";
import { Provider } from "react-redux";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";

import { SafeAreaProvider } from 'react-native-safe-area-context';
import IncomingCall from 'bloomzonlive/app_modules/voice-call/screens/IncommingCall';
import { Appearance } from 'react-native';
import SheetIos from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SheetIos';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SelectedProductListener from 'bloomzonlive/app_modules/gift_registery/components/SelectedProductListener';
import VoiceSearchListener from 'bloomzonlive/app_modules/SearchBar-Audio-Image/VoiceSearch';
import { BackHandler } from 'react-native';
import { useSelector } from "react-redux";
import { RootState } from "../Redux/store";

let persistor = persistStore(store)

//debugin mode
if (!(BackHandler as any).removeEventListener) {//some libraries like react-native-safe-area-context uses BackHandler.removeEventListener which is deprated so we have to wait for them to update before this error go away
  (BackHandler as any).removeEventListener = (...args: any) => {
    // console.warn('🚨 Deprecated BackHandler.removeEventListener called with:', args);
    // console.trace();
  };
}

export default function RootLayout() {
  Appearance.setColorScheme("light");//force light mode
  
  return (
    <SafeAreaProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="login" />
                <Stack.Screen name="home" />
                <Stack.Screen name="account-settings" />
              </Stack>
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
