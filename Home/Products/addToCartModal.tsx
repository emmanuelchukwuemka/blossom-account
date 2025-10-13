import React,{useState} from "react"
import {View,StyleSheet,Text, Modal,Pressable,Platform,ActivityIndicator ,TouchableOpacity } from "react-native"
import { useDispatch,useSelector } from "react-redux"
import { setAddToCartModalVisible,setSelectQtyModalVisible} from "../../Redux/Stores/appSettings"
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";


const AddToCartModal =()=>{

    const modalVisible = useSelector((data:any)=>data.appState.addToCartmodalVisible)
    const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      // fallback route if no history
      // you can change this to your main route
      navigation.navigate("index" as never);
    }
  };

    const [heartState,setHeartState] = useState(false)


      
    
     
  
    return(
        <Modal
        animationType="slide"
        transparent={true}
        visible=  {modalVisible}
        onRequestClose={() => {
      
        }}>
          <Pressable
              style={{height:"20%",backgroundColor: 'rgba(52, 52, 52, 0.8)'}}
              onPress={() => {dispatch(setAddToCartModalVisible(false));setHeartState(false)}}>
             
            </Pressable>  
            <View style={[styles.container, { paddingTop: insets.top }]}>
                  {/* Header */}
          
                  {/* Content */}
                  <View style={styles.content}>
                    <MaterialCommunityIcons
                      name="cart"
                      size={100}
                      color="rgb(255,145,0)"
                      style={styles.icon}
                    />
                    <Text style={styles.title}>Coming Soon</Text>
                    <Text style={styles.subtitle}>
                      This section is under construction. We’re preparing your manufacturer cart!
                    </Text>
                    <ActivityIndicator size="large" color="rgb(255,145,0)" style={{ marginTop: 20 }} />
                  </View>
                </View>
      </Modal>
    )
}

const styles = StyleSheet.create({
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',   
      backgroundColor:"grey",

    },
      container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    backgroundColor: "#fff",
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    lineHeight: 22,
  },
    modalView: {
      margin: 10,
      backgroundColor: 'white',
      borderRadius: 1,
      width:"100%",
      height:"100%",
      borderTopRightRadius:10,
      borderTopLeftRadius:10
    },
      
  });
 
export default AddToCartModal;

//