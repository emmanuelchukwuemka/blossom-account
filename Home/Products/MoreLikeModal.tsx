import React,{useState,useEffect} from "react"
import {View ,StyleSheet,Text, Modal,Pressable,Platform,Dimensions,Image} from "react-native"
import { useDispatch,useSelector } from "react-redux"
import {  setMoreLikeModalVisible } from "../../Redux/Stores/appSettings"
import { Feather } from '@expo/vector-icons';
import { iOSFont,AndroidFont } from "../../assets/fonts/Fonts";
import { useNavigation } from "@react-navigation/native";
import ProductSkeleton from "./Skeleton/Product.Skeleton";
import ProductList from "./MoreLikeProductList";
import API from "../../constants/BackendAPI";
import { getOneImage } from "../../components/ImageProcessor";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

//
const MoreLikeModal =()=>{
    const moreLikeModalVisible = useSelector((data:any)=>data.appState.moreLikeModalVisible)
    const product  = useSelector((data:any)=>data.appState.modalProduct)
    const categoryId = product[0].categoryId
    const dispatch = useDispatch();
    const image = getOneImage(product[0].images)
    console.log(image)
    const [isLoading, setLoading] = useState(true);
    const [data, setData] = useState([]);
    const navigation = useNavigation();
    let SQL = `SELECT * FROM products WHERE categoryId=\'${categoryId}\' LIMIT 100`
    const LMT = 100; // Define LMT as the limit value

    const FetchProducts = async () => {
        try {
         const requestOptions = {
           method: 'POST',
           Accept:'application/json',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({"LMT":`${LMT}`,"sql":`${SQL}`})
            };
         const response = await fetch(`${API.BASE_URL}/products`,requestOptions)
         const products = await response.json();
         var dataS = products
         dataS.sort((a: any, b: any) => b.percentageOff - a.percentageOff)
         //const x = shuffle(dataS)
         setData(dataS);

       } catch (error) {
         //setError(true);
       } finally {
         setLoading(false);    
         
       }  
     }
   
       useEffect(() => {
         FetchProducts();    
       
       }, []);


    return(
        <Modal
        animationType="slide"
        transparent={true}
        visible={moreLikeModalVisible}
        onRequestClose={() => {
      
        }}>
          <Pressable
              style={{height:"20%",backgroundColor: 'rgba(52, 52, 52, 0.8)'}}
              onPress={() => dispatch(setMoreLikeModalVisible(false))}>
             
            </Pressable>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
         <View style={{display:"flex",flexDirection:"row"}}>
          <Image
               style={styles.image}
               source={{ uri:image}}
             />
           <Text style={styles.MoreLikeText}>More Like This</Text>
          <Pressable
              onPress={() => dispatch(setMoreLikeModalVisible(false))}
           >
             <Feather name="x"  style = {{marginTop:Platform.OS === 'ios'?-(windowWidth * 0.09):-(windowWidth * 0.09),marginLeft:Platform.OS === 'ios'?(windowWidth * 0.45):(windowWidth * 0.45)}} size={24} color="white" />
          </Pressable>
          </View>
          <View style={{flex:1,marginTop:Platform.OS === 'ios'?windowWidth * 0.0:(windowHeight * 0.0),}}>
              {isLoading?<ProductSkeleton isLoading={isLoading} />:<ProductList data={data} />}
          </View>
          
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
    modalView: {
      margin: 10,
      backgroundColor: 'white',
      borderRadius: 1,
      width:"100%",
      height:"100%",
      borderTopRightRadius:10,
      borderTopLeftRadius:10
    },image:{
        width:Platform.OS === 'ios'?windowWidth * 0.1:windowWidth * 0.1, 
        height: Platform.OS === 'ios'?windowWidth * 0.1:windowWidth * 0.1,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.04:windowWidth * 0.05,
        marginTop:Platform.OS === 'ios'?windowWidth * 0.07:windowWidth * 0.08,
        marginBottom:20
     },
    MoreLikeText:{
      
        fontWeight:"500",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.037:windowWidth * 0.037,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
        color:"black",
        margin:Platform.OS === 'ios'?windowWidth * 0.034:windowWidth * 0.034,
        marginTop:Platform.OS === 'ios'?windowWidth * 0.094:windowWidth * 0.094,
      },
    priceContainer:{
      display:"flex",
      flexDirection:"row"
    },
    price:{
      color:"black",
      fontWeight:"bold",
      fontSize:Platform.OS === 'ios'?windowWidth * 0.045:windowWidth * 0.045,
      fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
      marginLeft:Platform.OS === 'ios'?windowWidth * 0.034:windowWidth * 0.034,
    },
    slashprice:{
        color:"black",
        fontWeight:"100",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
        textDecorationLine: 'line-through',
        textDecorationStyle: "solid",
        textDecorationColor: "black",
        marginTop:Platform.OS === 'ios'?windowWidth * 0.01:windowWidth * 0.01,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.0047:windowWidth * 0.0047,
      },
      cyberweekContainer:{
        display:"flex",
        flexDirection:"row",
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.034:windowWidth * 0.034,
        marginTop:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,
      },cyberweekText:{
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.014:windowWidth * 0.014,
        color:"#F67F00",
        fontWeight:"800",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.037:windowWidth * 0.037,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
      },colorContainer:{
        display:"flex",
        flexDirection:"row",
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.030:windowWidth * 0.030,
        marginTop:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,
        marginBottom:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,

      },colorHeader:{
        color:"#707070",
        fontWeight:"bold",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.045:windowWidth * 0.045,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.014:windowWidth * 0.014,
      },colorPicker:{
        color:"black",
        fontWeight:"bold",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.045:windowWidth * 0.045,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.014:windowWidth * 0.014,
      },
      sizeContainer:{
        backgroundColor:"#FFFFFF",
        height:Platform.OS === 'ios'?windowHeight * 0.13:windowHeight * 0.13,
        borderBottomWidth:1,
        borderBottomColor:"#E4E4E4",
   
      },
     sizeText:{
       fontSize:15,
       fontWeight:"bold",
       margin:4,
       marginLeft:8,
       color:"#707070",
   
     },
     sizeValue:{
       fontSize:15,
       fontWeight:"bold",
       color:"black"
     },
     buttonContainer:{
        display:"flex",
        flexDirection:"row",
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.030:windowWidth * 0.030,
        marginTop:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,
        marginBottom:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,
     },
     buynowbutton:{
        backgroundColor:"#FFFFFF",
        width:Platform.OS === 'ios'?windowHeight * 0.16:windowHeight * 0.16,
        height:Platform.OS === 'ios'?windowHeight * 0.05:windowHeight * 0.05,
        borderWidth:2,
        borderColor:"#F67F00",
        alignItems:"center",
        justifyContent:"center",
        borderRadius:5
     },buynowbuttonText:{
        color:"#F67F00",
        fontWeight:"500",
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
     },
     addToCartButton:{
        backgroundColor:"#F67F00",
        width:Platform.OS === 'ios'?windowHeight * 0.16:windowHeight * 0.16,
        height:Platform.OS === 'ios'?windowHeight * 0.05:windowHeight * 0.05,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.030:windowWidth * 0.030,
        borderWidth:2,
        borderColor:"#F67F00",
        alignItems:"center",
        justifyContent:"center",
        borderRadius:5
     },addToCartbuttonText:{
        color:"white",
        fontWeight:"500",
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
     }
      
  });
 
export default MoreLikeModal;

//