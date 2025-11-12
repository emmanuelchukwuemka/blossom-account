import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Dimensions,
} from "react-native";
import { ScrollView } from "react-native-virtualized-view";
import AccountHeader from "../../components/AccountHeader";
import AccountScrollableHeader from "../../components/AccountScrollHeader";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { FontAwesome } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { useDispatch, useSelector } from "react-redux";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import { setAvatar } from "../../Redux/Stores/appSettings";
import { Loading } from "../../components/ActivityIndicator/Loading";
import AccountService from "../../services/account/accountService";
import { syncCartWithServer } from "Redux/thunks/cart.thunks";
import { AppDispatch } from "Redux/store";

const AccountMenu = () => {
  const navigation = useRouter();
  const [userdata, setUserData] = useState();
  const [isLoading, setLoading] = useState(true);
  const dispatch = useDispatch<AppDispatch>();
  const userID = useSelector((data: any) => data.appState.userID);
  const userType = useSelector((data: any) => data.appState.userType);

  const FetchUserData = async () => {
    setLoading(true);
    try {
      const response = await AccountService.profile(userID);
      setUserData(response.data);
      dispatch(setAvatar(response.data.picture));
    } catch (error) {
      //setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchUserData();
    console.log("userID==>", userID);
  }, []);

  return (
    <View style={style.container}>
      <AccountHeader />
      {isLoading ? (
        <Loading size="large" marginBottom={0} color="#F5F5F5" />
      ) : (
        <View></View>
      )}
      <ScrollView onScrollEndDrag={() => FetchUserData()}>
        <AccountScrollableHeader />
        <View style={style.container1}>
          <TouchableOpacity
            style={style.button}
            onPress={() => navigation.navigate("/(view)/youraccount")}
          >
            <FontAwesome name="user-circle-o" size={24} color="orange" />
            <Text style={style.buttonText}>Your Account</Text>
          </TouchableOpacity>

          <View style={style.container1}>
            <TouchableOpacity
              style={style.button}
              //onPress = {() => navigation.navigate("SaveForLater")}
              onPress={() => navigation.navigate("/coming-soon")}
            >
              <FontAwesome5 name="clipboard-list" size={24} color="orange" />
              <Text style={style.buttonText}>Your List/Favourite</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={style.container1}>
          <TouchableOpacity
            style={style.button}
            //onPress = {() => navigation.navigate("buyagain")}
            onPress={() => navigation.navigate("/coming-soon")}
          >
            <MaterialCommunityIcons
              name="file-document-multiple"
              size={24}
              color="orange"
            />
            <Text style={style.buttonText}>Buy Again</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={style.button}
            // onPress = {() => navigation.navigate("YourOrder")}
            onPress={() => navigation.navigate("/coming-soon")}
          >
            <FontAwesome name="shopping-cart" size={24} color="blue" />
            <Text style={style.buttonText}>Your Order</Text>
          </TouchableOpacity>
        </View>
        <View style={style.container1}>
          <TouchableOpacity
            style={style.button}
            //onPress = {() => navigation.navigate("CurrencyDropDown")}
            onPress={() => navigation.navigate("/coming-soon")}
          >
            <AntDesign name="idcard" size={24} color="red" />
            <Text style={style.buttonText}>Following</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={style.button}
            onPress={() => navigation.navigate("/coming-soon")}
          >
            <MaterialCommunityIcons
              name="wallet-giftcard"
              size={24}
              color="orange"
            />
            <Text style={style.buttonText}>Gift Cards</Text>
          </TouchableOpacity>
        </View>

        <View style={style.container1}>
<<<<<<< HEAD
        <TouchableOpacity
             style = {style.button}
            onPress = {() => navigation.navigate("/(screens)/Product/browseHistory/BrowseHistory")}
=======
          <TouchableOpacity
            style={style.button}
            // onPress = {() => navigation.navigate("browsehistory")}
>>>>>>> with-cart
          >
            <MaterialCommunityIcons name="timetable" size={24} color="red" />
            <Text style={style.buttonText}>Browse History</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={style.button}
            // onPress = {() => navigation.navigate("SFL")}
          >
            <MaterialCommunityIcons
              name="content-save-check-outline"
              size={24}
              color="orange"
            />
            <Text style={style.buttonText}>Your sub & save</Text>
          </TouchableOpacity>
        </View>

        <View style={style.container1}>
          <TouchableOpacity
            style={style.button}
            //onPress = {() => navigation.navigate("CurrencyDropDown")}
            onPress={() => navigation.navigate("/coming-soon")}
          >
            <FontAwesome5 name="laptop-house" size={24} color="red" />
            <Text style={style.buttonText}>Auto-Buy List</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={style.button}
            onPress={() => navigation.navigate("/coming-soon")}
          >
            <MaterialIcons name="card-giftcard" size={24} color="orange" />
            <Text style={style.buttonText}>Gift Setup</Text>
          </TouchableOpacity>
        </View>

        <View style={style.container1}>
          <TouchableOpacity
            style={style.button}
            onPress={() => navigation.navigate("/(view)/Terms")}
          >
            <MaterialIcons name="note-alt" size={24} color="red" />
            <Text style={style.buttonText}>Terms & Conditions</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={style.button}
            onPress={() => navigation.navigate("/(view)/Terms")}
          >
            <MaterialIcons name="policy" size={24} color="orange" />
            <Text style={style.buttonText}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>

        <View style={style.container1}>
          {userType === "Buyers" ? <></> : <></>}
        </View>
        <View style={{ marginTop: 250 }}></View>
      </ScrollView>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    backgroundColor: "powderblue",
    flex: 1,
  },
  container1: {
    flexDirection: "row",
    alignContent: "center",
  },
  button: {
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    padding: Platform.OS === "ios" ? windowWidth * 0.05 : windowWidth * 0.05,
    borderRadius:
      Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
    borderColor: "rgba(255, 255, 255, 0.7)",
    borderWidth: 1,
    width: Platform.OS === "ios" ? windowWidth * 0.45 : windowWidth * 0.45,
    margin: Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.025,
    marginBottom:
      Platform.OS === "ios" ? windowWidth * 0.001 : windowWidth * 0.001,
    marginRight:
      Platform.OS === "ios" ? windowWidth * 0.001 : windowWidth * 0.001,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "normal",
    color: "black",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.035 : windowWidth * 0.035,
    marginTop: Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
  },
  ordercontainer: {
    marginTop: 10,
  },
  DropdownContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: windowWidth * 0.92,
    height: windowWidth * 0.11,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    borderColor: "rgba(255, 255, 255, 0.7)",
    borderWidth: 0,
    marginTop: windowWidth * 0.02,
    marginLeft: windowWidth * 0.03,
  },
  DropDownText: {
    color: "black",
    fontSize: windowWidth * 0.035,
    fontWeight: "bold",
    marginLeft: windowWidth * 0.03,
  },
});
export default AccountMenu;
