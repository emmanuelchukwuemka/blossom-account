import React,{useState} from "react";
import {  StyleSheet,TouchableOpacity, TextInput ,View,Platform,Dimensions} from "react-native";
import { EvilIcons } from '@expo/vector-icons';
import { useDispatch } from "react-redux";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

const screenWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;



const SubCategoryHeader = () =>
{
     const navigation = useRouter();
     const dispatch = useDispatch();
     const [s,setS] = useState("");


        return ( 
        <View style = {styles.container}>
           <View > 
            <TouchableOpacity
              
              style={styles.backButton}
               onPress={()=>navigation.navigate("/(tabs)/category")}
           >
              <Ionicons name="arrow-back-outline" size={30} color="black" />
          </TouchableOpacity>
        </View>
          <View style={{flexDirection:"row",width:"86%",alignContent:"center",justifyContent:"center"}}> 
          <View style = {styles.search}>
           <EvilIcons name="search" size={24} color="black" />
        </View>
          <TextInput
        style={styles.input}
        placeholder = "Search SubCategory..."
        placeholderTextColor={"grey"}
      />
  
       </View>
      </View>
     );
}
const styles = StyleSheet.create({
  container:
     {
      marginTop:-20,
      backgroundColor: '#ADE5E3',
      flexDirection:"row",
      width:"100%",
      justifyContent:"center",
      alignItems:"center",
      alignContent:"center",
      paddingBottom:3


  },
  backButton:{
      marginTop:Platform.OS === 'ios'? windowHeight * 0.07:windowHeight * 0.07,
      marginRight:2,
      marginLeft:0
      
    },
  input: {
    height: Platform.OS === 'ios'? windowHeight * 0.04:windowHeight * 0.04,
    marginTop:Platform.OS === 'ios'? windowHeight * 0.08:windowHeight * 0.08,
    padding: screenWidth * 0.02,
    width:"90%",
    borderColor:"blue",
    backgroundColor:"white",
    marginBottom:Platform.OS === 'ios'? screenWidth  * 0.012: windowHeight  * 0.012,
    paddingBottom:Platform.OS === 'ios'? screenWidth  * 0.02: screenWidth * 0.02,
    borderTopLeftRadius:5,
    
  },
  search:
  {
    backgroundColor:"white",
    marginTop:Platform.OS === 'ios'? windowHeight * 0.08:windowHeight * 0.08,
    borderBottomLeftRadius:5,
    borderTopLeftRadius:5,
    marginBottom:10,
    marginLeft:0,
    paddingLeft:10,
    alignItems:"center",
    justifyContent:"center",
    height: Platform.OS === 'ios'? windowHeight * 0.04:windowHeight * 0.04,
  }
});
 
export default SubCategoryHeader;