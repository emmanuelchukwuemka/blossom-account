import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
  Alert,
} from "react-native";
import { Store, vendor } from "../../types/product.interface";
import { avater } from "../../bloomzon-reels/screens/BloomzonReels";
import { getErrorMessage, parse } from "../../../logics/date";
import { useEffect, useState } from "react";
import { bloomzonlive_api } from "../../../configs/api";
import { router } from "expo-router";

const ContactusModal = ({ visible, onClose,store }:{
  visible:boolean,
  onClose:any,
  store:Store
}) => {
const [vendorUser,setvendoruser]=useState<vendor>();
const [loadingVendor,setLoadingVendor]=useState<boolean>(true);
const [error,setError]=useState<string>("");
const fetchVendorData=async ()=>{
  try{
    setLoadingVendor(true);
const res=await bloomzonlive_api.get("/stores/vendor/"+store?.vendor_id);
console.log(res.data);
if(res.data.data)setvendoruser(res.data.data);
  }
  catch(Err:any){
setError(getErrorMessage(Err))
  }
  finally{
    setLoadingVendor(false);
  }
}
useEffect(()=>{
fetchVendorData();
},[]);


const handleCall = () => {
  const call_data = {
    receiverName: store?.name || "Bloomzon User",
    receiverProfilePicture: parse(store?.metadata as any)?.picture || avater,
    receiverId: vendorUser?.user_id,
  };

  router.push({
    pathname: "/voice-call/call",
    params: { call_data: JSON.stringify(call_data) }, // must stringify for router
  });
};
  const options = [
    {
      id: 1,
      label: "Call us",
      icon: require("../assets/icons/Call.png"), 
      bgColor: "#FF7A00",
      onPress:()=>{
        if(loadingVendor)return Alert.alert("Error","Please wait while we fetch vendor details");
        if(!vendorUser)return Alert.alert("Error","This store has no vendor");
        
        
        handleCall();
        
          


      }
    },
    {
      id: 2,
      label: "Chat us",
      icon: require("../assets/icons/messenger.png"),

      bgColor: "#FFD369",
      onPress:()=>{
        Alert.alert("Coming soon","This feature is still under development")
      }
    },
    {
      id: 3,
      label: "Email us",
      icon: require("../assets/icons/Mail.png"),
      bgColor: "#4DD4C6",
      onPress:async ()=>{
  const email = (store as any).email;
  if(!email)return Alert.alert("Error","This store has no email")
  const subject = "Hello 👋";
  const body = "I’d like to contact you.";
  const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const canOpen = await Linking.canOpenURL(url);
  if (canOpen) {
    await Linking.openURL(url);
  } else {
    Alert.alert("No email app found");
  }


      }
    },
    {
      id: 4,
      label: "Schedule call",
      icon: require("../assets/icons/calendar.png"), 
      onPress:()=>{
        if(loadingVendor)return Alert.alert("Error","Please wait while we fetch vendor details");
        if(!vendorUser)return Alert.alert("Error","This store has no vendor");
        
       router.push({
  pathname: "/voice-call/schedule", // match your folder structure (e.g. app/voice-call/schedule-call.tsx)
  params: {
    call_data: JSON.stringify({
      receiverName: store?.name || "Bloomzon User",
      receiverProfilePicture:
        parse(store?.metadata as any)?.picture || avater,
      receiverId: vendorUser?.user_id,
    }),
  },
});
    },
      bgColor: "#8A8A8A",
    },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Contact us</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Options */}
          <View style={styles.optionsRow}>
            {options.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.optionContainer}
                onPress={() => {
                  onClose();
                  if(item.onPress){
                    return item.onPress();
                  }
                }}
              >
                <View
                  style={[
                    styles.iconWrapper,
                    { backgroundColor: item.bgColor },
                  ]}
                >
                  <Image source={item.icon} style={styles.icon} />
                </View>
                <Text style={styles.optionLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  close: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  optionContainer: {
    alignItems: "center",
    flex: 1,
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: {
    width: 28,
    height: 28,
    tintColor: "#fff",
    resizeMode: "contain",
  },
  optionLabel: {
    fontSize: 13,
    color: "#333",
    textAlign: "center",
    marginBottom: 30,
  },
});

export default ContactusModal;
