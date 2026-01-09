import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
// import RNPickerSelect from 'react-native-picker-select';
import { PlayIcon, Select } from "native-base";

import globStyle, {
  height,
  iconButtonStyle,
  width,
} from "../../../../glob/style";
import {
  blozomSearchState,
  setBottomSheet,
  setBottomSheetComponent,
  setDeliverTo,
} from "../../../../redux/slices/blozomSearchSlice";
import { useDispatch, useSelector } from "react-redux";
import { BR } from "../../../../utils/height";
import { Colors } from "../../../../constants/Colors";
import { Feather } from "@expo/vector-icons";
import useCountries, { Country } from "../../Hooks/useCountries";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireAfterStop } from "../../../../logics/lib";
import { KeyboardAvoidingView, Spinner } from "native-base";

const DeliverTo = () => {
  const deliverTo = useSelector(
    (root: { blozomSearch: blozomSearchState }) => root.blozomSearch.deliverTo
  );
  const [zipCode, setZipCode] = useState<string>(deliverTo?.zipCode || "");
  const [processing, setProcessing] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(
    deliverTo?.country || null
  );
  const dispatch = useDispatch();
  const pickerRef = useRef<any>(null);
  const pickerRef2 = useRef<any>(null);
  const { countries, loading } = useCountries();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  function open() {
    // setIsOpen(true);
    pickerRef?.current?.focus();
    pickerRef2?.current?.togglePicker(true);
    console.log("toggled to tr", pickerRef2?.current?.togglePicker);
  }

  function close() {
    setIsOpen(false);
    pickerRef?.current?.blur();
    pickerRef2?.current?.blur();
  }

  useEffect(() => {
    //saving to AsyncStorage bcs redux is slow
  }, [selectedCountry]);
  return (
    <>
      <View>
        {Platform.OS === "ios" ? (
          <></>
        ) : (<></>
          // <Picker
          //   ref={pickerRef}
          //   onBlur={() => {
          //     setIsOpen(false);
          //   }}
          //   style={{ width: width - width / 6, height: 0 }}
          //   onValueChange={(itemValue, itemIndex) => {
          //     if (itemValue == "Global") return setSelectedCountry(null);
          //     const country = countries.find((e) => e.id == itemValue);
          //     if (country) setSelectedCountry(country);
          //   }}
          // >
          //   <Picker.Item label={"Global"} value={"Global"} />

          //   {countries
          //     .filter((e) => e.name != "Global")
          //     .map((country: Country,index:number) => {
          //       return (
          //         <Picker.Item
          //         key={(country?.id||"")+index.toString()}
          //           label={country.name + " (" + country.code + ")"}
          //           value={country.id}
          //         />
          //       );
          //     })}
          // </Picker>
        )}
      </View>
      <KeyboardAvoidingView>
        <View
          style={[
            globStyle.flexItem,
            globStyle.alignCenter,
            globStyle.flexBetween,
          ]}
        >
          <Text style={{ fontWeight: "bold", fontSize: 18 }}>Deliver To</Text>
          <TouchableOpacity
            style={[
              iconButtonStyle.closeButton,
              globStyle.flexCenter,
              globStyle.flexItem,
              globStyle.justifyCenter,
            ]}
            onPress={() => {
              dispatch(setBottomSheet(false));
            }}
          >
            <Text style={iconButtonStyle.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
        <Text>
          Confirm your location for more accurate shipping estimates and wider
          range of logistics services
        </Text>
        <BR height={10} />
        <Text style={{ fontWeight: "bold" }}>Country/Region</Text>
        <TouchableOpacity
          onPress={() => {
            // if (Platform.OS == "ios") {
              dispatch(setBottomSheet(false));
              setTimeout(() => {
                  dispatch(setBottomSheetComponent("country-selector-deliver-to"));
                dispatch(setBottomSheet(true))
              }, 10);
            // } else {
            //   isOpen ? close() : open();
            // }
          }}
          style={[
            styles.input,
            globStyle.flexBetween,
            globStyle.flexItem,
            globStyle.alignCenter,
            { padding: 10 },
          ]}
        >
          {selectedCountry ? (
            <View
              style={[
                globStyle.flexCenter,
                globStyle.flexItem,
                globStyle.flexGap5,
              ]}
            >
              <Image
                alt=""
                source={{ uri: selectedCountry.image }}
                style={[globStyle.imageCircle30]}
              />
              <Text>{selectedCountry.name}</Text>
            </View>
          ) : (
            <Text>
              {loading ? (
                <>
                  Loading..
                  <Spinner size={10} />
                </>
              ) : (
                "Select country"
              )}
            </Text>
          )}
          <Feather
            name="chevron-down"
            style={{ fontWeight: "bold" }}
            size={18}
          />
        </TouchableOpacity>
        <BR height={10} />
        <Text style={{ fontWeight: "bold" }}>Zip Code (Optional)</Text>
        <TextInput
          value={zipCode}
          onChangeText={(text) => {
            setZipCode(text);
          }}
          placeholder="345342"
          style={[
            styles.input,
            { paddingLeft: 8, paddingRight: 8, fontSize: 16 },
          ]}
        />
        <BR height={10} />
        <Text style={{ textDecorationLine: "underline" }}>
          Select from your saved addresses
        </Text>
        <BR height={10} />
        <Button
          onPress={() => {
            setProcessing(true);
            const store = async () => {
              const data = {
                zipCode,
                country: selectedCountry as Country,
              };
              console.log(data);
              await AsyncStorage.setItem("deliverTo", JSON.stringify(data));
              dispatch(setDeliverTo(data));
              dispatch(setBottomSheet(false));
            };
            store();
          }}
          title={processing ? "Processing.." : "Confirm"}
          disabled={processing}
          color={Colors.yellow}
        />
      </KeyboardAvoidingView>
    </>
  );
};
const styles = StyleSheet.create({
  input: {
    padding: 5,
    borderColor: Colors.lightGray,
    borderWidth: 1,
    borderRadius: 5,
    height: 40,
  },
});
export default DeliverTo;
