import React, { useState, useEffect } from "react"
import {
  StyleSheet,
  Text,
  View,
  Platform,
  Dimensions,
  TouchableOpacity,
  FlatList
} from "react-native"
import { useRouter } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import { useSelector } from "react-redux"
import { AddressService } from "services/address/address"
import { Loading } from "components/ActivityIndicator/Loading"
import Header from "../../../components/Address/Header"
import LoginRedirect from "../../../components/LoginRedirect"
import Card from "./card"

const windowWidth = Dimensions.get("window").width
const windowHeight = Dimensions.get("window").height

const YourAddresses = () => {
  const router = useRouter()

  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn)
  const userID = useSelector((state: any) => state.appState.userID)

  const [addresses, setAddresses] = useState<any[]>([])
  const [isLoading, setLoading] = useState(true)

  // 🔐 Safe navigation handler
  const handleAddAddress = () => {
    if (!isLoggedIn) {
      router.replace("/login")
      return
    }

    router.navigate("/(screens)/(Address)/AddNewAddress")
  }

  // 📦 Fetch addresses only when logged in
  const getAddress = async () => {
    setLoading(true)
    try {
      const response = await AddressService.getAddress(userID)
      if (response?.data) {
        setAddresses(response.data)
      }
    } catch (error) {
      console.error("Address fetch error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isLoggedIn && userID) {
      getAddress()
    } else {
      setAddresses([])
      setLoading(false)
    }
  }, [isLoggedIn, userID])

  const DisplayAddress = () => (
    <View>
      {addresses.length ? (
        <FlatList
          data={addresses}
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
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<View style={{ height: 300 }} />}
        />
      ) : (
        <Text style={style.emptyText}>No address found</Text>
      )}
    </View>
  )

  return (
    <View style={{ flex: 1 }}>
      <Header />

      <View>
        <Text style={style.YourAddressesText}>Your Addresses</Text>

        {/* Add New Address */}
        <TouchableOpacity
          onPress={handleAddAddress}
          activeOpacity={isLoggedIn ? 0.7 : 1}
        >
          <View
            style={[
              style.addNewAddressContainer,
              !isLoggedIn && style.disabledContainer
            ]}
          >
            <Text style={style.AddNewAddressesText}>Add a new address</Text>
            <Ionicons name="chevron-forward" size={24} color="black" />
          </View>
        </TouchableOpacity>

        {/* Add Pickup Location */}
        <TouchableOpacity
          onPress={handleAddAddress}
          activeOpacity={isLoggedIn ? 0.7 : 1}
        >
          <View
            style={[
              style.addNewAddressContainer,
              !isLoggedIn && style.disabledContainer
            ]}
          >
            <Text style={style.AddNewAddressesText}>
              Add a new pickup location
            </Text>
            <Ionicons name="chevron-forward" size={24} color="black" />
          </View>
        </TouchableOpacity>

        <Text style={style.PersonalAddressesText}>Personal Addresses</Text>
      </View>

      {/* 🔁 Conditional rendering */}
      {!isLoggedIn ? (
        <LoginRedirect />
      ) : isLoading ? (
        <Loading marginBottom={0} marginTop={200} size="large" />
      ) : (
        <DisplayAddress />
      )}
    </View>
  )
}

export default YourAddresses
const style = StyleSheet.create({
  YourAddressesText: {
    fontSize: windowWidth * 0.04,
    fontWeight: "bold",
    margin: windowHeight * 0.02
  },

  addNewAddressContainer: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "rgba(210, 215, 211, 1)",
    height: windowHeight * 0.07,
    width: windowWidth * 0.9,
    marginLeft: windowHeight * 0.02,
    marginBottom: windowHeight * 0.01,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },

  disabledContainer: {
    opacity: 0.4
  },

  AddNewAddressesText: {
    fontSize: windowWidth * 0.035,
    fontWeight: "bold",
    marginLeft: windowHeight * 0.02
  },

  PersonalAddressesText: {
    fontSize: windowWidth * 0.04,
    fontWeight: "bold",
    margin: windowHeight * 0.02
  },

  emptyText: {
    textAlign: "center",
    marginTop: 20,
    color: "#666"
  }
})
