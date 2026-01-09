// App.tsx
import React, { useEffect, useState } from 'react';
import BloomzonTvMain from './app_modules/bloomzon-tv/main';
import BloomzonTVScreen from './app_modules/bloomzon-tv/screens/BloomzonTV';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import BloomzonReels, { avater } from './app_modules/bloomzon-reels/screens/BloomzonReels';
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context"
import ReelsScrollable from './app_modules/bloomzon-reels/screens/ReelsScrollable';
import useUser from './hooks/useUser';
import ReeluserProfile from './app_modules/bloomzon-reels/screens/ReeluserProfile';
import ViewReel from './app_modules/bloomzon-reels/screens/ViewReel';
import LiveStream from './app_modules/bloomzon-live/components/LiveStream';
import BloomzonliveHome from './app_modules/bloomzon-live/screens/bloomzonliveHome';
import FaqAskQuestions from './app_modules/bloomzon-live/components/home/FaqAskQuestions';
import { SECONDARY_COLOR } from './app_modules/bloomzon-trueview/constant/colors';
import { NativeBaseProvider } from 'native-base';
import IncomingCall from './app_modules/voice-call/screens/IncommingCall';
import CallScreen from './app_modules/voice-call/screens/CallScreen';
import CallLogsScreen from './app_modules/voice-call/screens/CallLogs';
import SheduleCall from './app_modules/voice-call/screens/ShceduleCall';
import BidShowHome from './app_modules/bidshow/screens/bidShowHome';
import BidShowLiveScreen from './app_modules/bidshow/screens/BidShowLiveScreen';
import { useRouter } from 'expo-router';
/**@deprecated BloomzonLiveHomeRoutes */
export const BloomzonLiveHomeRoutes=()=>{
const router = useRouter();
  const { user } = useUser();

  return (
    <SafeAreaView style={{flex:1}}>
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={() => router.push("/bloomzon-tv")}>
        <Text style={styles.text}>Bloomzon TV</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/bloomzon-reels")}>
        <Text style={styles.text}>Reels</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/bloomzon-live")}>
        <Text style={styles.text}>Live</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/bloomzon-trueview")}>
        <Text style={styles.text}>True View</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/voice-call/call",
            params:{call_data: JSON.stringify({
              receiverName: "Calling tester",
              receiverProfilePicture: avater,
              receiverId: 4,
            })},
          })
        }
      >
        <Text style={styles.text}>Call Someone</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/voice-call/logs")}>
        <Text style={styles.text}>Call Logs</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/bidshow")}>
        <Text style={styles.text}>Bid Show</Text>
      </TouchableOpacity>
    </View>
      </SafeAreaView>

  )
}

const styles=StyleSheet.create({
  textColor:{color:"white",textAlign:"center"},
  button:{
    width:"100%",
    marginTop:10,
    borderRadius:20,
    backgroundColor:"black",
    padding:10
  },
  container: { flex: 1, padding: 20 },
  
  text: { color: "white", textAlign: "center" },
})
// export default function App() {//deprecated methods
  /**
   * Note : maintain naming as camel casing
   */
  
  // return (<></>
//     <SafeAreaProvider>
//       <NativeBaseProvider>
//     <Provider store={store}>
//       <NavigationContainer>
//       <IncomingCall />
//         <Stack.Navigator initialRouteName="Home" id={undefined}>
//           {/* <Stack.Screen name="Home" component={Home} options={{ title: 'bloomzon live..' }} /> */}
//           <Stack.Screen name="BloomzonTvHome" component={BloomzonTVScreen} options={{ title: 'Test live streaming',headerShown:false }} />
//           <Stack.Screen name="BloomzonReels" component={ReelsScrollable} options={{ title: 'Reels',headerShown:false,
          
//              headerStyle: {
//         backgroundColor: "#000",
//       },
//       headerTintColor: "#fff",            // text / icons color in header
   
//            }} />
// <Stack.Screen
//         name="BloomzonTrueView"
//         component={AppStack}
//         options={({ route }) => {
//           const routeName =
//             getFocusedRouteNameFromRoute(route) ?? "TrueViewScreen";
//           return {
//             tabBarLabel: "TrueView",
//             tabBarBadge: "Live",
//             tabBarBadgeStyle: {
//               backgroundColor: "rgba(45, 198, 83, 0.25)",
//               fontSize: 8,
//               paddingHorizontal: 5,
//               color: SECONDARY_COLOR,
//             },
//             headerShown: false,
//             tabBarStyle:
//               routeName !== "TrueViewScreen" ? { display: "none" } : undefined,
//           };
//         }}
//       />



//            <Stack.Screen name="ReelUserProfile" component={ReeluserProfile} options={{ title: 'Reels',headerShown:false}}/>
//            <Stack.Screen name="ViewReel" component={ViewReel}  options={{ title: 'Reels',headerShown:false}}/>
//            <Stack.Screen name="LiveStream" component={LiveStream} options={{ title: 'bloomzon live streaming',headerShown:false}}/>
//         <Stack.Screen name="bloomzonliveHome" component={BloomzonliveHome} options={{ title: 'bloomzon live home',headerShown:false}}/>
//         <Stack.Screen name="FaqAskQuestions" component={FaqAskQuestions} options={{ title: 'bloomzon live faq',headerShown:false}}/>
//         {/* call screen */}
//         <Stack.Screen name="Call" component={CallScreen} options={{ title: 'Call',headerShown:false}}/>
//         <Stack.Screen name="CallLogs" component={CallLogsScreen} options={{ title: 'Call',headerShown:false}}/>
//         <Stack.Screen name="ScheduleCall" component={SheduleCall} options={{ title: 'Call',headerShown:false}}/>
//        {/* bidshow screens */}

// <Stack.Screen name="BidShowHome"
// component={BidShowHome}
// options={{ title: 'Bid Show',headerShown:false}}
// />

// <Stack.Screen name="BidShowLive"
// component={BidShowLiveScreen}
// options={{ title: 'Bid Show Live',headerShown:false}}
// />

// {/* bidshow screens ends here  */}
//         </Stack.Navigator>
//     </NavigationContainer>
//     </Provider>
//       </NativeBaseProvider>

//     </SafeAreaProvider>

  // )
// }
