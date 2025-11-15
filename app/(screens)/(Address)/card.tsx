import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, Platform, Dimensions } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { AddressService } from "services/address/address";
import { useRouter } from "expo-router";
import { SetAddress, SetAddressId } from "../../../Redux/Stores/appSettings";
import Feather from "@expo/vector-icons/Feather";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Button from "../../../components/Address/Button";
import { Loading } from "components/ActivityIndicator/Loading";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const Card = ({ id, address, city, phone, is_default, data }) => {
  const dispatch = useDispatch();
  const userID = useSelector((data: any) => data.appState.userID);
  const [state, setState] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const router = useRouter();

  const setAsDefault = async () => {
    setLoading(true);
    try {
      const response = await AddressService.setAsDefault({ id, userID });
      console.log(response);
      if (response.success) {
        dispatch(SetAddress(response.data.address));
        dispatch(SetAddressId(response.data.addressId));
        router.replace("/(screens)/(Address)/YourAddresses");
      } else {
        alert("Failed to set address as default");
      }
    } catch (error) {
      console.error("Error setting default address:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteAddress = async () => {
    setDeleteLoading(true);
    try {
      const response = await AddressService.deleteAddress(id);
      console.log(response);
      if (response.success) {
        router.replace("/(screens)/(Address)/YourAddresses");
      } else {
        alert("Failed to delete address");
      }
    } catch (error) {
      console.error("Error deleting address:", error);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <View style={style.card}>
      <View style={style.cardTextContainer}>
        <Entypo name="address" size={15} color="black" />
        <Text>:</Text>
        <Text numberOfLines={1} style={style.cardText}>
          {address}
        </Text>
      </View>
      <View style={style.cardTextContainer}>
        <FontAwesome5 name="city" size={15} color="black" />
        <Text>:</Text>
        <Text numberOfLines={1} style={style.cardText}>
          {city}
        </Text>
      </View>
      <View style={style.cardTextContainer}>
        <Feather name="phone" size={15} color="black" />
        <Text>:</Text>
        <Text numberOfLines={1} style={style.cardText}>
          {phone}
        </Text>
      </View>
      <View style={style.buttonContainer}>
        <View style={style.buttonCard}>
          <Button
            title={"Edit"}
            iconName="user"
            iconColor="red"
            onPress={() =>
              router.push({
                pathname: "/EditAddress",
                params: {
                  id: data.id,
                  address: data.address,
                  name: data.name,
                  label: data.label,
                  phone: data.phone,
                  postalCode: data.postal_code,
                  city: data.city,
                },
              })
            }
          />
        </View>
        <View style={style.buttonCard}>
          {deleteLoading ? (
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                marginTop: 1,
                marginLeft:
                  Platform.OS === "ios" ? windowWidth * 0.1 : windowWidth * 0.1,
                marginRight:
                  Platform.OS === "ios" ? windowWidth * 0.1 : windowWidth * 0.1,
              }}
            >
              <Loading marginBottom={10} marginTop={1} size={"small"} />
            </View>
          ) : (
            <Button
              title={"Delete"}
              iconName="user"
              iconColor="red"
              onPress={() => deleteAddress()}
            />
          )}
        </View>
        <View style={style.buttonCard}>
          {loading ? (
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                marginTop: 1,
                marginLeft:
                  Platform.OS === "ios" ? windowWidth * 0.1 : windowWidth * 0.1,
                marginRight:
                  Platform.OS === "ios" ? windowWidth * 0.1 : windowWidth * 0.1,
              }}
            >
              <Loading marginBottom={10} marginTop={1} size={"small"} />
            </View>
          ) : (
            <Button
              title={"Set as Default"}
              iconName="user"
              iconColor="red"
              onPress={() => setAsDefault()}
            />
          )}
        </View>
        <View style={style.buttonCard}>
          {is_default ? (
            <Text
              style={{
                fontWeight: "500",
                color: "#35b239ff",
                marginTop: 8,
                marginLeft:
                  Platform.OS === "ios"
                    ? windowWidth * 0.13
                    : windowWidth * 0.13,
              }}
            >
              Default
            </Text>
          ) : (
            <Text></Text>
          )}
        </View>
      </View>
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
  cardText: {
    color: "black",
    fontSize:
      Platform.OS === "ios" ? windowHeight * 0.0165 : windowHeight * 0.015,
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

export default Card;

// onPress={()=>navigation.navigate("editaccount",{"id":state.id,"name":state.name,"address":state.address,"state":state.state,"country":state.country,"phone":state.phone})}
