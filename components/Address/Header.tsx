import React,{useState} from "react";
import {Text, StyleSheet,TouchableOpacity,View,Platform,Dimensions} from "react-native";
import { useRouter,useNavigation } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const windowHeight = Dimensions.get('window').height;



const Header = ({ title = "" }) =>{
        const router = useRouter();

    
    

        return ( 
      <View style={styles.container}>
          {/* Left: Back button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={()=>router.back()}
            hitSlop={10}
          >
            <MaterialCommunityIcons
              name="keyboard-backspace"
              size={32}
              color="black"
            />
          </TouchableOpacity>
    
          {/* Center: Title */}
          <View style={styles.titleWrapper}>
            <Text numberOfLines={1} style={styles.title}>
              {title}
            </Text>
          </View>
    
          {/* Right spacer to balance layout */}
          <View style={styles.rightSpacer} />
        </View>
     );
}
const styles = StyleSheet.create({
      container: {
    backgroundColor: "powderblue",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: Platform.OS === "ios" ? 100 : 80
  },

  backButton: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 30 : 20
  },

  titleWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
       paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 30 : 20
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "black"
  },

  rightSpacer: {
    width: 43 // same width as back button area
  }
  });
 
export default Header;