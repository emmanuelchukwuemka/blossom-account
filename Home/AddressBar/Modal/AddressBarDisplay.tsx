import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Pressable,
  Platform,
  Dimensions,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  SetAddressId,
  setModalVisible,
  SetAddress,
} from "../../../Redux/Stores/appSettings";
import { EvilIcons } from "@expo/vector-icons";
import { iOSFont, AndroidFont } from "../../../assets/fonts/Fonts";
import API from "../../../constants/BackendAPI";
import { Loading } from "../../../components/ActivityIndicator/Loading";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import { M } from "../../../components/Styles/style";

interface AddressBarDisplayProps {
  bg?: string;
  color?: string;
}

const AddressBarDisplay = ({ bg, color }: AddressBarDisplayProps) => {
  interface RootState {
    appState: {
      refreshHome: boolean;
      userID: string;
      Address: string;
      AddressId: number;
    };
  }

  const refreshHome = useSelector(
    (data: RootState) => data.appState.refreshHome
  );
  const userID = useSelector((data: RootState) => data.appState.userID);
  const Address = useSelector((data: RootState) => data.appState.Address);
  const AddressId = useSelector((data: RootState) => data.appState.AddressId);
  const [isLoading, setLoading] = useState(true);
  interface AddressData {
    set_default: number;
    address: string;
    // add other properties if needed
  }
  const [data, setData] = useState<AddressData[]>([]);
  const [address, setAddress] = useState("");
  const dispatch = useDispatch();

  const FetchAddress = async () => {
    setLoading(true);
    try {
      const requestOptions = {
        method: "POST",
        Accept: "application/json",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: `${userID}` }),
      };
      const response = await fetch(
        `${API.BASE_URL}/youraddresses`,
        requestOptions
      );
      const res = await response.json();
      setData(res);

      const add = data.filter((data) => data.set_default === 1);
      setAddress(add[0].address);

      dispatch(SetAddress(address));
      dispatch(SetAddressId(AddressId));
    } catch (error) {
      //setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchAddress();
  }, [refreshHome]);

  return (
    <View
      style={{
        backgroundColor: "white",
        height:
          Platform.OS === "ios" ? windowHeight * 0.04 : windowHeight * 0.04,
      }}
    >
      {isLoading ? (
        <Loading
          color="rgba(0, 181, 204,0.18)"
          marginTop={M(0.02)}
          marginBottom={0}
        />
      ) : (
        <Pressable
          onPress={() => {
            dispatch(setModalVisible(true));
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              height:
                Platform.OS === "ios"
                  ? windowHeight * 0.04
                  : windowHeight * 0.04,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <View style={styles.icon}>
              <EvilIcons
                name="location"
                size={
                  Platform.OS === "ios"
                    ? windowWidth * 0.05
                    : windowWidth * 0.05
                }
                color="black"
              />
            </View>
            <Text
              style={{
                color: color,
                fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
                fontSize:
                  Platform.OS === "ios"
                    ? windowWidth * 0.038
                    : windowWidth * 0.038,
              }}
            >
              Deliver to{" "}
            </Text>
            <Text
              style={{
                color: "black",
                fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
                fontSize:
                  Platform.OS === "ios"
                    ? windowWidth * 0.035
                    : windowWidth * 0.035,
              }}
            >
              - {Address || "No address set"}
            </Text>
          </View>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(0, 181, 204,0.18)",
    height: Platform.OS === "ios" ? windowHeight * 0.04 : windowHeight * 0.04,
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.04 : windowWidth * 0.05,
    marginRight:
      Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
  },
});

export default AddressBarDisplay;
