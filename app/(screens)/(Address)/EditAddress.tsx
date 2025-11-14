import Header from "../../../components/Address/Header";
import React, { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  ActivityIndicator,
  Alert,
} from "react-native";
import SignInButton from "../../../components/GetStartedButton";
import Input from "../../../components/TextInput";
import CityDropdown from "components/cityDropDown";
import { useSelector } from "react-redux";
import Space from "components/Space";
import { AddressService } from "services/address/address";
import { useRouter, useNavigation, useLocalSearchParams } from "expo-router";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const EditAddress = () => {
  const router = useRouter();
  const navigation = useNavigation();

  const params = useLocalSearchParams<{
    id?: string;
    address?: string;
    name?: string;
    label?: string;
    phone?: string;
    postalCode?: string;
    city?: string;
  }>();

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      router.push("/home"); // fallback route
    }
  };

  const userID = useSelector((data: any) => data.appState.userID);


  const [address, setAddress] = useState(params.address || "");
  const [name, setName] = useState(params.name || "");
  const [label, setLabel] = useState(params.label || "");
  const [phone, setPhone] = useState(params.phone || "");
  const [postalCode, setPostalCode] = useState(params.postalCode || "");
  const [city, setCity] = useState<string | null>(params.city || null);

  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState({ data: {}, success: null });


  const validateFields = () => {
    const newErrors: any = {};

    if (!address.trim()) newErrors.address = "Street address is required.";
    if (!name.trim()) newErrors.name = "Apartment / Suite / Building is required.";
    if (!label.trim()) newErrors.label = "Label is required.";
    if (!phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!/^\d{7,15}$/.test(phone))
      newErrors.phone = "Enter a valid phone number (7–15 digits).";
    if (!postalCode.trim()) newErrors.postalCode = "Postal code is required.";
    if (!city) newErrors.city = "Please select a city.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const saveAddress = async () => {
    if (!validateFields()) {
      Alert.alert("Validation Error", "Please correct the highlighted fields.");
      return;
    }

    setLoading(true);
    try {
       const payload = { userID, address, name, label, phone, postalCode, city };
      // If we have an ID param, update existing address
       const res = await AddressService.updateAddress(Number(params.id), payload);
      console.log("Address saved successfully:", res);
      setResponse(res);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (response && response.data !== null) {
      if (response.success) {
        navigation.goBack();
      } else if (response.success === false) {
        Alert.alert("Error", "Failed to save address.");
      }
    }
  }, [response]);

  return (
    <>
      <Header />
      <View style={style.container}>
        <Text style={style.headText}>
          {params.id ? "Edit Address" : "Create a New Address"}
        </Text>

        {/* Street Address */}
        <Text style={style.label}>Street Address</Text>
        <Input Text={address} iconName="place" KBtype="default" lock={false} onChangeText={setAddress} />
        {errors.address && <Text style={style.error}>{errors.address}</Text>}

        {/* Apartment / Suite */}
        <Text style={style.label}>Apartment / Suite / Building</Text>
        <Input Text={name} iconName="home" KBtype="default" lock={false} onChangeText={setName} />
        {errors.name && <Text style={style.error}>{errors.name}</Text>}

        {/* Label */}
        <Text style={style.label}>Label</Text>
        <Input Text={label} iconName="map" KBtype="default" lock={false} onChangeText={setLabel} />
        {errors.label && <Text style={style.error}>{errors.label}</Text>}

        {/* Phone Number */}
        <Text style={style.label}>Phone Number</Text>
        <Input Text={phone} iconName="phone" KBtype="phone-pad" lock={false} onChangeText={setPhone} />
        {errors.phone && <Text style={style.error}>{errors.phone}</Text>}

        {/* Postal Code */}
        <Text style={style.label}>Postal Code</Text>
        <Input Text={postalCode} iconName="find-replace" KBtype="default" lock={false} onChangeText={setPostalCode} />
        {errors.postalCode && <Text style={style.error}>{errors.postalCode}</Text>}

        <Space bgColor="" height={5} />

        {/* City Dropdown */}
        <Text style={style.label}>Select City</Text>
        <CityDropdown onCityChange={setCity}  />
        {errors.city && <Text style={style.error}>{errors.city}</Text>}

        <View style={style.upBtn}>
          {loading ? (
            <ActivityIndicator animating={loading} size="small" color="#F67F00" />
          ) : (
            <SignInButton
              title={params.id ? "Update Address" : "Add New Address"}
              Onpress={saveAddress}
            />
          )}
        </View>

        <StatusBar style="dark" />
      </View>
    </>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: windowWidth * 0.015,
    paddingTop: windowHeight * 0.015,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  headText: {
    fontWeight: "bold",
    fontSize: windowWidth * 0.05,
    marginBottom: windowHeight * 0.01,
    textAlign: "center",
  },
  label: {
    fontSize: windowWidth * 0.04,
    fontWeight: "500",
    color: "#333",
    marginTop: windowHeight * 0.005,
    marginBottom: windowHeight * 0.005,
  },
  error: {
    color: "red",
    fontSize: 13,
    alignSelf: "flex-start",
    marginBottom: 5,
  },
  upBtn: {
    marginTop: windowHeight * 0.005,
    marginBottom: windowHeight * 0.015,
  },
});

export default EditAddress;
