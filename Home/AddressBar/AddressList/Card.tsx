import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Dimensions,
} from "react-native";
import API from "../../../constants/BackendAPI";
import { useSelector, useDispatch } from "react-redux";
const windowWidth = Dimensions.get("window").width;
import { SetAddress, SetAddressId } from "../../../Redux/Stores/appSettings";

type CardProps = {
  id: string | number;
  name: string;
  address: string;
  state: string;
  country: string;
  phone: string;
  city: string;
  set_default: number;
  onSelect: () => void;
};

const Card = ({
  id,
  name,
  address,
  state,
  country,
  phone,
  city,
  set_default,
  onSelect,
}: CardProps) => {
  const navigation = useNavigation();
  const userID = useSelector((data: any) => data.appState.userID);
  const [stateX, setStateX] = useState();
  const [isLoading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const updateAddress = async (id: string | number) => {
    console.log("Updating address with ID:", id);
    const requestOptions = {
      method: "POST",
      Accept: "application/json",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: `${id}`, userID: `${userID}` }),
    };

    try {
      const response = await fetch(
        `${API.BASE_URL}/setdefaultaddress`,
        requestOptions
      );
      const data = await response.json();
      setStateX(data);
      onSelect(); // Call the onSelect function to refresh the address list
      dispatch(SetAddress(address));
      dispatch(SetAddressId(id));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity
      style={{
        flex: 1,
        backgroundColor: "white",
        margin: 5,
        marginRight: 5,
        height: Platform.OS === "ios" ? windowWidth * 0.35 : windowWidth * 0.35,
        borderRadius: 1,
        borderColor: `${set_default === 1 ? "#4CAF50" : "#E4E4E4"}`,
        borderWidth: 1.5,
        width: Platform.OS === "ios" ? windowWidth * 0.38 : windowWidth * 0.38,
      }}
      onPress={() => updateAddress(id)}
    >
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.address}>{address}</Text>
      <Text style={styles.city}>{city}</Text>
      <Text style={styles.state}>{state}</Text>
      <Text style={styles.country}>{country}</Text>
      <Text style={styles.phone}>{phone}</Text>

      {set_default === 1 ? (
        <Text
          style={{
            fontWeight: "700",
            color: "#4CAF50",
            marginTop:
              Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.025,
            marginLeft:
              Platform.OS === "ios" ? windowWidth * 0.23 : windowWidth * 0.22,
          }}
        >
          Default
        </Text>
      ) : (
        <Text></Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  name: {
    fontSize: Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.025,
    marginTop: 5,
    fontWeight: "600",
    marginLeft: 5,
  },
  address: {
    fontSize: Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.028,
    marginTop: 5,
    fontWeight: "600",
    marginLeft: 5,
  },
  city: {
    fontSize: Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.025,
    marginTop: 5,
    fontWeight: "600",
    marginLeft: 5,
  },
  state: {
    fontSize: Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.025,
    marginTop: 1,
    fontWeight: "600",
    marginLeft: 5,
  },
  country: {
    fontSize: Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.025,
    marginTop: 5,
    fontWeight: "600",
    marginLeft: 5,
  },
  phone: {
    fontSize: Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.025,
    marginTop: 5,
    fontWeight: "600",
    marginLeft: 5,
  },
});

export default Card;
