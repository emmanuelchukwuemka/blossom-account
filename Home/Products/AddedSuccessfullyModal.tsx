import React,{useState} from "react"
import {View ,StyleSheet,Text, Modal,Pressable,Platform,Dimensions,TouchableOpacity} from "react-native"
import { useDispatch,useSelector } from "react-redux"
import { setAddToCartModalVisible,setAddToCartSuccessfullyModalVisible} from "../../Redux/Stores/appSettings"
import { Ionicons } from '@expo/vector-icons';
import { addToCart } from "../../Redux/Stores/cartStore";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import { M } from "../../components/Styles/style";
import { iOSFont,AndroidFont } from "../../assets/fonts/Fonts";

const AddedSuccessfullyModal = () =>
{
    const modalVisible = useSelector((data:any)=>data.appState.addToCartSuccessfullymodalVisible)
    const dispatch = useDispatch();
    setTimeout(()=>{dispatch(setAddToCartSuccessfullyModalVisible(false))},1000)
  
    return(
        <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
      
        }}>
          <Pressable
              style={{height:"0%",backgroundColor: 'rgba(52, 52, 52, 0.9)'}}
              onPress={() => dispatch(setAddToCartSuccessfullyModalVisible(false))}>
             
            </Pressable>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>

            <View style={{flexDirection:"row",alignItems:"center",justifyContent:"center",margin:M(0.02)}}>
                <Ionicons  style={{marginLeft:-M(0.04)}} name="checkmark-circle" size={30} color="green" />
                <Text style={{color:"white",fontSize:M(0.04),fontWeight:"800",}}>Added to cart</Text>
            </View>
            <Text style={{color:"green",fontSize:M(0.03),fontWeight:"500",alignSelf:"center"}}>Only 4 left! Check out now!</Text>
            <TouchableOpacity
              style={styles.buynowbutton}
              //onPress={() =>{dispatch(setAddToCartModalVisible(false));navigation.navigate("BuyNowSummary",{Product:product[0]})}}
            >
               <Text style={styles.buynowbuttonText}>Go to cart</Text>
           </TouchableOpacity>
    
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
  

    },
    modalView: {
      margin: 10,
      marginTop:M(0.5),
      backgroundColor:"rgba(52, 52, 52, 0.9)",
      borderRadius: 1,
      width:"70%",
      height:M(0.3),
      borderTopRightRadius:10,
      borderTopLeftRadius:10,
      borderBottomRightRadius:10,
      borderBottomLeftRadius:10
    },
    buynowbutton:{
       width:Platform.OS === 'ios'?windowHeight * 0.13:windowHeight * 0.13,
       height:Platform.OS === 'ios'?windowHeight * 0.035:windowHeight * 0.035,
       borderWidth:2,
       borderColor:"white",
       alignItems:"center",
       justifyContent:"center",
       borderRadius:5,
       marginLeft:M(0.2),
       marginTop:M(0.03)
    },buynowbuttonText:{
       color:"white",
       fontWeight:"500",
       fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
       fontSize:M(0.025)
    },
  });

export default AddedSuccessfullyModal;

//