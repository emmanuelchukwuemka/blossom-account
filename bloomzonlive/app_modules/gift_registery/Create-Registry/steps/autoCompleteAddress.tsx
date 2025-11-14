import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { mapApiKey } from '../../../../env/getEnvs';
import { addressAutoCompleteDataProps, setAddressAutoCompleteData } from '../../../../redux/slices/giftRegistrySlice';
import { useDispatch } from 'react-redux';
import globStyle, { iconButtonStyle, width } from '../../../../glob/style';
import { setBottomSheet } from '../../../../redux/slices/blozomSearchSlice';
import { BR } from '../../../../utils/height';
import MyButton from '../../../../utils/button';
import { Colors } from '../../../../constants/Colors';
import CustomGooglePlacesAutocomplete from 'libs/GooglePlaceAutoComplete';

const AutoCompleteAddress = () => {
  const dispatch=useDispatch();
  const [selectedAddress, setSelectedAddress] = useState<addressAutoCompleteDataProps>({
    city: "",
    state: "",
    others:""
  });
useEffect(()=>{
  dispatch(setAddressAutoCompleteData(selectedAddress));
},[selectedAddress])
  const handleAddressSelect = (data: any, details: any) => {
    const addressComponents = details.address_components;
    console.log(data);
    const city = addressComponents.find((comp: any) =>
      comp.types.includes("locality")
    )?.long_name;
    const state = addressComponents.find((comp: any) =>
      comp.types.includes("administrative_area_level_1")
    )?.long_name;

    setSelectedAddress({
      city: city || "",
      state: state || "",
      // others:details
    });
  };

  return (
    <View style={styles.container}>

<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween]}>
      <Text style={styles.label}>Select State</Text>

      <TouchableOpacity style={[globStyle.flexCenter,iconButtonStyle.closeButton,globStyle.flexItem]} onPress={()=>{
          dispatch(setBottomSheet(false))
        }}><Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
</View>
<BR height={10}/>
      <CustomGooglePlacesAutocomplete
        placeholder="Start Typing City, State"
        fetchDetails={true}
        onPress={handleAddressSelect}
        query={{
          key: mapApiKey,
          language: "en",
          types: "(cities)", // To focus only on cities
        } as any}
        styles={{
        
   
          textInput: styles.input,
          listView: styles.listView,
        }}
      />
   <View>
    {selectedAddress?.state && <MyButton onPress={()=>{
  dispatch(setAddressAutoCompleteData(selectedAddress));
dispatch(setBottomSheet(false));
    }} style={{backgroundColor:Colors.color2}}><Text style={{color:Colors.white}}>Select ({selectedAddress.state})</Text></MyButton>}
   </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    minHeight:500,
    width:"100%",
    // minWidth:width-50,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  listView: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginTop: 8,
  },
  selectedInfo: {
    marginTop: 16,
  },
});

export default AutoCompleteAddress;
