import React from "react";
import {  TouchableOpacity,StyleSheet, Text ,View,Platform,Dimensions} from "react-native";

import { useNavigation } from "@react-navigation/native";

const windowWidth  = Dimensions.get('window').width;
import { M } from "../../components/Styles/style";
import { router } from "expo-router";

const AppTabHeader = () =>
{
     const navigation = useNavigation();

     
 
        return ( 
        <View >
            <View style = {styles.container} >
     
            <TouchableOpacity
               style={styles.RetailTabButton}
               //onPress={() => navigation.navigate("WholeSaleTabs")}

             >
               <Text style={styles.retailText}>Retail/Wholesale</Text>

            </TouchableOpacity>
          
     
            <TouchableOpacity
               style={styles.RetailTabButton}
              // onPress={() => navigation.navigate("WholeSaleTabs")}

             >
               <Text style={styles.manufacturersText}>Manufacturers</Text>
            </TouchableOpacity>
           

            <TouchableOpacity
               style={styles.RetailTabButton}
              onPress={() => router.push("/(tabs)/source-by-region" as never)}

             >
               <Text style={styles.manufacturersText}>Source By region</Text>
            </TouchableOpacity>
           
           </View>

           <View style={{flexDirection:"row"}}>
           <View style={styles.Retailfooter}>
           </View>
           <View style={styles.wholeSalefooter}>
           </View>
           <View style={styles.wholeSalefooter}>
           </View>
           </View>
      </View>
     );
}
const styles = StyleSheet.create({
    container:
       {
        paddingTop:Platform.OS === 'ios'?windowWidth * 0.007:windowWidth * 0.008,
        backgroundColor: '#ADE5E3',
        flexDirection:"row",
        width:"100%",
        justifyContent:"space-around",
        alignItems:"center",
        alignContent:"center"

    },
    RetailTabButton: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: M(0.02),
    },
    retailText:{
       fontSize:M(0.032),
       fontWeight:"800",
       color:"orange",
       marginBottom:M(0.02)
    },
    productsText:{
      fontSize:M(0.032),
      fontWeight:"900",
      color:"black",
      marginBottom:5
    },
    wholesaleText:
    {
      fontSize:M(0.032),
      fontWeight:"900",
      marginLeft:Platform.OS === 'ios'?windowWidth * 0.037:windowWidth * 0.038,
      color:"white",
      marginBottom:M(0.02)
    },
    manufacturersText:{
      fontSize:M(0.031),
      fontWeight:"800",
      color:"black",
      marginBottom:M(0.02)
    },
    Retailfooter:{
      backgroundColor:"orange",
      height:Platform.OS === 'ios'?windowWidth * 0.007:windowWidth * 0.007,
      width:Platform.OS === 'ios'?windowWidth * 0.33:windowWidth * 0.33,
   
    },
    wholeSalefooter:
    {
      backgroundColor:"#ADE5E3",
      height:Platform.OS === 'ios'?windowWidth * 0.007:windowWidth * 0.005,
      width:Platform.OS === 'ios'?windowWidth * 0.33:windowWidth * 0.33,
    }
  });
 
export default AppTabHeader;