import { Slot } from 'expo-router';
import { store } from "../Redux/store";
import { Provider } from 'react-redux'
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";


let persistor = persistStore(store)

export default function RootLayout() {

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Slot screenOptions={{ headerShown: false }} />
      </PersistGate>
    </Provider>
  )
 
}
