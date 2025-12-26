import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
   Keyboard,
   SafeAreaView
} from "react-native";
import { useState } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import BackButton from "../../../components/handleGoBack";
import { useSelector } from "react-redux";
import CountryPickerModal from "util/signup/countryPickerModal";
import StatePickerModal from "util/signup/statePickerModal";
import CityPickerModal from "util/signup/cityPickerModal";
import { useDispatch } from "react-redux";
import { setCountryModal,setCountryID,setStateID,setStateModal,setCityModal} from '../../../Redux/Stores/appSettings';
import InputButton from '../../../util/signup/dropDownButton';
interface InputProps {
  label: string;
  placeholder: string;
}

const Input: React.FC<InputProps> = ({ label, placeholder }) => (
  <View style={styles.inputWrapper}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      placeholder={placeholder}
      style={styles.input}
      placeholderTextColor="#9CA3AF"
    />
  </View>
);


const ManageProfile: React.FC = () => {
      const dispatch = useDispatch();
      const firstName = useSelector((data:any)=>data.appState.first_name)
      const lastName = useSelector((data:any)=>data.appState.last_name)
      const email = useSelector((data:any)=>data.appState.email)
      const phone = useSelector((data:any)=>data.appState.phone)
      const picture = useSelector((data:any)=>data.appState.picture)
      const [error, setError] = useState({firstName: '',lastName: '',email: '',phone: '',city: '',state: '',country: '',Password: '',CPassword: '',acceptTerms: ''});
        const [country,setCountry] = useState("")
        const [state,setState] = useState("")
        const [stateDisabled,setStateDisabled] = useState<boolean | null>(true);
        const [city,setCity] = useState("")
        const [cityID,setCityID] =  useState<number | null>(null);
        const [cityDisabled, setCityDisabled] = useState<boolean | null>(true);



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
        
        

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Manage Profile</Text>
      </View>
         <CountryPickerModal  visible={true} onClose={() => dispatch(setCountryModal(false))} onSelectCountry={(country) => countryAction(country)} />
         <StatePickerModal  visible={true} onClose={() => dispatch(setStateModal(false))} onSelectState={(state) => stateAction(state)}/>
        <CityPickerModal  visible={true} onClose={() => dispatch(setCityModal(false))} onSelectCity={(city) => {setCity(city.name); setCityID(city.id);}}/>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Image */}

        <View style={styles.avatarContainer}>
          <Image
            source={{
              uri: "https://i.pravatar.cc/150",
            }}
            style={styles.avatar}
          />

          <TouchableOpacity style={styles.editAvatar}>
            <MaterialCommunityIcons
              name="camera-outline"
              size={18}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        {/* Personal Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <Input label="First Name" placeholder={firstName} />
          <Input label="Last Name" placeholder={lastName} />
          <Input label="Email Address" placeholder={email} />
          <Input label="Phone Number" placeholder={phone} />
        </View>

        {/* Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Address</Text>

          
        <InputButton
          label="Select Country"
          value={country || undefined}
          onPress={() => {Keyboard.dismiss(); dispatch(setCountryModal(true))}}
          disabled={false}
        />
        {error.country !== '' && <Text style={styles.errorText}>{error.country}</Text>}
          <InputButton
          label="Select State"
          value={state || undefined}
          onPress={() =>{Keyboard.dismiss(); dispatch(setStateModal(true))}}
          disabled={stateDisabled}
        />
             {error.state !== '' && <Text style={styles.errorText}>{error.state}</Text>}
            <InputButton
          label="Select City"
          value={city || undefined}
          onPress={() =>{Keyboard.dismiss(); dispatch(setCityModal(true))}}
          disabled={cityDisabled}
        />
       {error.city !== '' && <Text style={styles.errorText}>{error.city}</Text>}
        {/* Password */}
    
        </View>

        {/* Action */}
        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveText}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ManageProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 0,
    margin: 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
    color: "#111827",
  },

  avatarContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  editAvatar: {
    position: "absolute",
    bottom: 0,
    right: "35%",
    backgroundColor: "#F67F00",
    borderRadius: 20,
    padding: 6,
  },

  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },

  inputWrapper: {
    marginBottom: 14,
    margin:10
  },
  label: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 4,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#111827",
  },

  saveButton: {
    backgroundColor: "#F67F00",
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  saveText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
    errorText: {
    color: 'red',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 2,
  },
});
