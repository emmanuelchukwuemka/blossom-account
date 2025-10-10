
import {
  StyleSheet,
  View,
  Platform,
  Dimensions,

} from "react-native";
import { useRouter } from "expo-router";


import SignInButton from "../../components/GetStartedButton";



const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const AccountScreen= () => {


const navigation = useRouter();





  const LogOutForm = async () => {

      navigation.navigate("/screen3");


    
  };

  const LogOut = () => {
    LogOutForm();
  };

  const LogOUT = () => {

    return (
      <View>
        <SignInButton title={"Log Out"} Onpress={LogOut} />
      </View>
    );
  };

  return (
    <View style={style.container}>
        <LogOUT />

    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: `white`,
    padding: windowWidth * 0.05,
  },
  backIcon: {
    marginTop: Platform.OS === "ios" ? windowWidth * 0.15 : windowWidth * 0.15,
  },

});

export default AccountScreen;

