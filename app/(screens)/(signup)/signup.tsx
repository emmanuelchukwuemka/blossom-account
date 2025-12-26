import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {StyleSheet,Text,ScrollView, View,Platform, Dimensions,TouchableOpacity,ActivityIndicator, Pressable, Keyboard} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import CountryPickerModal from 'util/signup/countryPickerModal';
import { useDispatch } from 'react-redux';
import { setCountryModal,setCountryID,setStateID,setStateModal,setCityModal} from 'Redux/Stores/appSettings';
import SuccessModal from 'util/signup/successModal';

import Input from '../../../components/TextInput';
import SignInButton from '../../../components/GetStartedButton';
import InputButton from 'util/signup/dropDownButton';
import Validation from 'util/signup/validation';
import SignUpService from 'services/signup/signup';
import StatePickerModal from 'util/signup/statePickerModal';
import CityPickerModal from 'util/signup/cityPickerModal';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;



const SignUp = () => {

  const navigation = useRouter();
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [Password, setPassword] = useState('');
  const [CPassword, setCPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [country,setCountry] = useState("")
  const [state,setState] = useState("")
  const [stateDisabled,setStateDisabled] = useState<boolean | null>(true);
  const [city,setCity] = useState("")
  const [cityID,setCityID] =  useState<number | null>(null);
  const [cityDisabled, setCityDisabled] = useState<boolean | null>(true);
  const [address,setAddress] = useState("Hello Welcome to Bloomzon");

  const [error, setError] = useState({firstName: '',lastName: '',email: '',phone: '',city: '',state: '',country: '',Password: '',CPassword: '',acceptTerms: ''});

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{ success?: boolean; message?: string }>({});
 const [showSuccess, setShowSuccess] = useState(false);
  const [errorStatus, setErrorStatus] = useState(false);


  // Password visibility
  const [lock, setLock] = useState(true);
  const [rightIcon, setRightIcon] = useState('eye-off');
  const togglePasswordVisibility = () => {
    setLock(!lock);
    setRightIcon(lock ? 'eye' : 'eye-off');
  };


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



    // Submit form
  const SubmitFormData = async () => {


    const validationErrors = Validation({firstName,lastName,email,phone,city,state,country,Password,CPassword,acceptTerms});

    setError(validationErrors);

    const hasErrors = Object.values(validationErrors).some((v) => v !== '');
    if (hasErrors) return;

    setLoading(true);

    const payload = { first_name:firstName,last_name: lastName,email, password: Password,phone,city_id:cityID,city,address };

    try {
      const response = await SignUpService.createAccount(payload);
      setResponse(response);
      console.log(response)
    } catch (err) {
      console.log('Signup error:', err);
    } finally {
      setLoading(false);
    }
  };


  // Submit form
 

  useEffect(() => {
    if (response.success==true) {
      setErrorStatus(false);
      setShowSuccess(true);
    } else if(response.message=="Email already exists. Please use a different email or login."){ 
      setError((prev) => ({ ...prev, email: "Email already exists. Please use a different email or login." }));
      setErrorStatus(true);
       setShowSuccess(false);
    }else if(response.message==="Phone number already exists. Please use a different phone number"){
       setError((prev) => ({ ...prev, phone: "Phone number already exists. Please use a different phone number." }));
      setErrorStatus(true);
      setShowSuccess(false);
    }else{
      setErrorStatus(true);
      setShowSuccess(false);
    }
  }, [response]);


  //Real time email validation

  useEffect(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    setError((prev) => ({ ...prev, email: "" }));
  } else if (!emailRegex.test(email.trim())) {
    setError((prev) => ({ ...prev, email: "Invalid email address" }));
  } else {
    setError((prev) => ({ ...prev, email: "" }));
  }
}, [email]);



  return (
    <View style={style.container}>
      <View style={style.backIcon}>
        <TouchableOpacity onPress={() => navigation.replace('/GetStarted')}>
        <MaterialCommunityIcons name="keyboard-backspace" size={34} color="black" />
        </TouchableOpacity>
      </View>
      <CountryPickerModal  visible={true} onClose={() => dispatch(setCountryModal(false))} onSelectCountry={(country) => countryAction(country)} />
      <StatePickerModal  visible={true} onClose={() => dispatch(setStateModal(false))} onSelectState={(state) => stateAction(state)}/>
      <CityPickerModal  visible={true} onClose={() => dispatch(setCityModal(false))} onSelectCity={(city) => {setCity(city.name); setCityID(city.id);}}/>
      <SuccessModal visible={showSuccess} onClose={() => navigation.replace('/login')} />
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <Text style={style.headText}>Create an account</Text>

        <Input
          Text="first name"
          iconName="person"
          KBtype="default"
          lock={false}
          onChangeText={setFirstName}
          bdColor={error.firstName ? 'red' : 'grey'}
        />
        {error.firstName !== '' && <Text style={style.errorText}>{error.firstName}</Text>}

        <Input
          Text="last name"
          iconName="person"
          KBtype="default"
          lock={false}
          onChangeText={setLastName}
          bdColor={error.lastName ? 'red' : 'grey'}
        />
        {error.lastName !== '' && <Text style={style.errorText}>{error.lastName}</Text>}

        <Input
          Text="email"
          iconName="email"
          KBtype="email-address"
          lock={false}
          onChangeText={setEmail}
          bdColor={error.email ? 'red' : 'grey'}
        />
        {error.email !== '' && <Text style={style.errorText}>{error.email}</Text>}

        <Input
          Text="phone"
          iconName="phone"
          KBtype="phone-pad"
          lock={false}
          onChangeText={setPhone}
          bdColor={error.phone ? 'red' : 'grey'}
        />
        {error.phone !== '' && <Text style={style.errorText}>{error.phone}</Text>}

        <InputButton
          label="Select Country"
          value={country || undefined}
          onPress={() => {Keyboard.dismiss(); dispatch(setCountryModal(true))}}
          disabled={false}
        />
             {error.country !== '' && <Text style={style.errorText}>{error.country}</Text>}
          <InputButton
          label="Select State"
          value={state || undefined}
          onPress={() =>{Keyboard.dismiss(); dispatch(setStateModal(true))}}
          disabled={stateDisabled}
        />
             {error.state !== '' && <Text style={style.errorText}>{error.state}</Text>}
            <InputButton
          label="Select City"
          value={city || undefined}
          onPress={() =>{Keyboard.dismiss(); dispatch(setCityModal(true))}}
          disabled={cityDisabled}
        />
       {error.city !== '' && <Text style={style.errorText}>{error.city}</Text>}
        {/* Password */}
        <Input
          Text="password"
          iconName="lock"
          KBtype="default"
          onChangeText={setPassword}
          lock={lock}
          showRightIcon
          rightIconName={rightIcon}
          rightIconAction={togglePasswordVisibility}
        />
        {error.Password !== '' && <Text style={style.errorText}>{error.Password}</Text>}

        <Input
          Text="confirm password"
          iconName="lock"
          KBtype="default"
          onChangeText={setCPassword}
          lock={lock}
          showRightIcon
          rightIconName={rightIcon}
          rightIconAction={togglePasswordVisibility}
        />
        {error.CPassword !== '' && <Text style={style.errorText}>{error.CPassword}</Text>}

        {/* Terms */}
        <View style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}>
          <Pressable onPress={() => navigation.replace('/Terms')}>
            <Text style={{ fontSize: 12, color: 'rgba(5,0,205,0.8)' }}>
              Accept our terms and condition to proceed
            </Text>
          </Pressable>
          <Pressable onPress={() => setAcceptTerms(!acceptTerms)} style={{ marginLeft: 10 }}>
            {acceptTerms ? (
             <MaterialIcons name="check-box" size={24} color="#F67F00" />
            ) : (
              <MaterialIcons name="check-box-outline-blank" size={24} color="#F67F00" />
            )}
          </Pressable>
        </View>

        {/* Submit */}
        {loading ? (
          <ActivityIndicator size="small" color="#F67F00" />
        ) : (
          <SignInButton title="Signup" Onpress={SubmitFormData} />
        )}

        {errorStatus&& (
          <Text style={{ color: 'red', textAlign: 'center', fontWeight: 'bold', marginTop: 5 }}>
           {response.message}
          </Text>
        )}

        <Text style={{ textAlign: 'center', marginTop: 10 }}>
          Already have an account?{' '}
          <TouchableOpacity onPress={() => navigation.replace('/login')}>
            <Text style={{ color: 'orange', fontWeight: 'bold' }}>Login</Text>
          </TouchableOpacity>
        </Text>

        <View style={{ marginBottom: windowHeight * 0.45 }} />
      </ScrollView>
      <StatusBar style="dark" />
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: windowWidth * 0.02,
  },
  backIcon: {
    marginTop: windowWidth * 0.15,
  },
  headText: {
    fontWeight: 'bold',
    fontSize: Platform.OS === 'ios' ? windowWidth * 0.07 : windowWidth * 0.06,
    marginVertical: windowWidth * 0.02,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 2,
  },
  dropdown: {
    borderColor: '#7f7a7aff',
    borderRadius: 8,
    borderWidth: 2,
    marginVertical: 10,
  },
  dropdownContainer: {
    borderColor: '#ccc',
    width: '100%',
  },
});

export default SignUp;
