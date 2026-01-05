import Header from "../../../components/Address/Header";
import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Dimensions, ActivityIndicator, Alert,Keyboard,ScrollView } from 'react-native';
import SignInButton from '../../../components/GetStartedButton';
import Input from '../../../components/TextInput';
import { useSelector , useDispatch} from "react-redux";
import Space from "components/Space";
import { AddressService } from "services/address/address";
import { useRouter,useNavigation } from "expo-router";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import CountryPickerModal from '../../../util/signup/countryPickerModal';
import StatePickerModal from '../../../util/signup/statePickerModal';
import CityPickerModal from '../../../util/signup/cityPickerModal';
import { setCountryModal,setCountryID,setStateID,setStateModal,setCityModal} from '../../../Redux/Stores/appSettings';
import InputButton from '../../../util/signup/dropDownButton'; 

const AddNewAddress = ({ route }) => {


    const navigation = useNavigation();
    const dispatch = useDispatch();
  interface countryActionData {
     id:number,
     name:string,

  }
      const countryAction =(country:countryActionData)=>{
          
          setCountry(country.name);
          dispatch(setCountryID(country.id));
          setStateDisabled(false);//make state dropdown visible after country selection
          setCityDisabled(true);//hide city dropdown after country selection
          setState("");
          setCity("");
      }
    
      interface stateActionData {
         id:number,
         name:string,
      } 
    
      const stateAction =(state:stateActionData)=>{
          setState(state.name);
          dispatch(setStateID(state.id));
          setCityDisabled(false);//make city dropdown visible after state selection
          setCity("");
      }
    
        

  const userID = useSelector((data: any) => data.appState.userID);
 
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [label, setLabel] = useState("");
  const [phone, setPhone] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState<string | null>(null);
    const [country,setCountry] = useState("")
    const [state,setState] = useState("")
    const [stateDisabled,setStateDisabled] = useState<boolean | null>(true);
    const [cityID,setCityID] =  useState<number | null>(null);
    const [cityDisabled, setCityDisabled] = useState<boolean | null>(true);

  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState({data:{},success:null});

  // ✅ Validate all fields
  const validateFields = () => {
    const newErrors: any = {};

    if (!address.trim()) newErrors.address = "Street address is required.";
    if (!name.trim()) newErrors.name = "Apartment / Suite / Building is required.";
    if (!label.trim()) newErrors.label = "Label is required.";
    if (!phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!/^\d{7,15}$/.test(phone)) newErrors.phone = "Enter a valid phone number (7–15 digits).";
    if (!postalCode.trim()) newErrors.postalCode = "Postal code is required.";
    if (!city) newErrors.city = "Please select a city.";
    if (!country) newErrors.country = "Please select a country.";
    if (!state) newErrors.state = "Please select a state.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const createAddress = async () => {
    if (!validateFields()) {
      Alert.alert("Validation Error", "Please correct the highlighted fields.");
      return;
    }

    setLoading(true);
    try {

      const payload = {userID, address, name, label, phone, postalCode, city};
      const res = await AddressService.createAddress(payload);
      console.log("Address created successfully:", res);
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
      } else if(response.success === false){
        Alert.alert("Error", "Failed to create address.");
      }
    }
  }, [response]);

  return (
    <>
      <Header title="Create New Address" />
            <CountryPickerModal  visible={true} onClose={() => dispatch(setCountryModal(false))} onSelectCountry={(country) => countryAction(country)} />
            <StatePickerModal  visible={true} onClose={() => dispatch(setStateModal(false))} onSelectState={(state) => stateAction(state)}/>
            <CityPickerModal  visible={true} onClose={() => dispatch(setCityModal(false))} onSelectCity={(city) => {setCity(city.name); setCityID(city.id);}}/>
      <ScrollView>

  
      <View style={style.container}>
  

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
     
        <InputButton
          label="Select Country"
          value={country || undefined}
          onPress={() => {Keyboard.dismiss(); dispatch(setCountryModal(true))}}
          disabled={false}
        />
             {errors.country !== '' && <Text style={style.error}>{errors.country}</Text>}
          <InputButton
          label="Select State"
          value={state || undefined}
          onPress={() =>{Keyboard.dismiss(); dispatch(setStateModal(true))}}
          disabled={stateDisabled}
        />
             {errors.state !== '' && <Text style={style.error}>{errors.state}</Text>}
            <InputButton
          label="Select City"
          value={city || undefined}
          onPress={() =>{Keyboard.dismiss(); dispatch(setCityModal(true))}}
          disabled={cityDisabled}
        />
        <View style={style.upBtn}>
          {loading ? (
            <ActivityIndicator animating={loading} size="small" color="#F67F00" />
          ) : (
            <SignInButton title={"Create Address"} Onpress={createAddress} />
          )}
        </View>
   

        <StatusBar style="dark" />
      </View>
              
        <View style={{ paddingBottom: 100 }}></View>  
              
      </ScrollView>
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

export default AddNewAddress;
