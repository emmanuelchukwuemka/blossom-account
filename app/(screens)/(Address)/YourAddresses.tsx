import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Modal,
  Text,
  View,
  Platform,
  Dimensions,
  Pressable,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSelector, useDispatch } from "react-redux";
import { AddressService } from "services/address/address";
import { Loading } from "components/ActivityIndicator/Loading";
import Header from "../../../components/Address/Header";
import LoginRedirect from "../../../components/LoginRedirect";
import Card from "./card";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const YourAddresses = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((data: any) => data.appState.isLoggedIn);
  const userID = useSelector((data: any) => data.appState.userID);
  const [state, setState] = useState<any[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [isLoading2, setLoading2] = useState(true);

  const getAddress = async () => {
    setLoading(true);
    try {
      const response = await AddressService.getAddress(userID);
      if (response.data) {
        console.log("address=>", response.data);
        setState(response.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAddress();
  }, []);

  useEffect(() => {}, [state]);

  const DisplayAddress = () => {
    return (
      <View>
        {state.length !== 0 ? (
          <>
            <FlatList
              data={state}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <Card
                  id={item.id}
                  address={item.address}
                  city={item.city}
                  phone={item.phone}
                  is_default={item.is_default}
                  data={item}
                />
              )}
              showsVerticalScrollIndicator={true}
              ListFooterComponent={<View style={{ height: 500 }} />}
            />
          </>
        ) : (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            No address found
          </Text>
        )}
      </View>
    );
  };

  return (
    <View style={{ height: "100%" }}>
      <Header />
      <View>
        <Text style={style.YourAddressesText}>Your Adresses</Text>

        <TouchableOpacity
          onPress={() => router.navigate("/(screens)/(Address)/AddNewAddress")}
        >
          <View style={style.addNewAddressContainer}>
            <Text style={style.AddNewAddressesText}>Add a new address</Text>
            <Ionicons name="chevron-forward" size={24} color="black" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.navigate("/(screens)/(Address)/AddNewAddress")}
        >
          <View style={style.addNewAddressContainer}>
            <Text style={style.AddNewAddressesText}>
              Add a new pickup location
            </Text>
            <Ionicons name="chevron-forward" size={24} color="black" />
          </View>
        </TouchableOpacity>
        <Text style={style.PersonalAddressesText}>Personal Addresses</Text>
      </View>
      {isLoggedIn ? (
        <>
          {isLoading ? (
            <Loading marginBottom={0} marginTop={200} size={"large"} />
          ) : (
            <DisplayAddress />
          )}
        </>
      ) : (
        <LoginRedirect />
      )}
    </View>
  );
};

const style = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "rgba(210, 215, 211, 1)",
    height: Platform.OS === "ios" ? windowWidth * 0.4 : windowWidth * 0.45,
    marginTop:
      Platform.OS === "ios" ? windowHeight * 0.001 : windowHeight * 0.001,
    marginBottom:
      Platform.OS === "ios" ? windowHeight * 0.01 : windowHeight * 0.01,
    width: Platform.OS === "ios" ? windowWidth * 0.9 : windowWidth * 0.9,
    marginLeft:
      Platform.OS === "ios" ? windowHeight * 0.02 : windowHeight * 0.02,
    borderRadius: 10,
    padding: 10,
    display: "flex",
    justifyContent: "space-between",
  },
  container: {
    backgroundColor: "rgba(0, 181, 204,0.18)",
    height: Platform.OS === "ios" ? windowWidth * 0.04 : windowWidth * 0.04,
    flexDirection: "row",
    alignItems: "center",
  },
  YourAddressesText: {
    color: "black",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.04 : windowWidth * 0.04,
    fontWeight: "bold",
    margin: Platform.OS === "ios" ? windowHeight * 0.02 : windowHeight * 0.02,
  },
  addNewAddressContainer: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "rgba(210, 215, 211, 1)",
    height: Platform.OS === "ios" ? windowHeight * 0.07 : windowHeight * 0.07,
    marginTop:
      Platform.OS === "ios" ? windowHeight * 0.001 : windowHeight * 0.001,
    marginBottom:
      Platform.OS === "ios" ? windowHeight * 0.01 : windowHeight * 0.01,
    width: Platform.OS === "ios" ? windowWidth * 0.9 : windowWidth * 0.9,
    marginLeft:
      Platform.OS === "ios" ? windowHeight * 0.02 : windowHeight * 0.02,
    alignContent: "center",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
  },
  AddNewAddressesText: {
    color: "black",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.03 : windowWidth * 0.03,
    fontWeight: "bold",
    margin: Platform.OS === "ios" ? windowHeight * 0.02 : windowHeight * 0.02,
  },
  PersonalAddressesText: {
    color: "black",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.04 : windowWidth * 0.04,
    fontWeight: "bold",
    margin: Platform.OS === "ios" ? windowHeight * 0.02 : windowHeight * 0.02,
  },
  name: {
    color: "black",
    fontSize:
      Platform.OS === "ios" ? windowHeight * 0.018 : windowHeight * 0.018,
    fontWeight: "bold",
    marginLeft: Platform.OS === "ios" ? windowHeight * 0.0 : windowHeight * 0.0,
  },
  address: {
    color: "black",
    fontSize:
      Platform.OS === "ios" ? windowHeight * 0.015 : windowHeight * 0.015,
    fontWeight: "400",
    marginLeft: Platform.OS === "ios" ? windowHeight * 0.0 : windowHeight * 0.0,
    margin: Platform.OS === "ios" ? windowHeight * 0.015 : windowHeight * 0.015,
  },
  cardText: {
    color: "black",
    fontSize:
      Platform.OS === "ios" ? windowHeight * 0.0165 : windowHeight * 0.015,
    fontWeight: "400",
    marginLeft: Platform.OS === "ios" ? windowHeight * 0.0 : windowHeight * 0.0,
    marginTop: 3,
  },
  city: {
    color: "black",
    fontSize:
      Platform.OS === "ios" ? windowHeight * 0.015 : windowHeight * 0.015,
    fontWeight: "400",
    marginLeft: Platform.OS === "ios" ? windowHeight * 0.0 : windowHeight * 0.0,
    marginTop: 3,
  },
  postal_code: {
    color: "black",
    fontSize:
      Platform.OS === "ios" ? windowHeight * 0.015 : windowHeight * 0.015,
    fontWeight: "400",
    marginLeft: Platform.OS === "ios" ? windowHeight * 0.0 : windowHeight * 0.0,
    marginTop: 3,
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "row",
  },
  buttonCard: {
    margin: Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
  },
  cardTextContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
});

export default YourAddresses;

// onPress={()=>navigation.navigate("editaccount",{"id":state.id,"name":state.name,"address":state.address,"state":state.state,"country":state.country,"phone":state.phone})}
