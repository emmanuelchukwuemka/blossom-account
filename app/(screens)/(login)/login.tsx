import React, { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Platform,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { ScrollView } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  setAvatar,
  setLastName,
  setPhone,
  setCityID,
  setAccessToken,
  setIsLoggedIn,
  setIsLoggedOut,
  setFirstName,
  setWallet,
  setID,
  SetAddress,
  SetEmail,
  SetAddressId,
} from "../../../Redux/Stores/appSettings";
import SignInButton from "../../../components/GetStartedButton";
import { MaterialIcons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Input from "../../../components/TextInput";
import { useNavigation, useRouter } from "expo-router";
import Validation from "util/login/validation";
import Space from "components/Space";
import LoginService from "services/login/login";
import AsyncStorage from "@react-native-async-storage/async-storage";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const Login = () => {
  const [error, setError] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [wrongDetails, setwrongDetails] = useState(0);
  const [state, setState] = useState({
    data: { accessToken: "", refreshToken: "", data: {} },
    message: "",
    success: false,
  });
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn);

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{ success?: boolean; message?: string }>({});
 const [showSuccess, setShowSuccess] = useState(false);
  const [errorStatus, setErrorStatus] = useState(false);


  const [emailExisted, setEmailExisted] = useState(1);
  const router = useRouter();
  const navigation = useNavigation();

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      router.push("/home"); // fallback route or default page
    }
  };

  const [lock, setLock] = useState(true);
  const [rightIcon, setRightIcon] = useState("eye-off");

  const setVisibility = () => {
    if (lock) {
      setRightIcon("eye");
      setLock(false);
    } else {
      setRightIcon("eye-off");
      setLock(true);
    }
  };

  const SignIn = async () => {
    setError(Validation({ email, password }));
     const validationErrors = Validation({email,password});
    
        setError(validationErrors);
    
        const hasErrors = Object.values(validationErrors).some((v) => v !== '');
        if (hasErrors) return;

    if (error.email === "" && error.password === "") {
      setLoading(true);
      const response = await LoginService.login({
        email: `${email}`,
        password: `${password}`,
      });
      setState(response);
    }
  };


    useEffect(() => {
      if (state.success==true) {
        setErrorStatus(false);
        setShowSuccess(true);
      } else if(state.message=="Invalid email format."){ 
        setError((prev) => ({ ...prev, email: "Invalid email format" }));
        setErrorStatus(true);
         setShowSuccess(false);
      }else if(state.message==="Phone number already exists. Please use a different phone number"){
         setError((prev) => ({ ...prev, phone: "Phone number already exists. Please use a different phone number." }));
        setErrorStatus(true);
        setShowSuccess(false);
      }else{
        setErrorStatus(true);
        setShowSuccess(false);
      }
    }, [state]);
  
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


  useEffect(() => {
    if (state.success === true) {
      //Login successfully
      setLoading(false);
      console.log(state.data);
      const { id, email, first_name, last_name, phone, picture, city_id } =
        state.data as any;
      dispatch(setIsLoggedIn(true));
      dispatch(SetEmail(email));
      dispatch(setFirstName(first_name));
      dispatch(setLastName(last_name));
      dispatch(setPhone(phone));
      dispatch(setCityID(city_id));
      dispatch(setIsLoggedOut(false)); //Prevent double login
      dispatch(setID(id));
      dispatch(setAvatar(picture));
      dispatch(setAccessToken(state.data.accessToken));
      router.navigate("/home");
      //save the user to local storage for future login and hooks access
      AsyncStorage.setItem("user", JSON.stringify(state.data));
      AsyncStorage.setItem("token", state.data.accessToken);//used by other screens to access api
    } else if(state.message === "Incorrect email or password"){ 
      setError((prev) => ({ ...prev, email: "Incorrect email or password" }));
       setError((prev) => ({ ...prev, password: "Incorrect email or password" }));
      setErrorStatus(true);
       setShowSuccess(false);
      setLoading(false);
      console.log(state);
    }
  }, [state]);


  const SignOut = async () => {

    dispatch(setIsLoggedIn(false));
    dispatch(SetEmail(""));
    dispatch(setFirstName(""));
    dispatch(setLastName(""));
    dispatch(setPhone(""));
    dispatch(setCityID(""));
    dispatch(setID(-1));
    dispatch(setAvatar(""));
    dispatch(SetAddress(""));
    dispatch(SetAddressId(null));
    
    /* if (error.email === "" && error.password === "") {
      setLoading(true);
      const response = await LoginService.logout({ email: `${email}`,password: `${password}`});
    }
      */
    setLoading(false);
    router.replace("/");
  };

  return (
    <View style={style.container}>
      <View style={style.backIcon}>
        <TouchableOpacity style={style.button} onPress={handleGoBack}>
         <MaterialCommunityIcons name="keyboard-backspace" size={34} color="black" />
        </TouchableOpacity>
      </View>
      <Text style={style.headText}>Login to your account</Text>
      {isLoggedIn ? (
        <SignInButton title={"Logout"} Onpress={SignOut} />
      ) : (
        <ScrollView scrollEnabled>
          <Input
            Text={"email"}
            iconName="email"
            KBtype="email-address"
            lock={false}
            onChangeText={(data) => setEmail(data)}
            bdColor={emailExisted === 1 ? "grey" : "red"}
          />
            {error.email !== '' && <Text style={style.errorText}>{error.email}</Text>}
          <Input
            Text={"password"}
            iconName="lock"
            KBtype="default"
            onChangeText={(data) => setPassword(data)}
            lock={lock}
            showRightIcon={true}
            rightIconName={rightIcon}
            rightIconAction={() => setVisibility()}
            bdColor={wrongDetails === 1 ? "red" : "grey"}
          />
          {error.password !== "" ? (
            <Text style={style.errorText}>{error.password}</Text>
          ) : (
            ""
          )}
          <Space height={20} bgColor={"transparent"} />
          {loading === false ? (
            <SignInButton title={"Login"} Onpress={SignIn} />
          ) : (
            <ActivityIndicator
              animating={loading}
              size="small"
              color="#F67F00"
            />
          )}

          <TouchableOpacity
          // onPress={()=>navigation.navigate("ForgetPassword")}
          >
            <Text
              style={{
                textDecorationLine: "underline",
                color: "#707070",
                textAlign: "right",
                marginBottom: 10,
              }}
            >
              forgot your password??
            </Text>
          </TouchableOpacity>
          <View>
            <Text
              allowFontScaling={false}
              style={{
                fontSize: 16,
                marginLeft:
                  Platform.OS === "ios" ? windowWidth * 0.2 : windowWidth * 0.2,
              }}
            >
              Don't have an account{" "}
              <TouchableOpacity onPress={() => router.push("/signup")}>
                <Text
                  allowFontScaling={false}
                  style={{
                    fontSize: 12,
                    color: `rgba(255,140,0, 1.0)`,
                    fontWeight: "bold",
                  }}
                >
                  Signup
                </Text>
              </TouchableOpacity>
            </Text>
          </View>
          <View
            style={{
              marginBottom:
                Platform.OS === "ios"
                  ? windowHeight * 0.15
                  : windowHeight * 0.15,
            }}
          ></View>
        </ScrollView>
      )}
      <StatusBar style="dark" />
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.02 : windowWidth * 0.02,
    marginRight:
      Platform.OS === "ios" ? windowWidth * 0.02 : windowWidth * 0.02,
  },
  backIcon: {
    marginTop: Platform.OS === "ios" ? windowWidth * 0.15 : windowWidth * 0.15,
  },
  button: {
    padding: 8,
    borderRadius: 8,

    backgroundColor: "transparent",
  },
  headText: {
    fontWeight: "bold",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.05 : windowWidth * 0.05,
    marginTop: Platform.OS === "ios" ? windowWidth * 0.02 : windowWidth * 0.02,
    marginBottom:
      Platform.OS === "ios" ? windowWidth * 0.02 : windowWidth * 0.02,
  },
  errorText: {
    color: "red",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15,
  },
});

export default Login;
