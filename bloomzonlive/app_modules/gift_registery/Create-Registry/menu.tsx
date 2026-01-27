import { Feather } from "@expo/vector-icons";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import globStyle, { width } from "../../../glob/style";
import MenuListCard, { MenuListCardWithChildren } from "./menuListCard";
import { Colors } from "../../../constants/Colors";
import useEndpointData from "../../blozomSearch/Hooks/useEndpointData";
import useUser from "../../blozomSearch/Hooks/useUser";
import { useDispatch } from "react-redux";
import { setCurrentManageRegistryScreenIndex, setCurrentRegistryData } from "../../../redux/slices/giftRegistrySlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";


export interface menuDataProps{
    name:string,
click?:()=>void,
children?:menuDataProps[],
style?:React.CSSProperties|any
}
const RegistryMenu = () => {
  const {user}=useUser();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const animatedHeight = useRef(new Animated.Value(0)).current; // Initial height
  const animatedOpacity = useRef(new Animated.Value(0)).current; // Initial opacity
  const {loading,data,error,fetchData}=useEndpointData(`/registry-app/registry/?userId=${user?.id||null}`)
  const menuItems = [
    "Wedding Registry",
    "Move Vantexin Gift",
    "View all registries & gift lists",
    "Find a registry or gift list",
    "Create a registry or gift list",
    "Help",
  ];

  const dispatch=useDispatch();
const menuData=useMemo(()=>{
  const _=[
    {
        name:"Your registries & gift Lists",
        style:{
            color:Colors.color2
        },
        children:data.map((e:any)=>{
    return        {
          name:e.name,
          click:async ()=>{
            dispatch(setCurrentRegistryData(e));

                      dispatch(setCurrentManageRegistryScreenIndex(0))
            await AsyncStorage.setItem("currentRegistryId", (e.id || "").toString());
            // navigation.navigate("ManageMyRegistry" as never);
            router.push("/registry-screens/manage-my-registry" as never)
          }
      }
    })
  
    },
    {
        name:"Find a registry or gift list",
        click:()=>{
          // navigation.navigate("CreateRegistry" as never)
          router.push("/registry-screens/create-registry" as never)
        }
    },
    {
        name:"Create registry or gift list",
        click:()=>{
          // navigation.navigate("CreateRegistry" as never)
          router.push("/registry-screens/create-registry" as never)

        }
    },
    {
        name:"Help",
        click:()=>{

        }
    },
];
return _;
},[data])

  useEffect(() => {
    if (isOpen) {
      // Animate dropdown open
      Animated.parallel([
        Animated.timing(animatedHeight, {
          toValue: menuItems.length * 50, // Each item height is 50
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(animatedOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Animate dropdown close
      Animated.parallel([
        Animated.timing(animatedHeight, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(animatedOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isOpen]);

  return (
    <View style={{ position: "relative" }}>
      {/* Menu Trigger */}
      <TouchableOpacity
        onPress={() => {
          setIsOpen(!isOpen);
        }}
        style={[globStyle.flexItem, globStyle.flexGap5, globStyle.alignCenter]}
      >
        <Text style={{ fontWeight: "bold" }}>{isOpen ? "Close" : "Menu"}</Text>
        <Feather
          style={{ fontWeight: "bold" }}
          size={18}
          name={!isOpen ? "chevron-down" : "chevron-up"}
        />
      </TouchableOpacity>

      {/* Animated Dropdown Menu */}
      <Animated.View
        style={[
          styles.dropdown,
          {
            //height: animatedHeight, // Bind animated height
            opacity: animatedOpacity, // Bind animated opacity
          },
        ]}
      >
        {menuData.map((item, index) => {
            if((item?.children||[]).length>0)return <MenuListCardWithChildren item={item} key={index} setIsOpen={setIsOpen}/>
            return (
         <MenuListCard key={index} item={item} setIsOpen={setIsOpen}/>
        )
})}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  dropdown: {
    position: "absolute",
    top: 40, // Position below the button
    left: 0,
    backgroundColor: "white",
    borderRadius: 5,
    paddingHorizontal: 15,
    shadowColor: Colors.gray,
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 30,
    zIndex: 100,
    minWidth: width - width / 4,
    marginLeft: -((width - width / 4) - 60),
    overflow: "hidden", // Ensure content is clipped during animation
  },

});

export default RegistryMenu;
