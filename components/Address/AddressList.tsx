import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Card from "./AddressListCard";
import ManageAddressBook from "./ManageAddress";
import { useSelector, useDispatch } from "react-redux";
import API from "../../constants/BackendAPI";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import LoginRedirect from "../LoginRedirect";
import { AddressService } from "services/address/address";
import { Loading } from "components/ActivityIndicator/Loading";
const AddressList = () => {
  const isLoggedIn = useSelector((data: any) => data.appState.isLoggedIn);
  const userID = useSelector((data: any) => data.appState.userID);
  const [state, setState] = useState<AddressItem[]>([]);
  const [isLoading, setLoading] = useState(true);

  const data = useSelector((data: any) => data.addressStore.address);
  const FetchUserData = async () => {
    try {
      const response = await AddressService.getAddress(userID);
      setState(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    FetchUserData();
  }, []);

  interface AddressItem {
    id: string;
    name: string;
    address: string;
    city: string;
    phone: string;
    state: string;
    country: string;
    is_default: boolean;
  }

  const List = ({ state }: { state: AddressItem[] }) => {
    return (
      <View style={style.container}>
        <FlatList
          data={state}
          horizontal={true}
          renderItem={({ item }) => (
            <Card
              id={item.id}
              name={item.name}
              address={item.address}
              city={item.city}
              phone={item.phone}
              state={item.state}
              country={item.country}
              is_default={Number(item.is_default)}
              onSelect={FetchUserData}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          ListFooterComponent={<ManageAddressBook />}
        />
      </View>
    );
  };
  return (
    <View style={{ display: "flex" }}>
      {isLoggedIn ? (
        <>
          {isLoading ? (
            <Loading size={"large"} marginTop={60} marginBottom={90} />
          ) : (
            <List state={state} />
          )}
        </>
      ) : (
        <LoginRedirect />
      )}
    </View>
  );
};
const style = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: Platform.OS === "ios" ? windowWidth * 0.95 : windowWidth * 0.95,
    backgroundColor: "white",
    height: Platform.OS === "ios" ? windowHeight * 0.2 : windowHeight * 0.2,
  },
});

export default AddressList;
