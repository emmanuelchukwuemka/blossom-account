import React,{useState} from 'react'
import {View , Text ,StyleSheet ,TouchableOpacity ,Platform,Dimensions} from 'react-native'
import { ScrollView } from 'react-native-virtualized-view';
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import YourAccountHeader from '../../components/YourAccountHeader';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import { useSelector } from 'react-redux';



  const YourAccount = () =>
  {

    const isLoggedIn = useSelector((state:any) => state.appState.isLoggedIn);
    const navigation = useRouter()   

      return(
        <View >
          <YourAccountHeader />
          <ScrollView>
          <View >
           <Text style ={style.headText}> Account Settings </Text>
           
          <TouchableOpacity
            onPress={()=>navigation.navigate("/login")}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Login & Security</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <TouchableOpacity
               onPress = {() => navigation.navigate("/coming-soon")}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Login With Bloomzon</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <TouchableOpacity
                onPress={()=>navigation.navigate("/signup")}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Register A Business Account</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            {
            /*
            <TouchableOpacity
            onPress={()=>navigation.navigate("switchaccount")}
              >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Bloomzon Buyer/Seller Central</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <TouchableOpacity
              //onPress={()=>navigation.navigate("switchaccount")}
             >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Switch Account</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            */
            }
            <TouchableOpacity
               onPress = {() => navigation.navigate("/(view)/currency")}
             >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Change Currency</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
                onPress = {() => navigation.navigate("/coming-soon")}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Delete your account</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <TouchableOpacity
              onPress = {() => navigation.navigate("/coming-soon")}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>My Coupon</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <TouchableOpacity
              onPress = {() => navigation.navigate("/(screens)/(Address)/YourAddresses")}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>My Address</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <TouchableOpacity
              onPress = {() => navigation.navigate("/coming-soon")}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Manage Your Profile</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <TouchableOpacity
                onPress = {() => navigation.navigate("/coming-soon")}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Manage Your Accounts/IDs</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
       
          </View>
         
           <View style={{marginBottom:200}}>

           </View>
          </ScrollView>
        </View>
      )
  }
  const style = StyleSheet.create({

    headText:{
        marginTop:windowWidth * 0.03,
        marginBottom:windowWidth * 0.03,
        marginLeft:windowWidth * 0.03,
        fontWeight:"600",
        fontSize:windowWidth * 0.065,
    },
      MenusContainer:{
      flexDirection:'row',
      alignItems:'center',
      justifyContent:'space-between',
      width:windowWidth * 0.95,
      height:windowWidth * 0.15,
      backgroundColor:'rgba(255, 255, 255, 0.7)',
      borderColor:'grey',
      borderWidth:1,
      borderBottomWidth:0,
      marginTop:windowWidth * 0.00,
      marginLeft:windowWidth * 0.03,
    },
    MenusContainerLast:{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        width:windowWidth * 0.95,
        height:windowWidth * 0.11,
        backgroundColor:'rgba(255, 255, 255, 0.7)',
        borderColor:'grey',
        borderWidth:1,
        borderBottomWidth:1,
        marginTop:windowWidth * 0.00,
        marginLeft:windowWidth * 0.03,
      },
    MenusText:{
      color:"black",
      fontSize:windowWidth * 0.047,
      fontWeight:'400',
      marginLeft:windowWidth * 0.03,

    }

});
  export default YourAccount;

  /*
           <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
             >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Subscription & Membership</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
                 <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Shop For Kids By Age</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Teens Program & Teens Account</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
           
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Bloomzon Key Settings</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Bloomzon Logistics</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainerLast}>
                <Text style={style.MenusText}>Store Analytics</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <Text style ={style.headText}> Payments & Discounts </Text>
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Your Payment</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Bloomzon Wallet</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Bloomzon Coupon</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Bloomzon Coins</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Buy And Manage  Gift Cards</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Your Bloomzon Gifts Cards</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Shop with Point Bonous</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>3rd Parties Credit Card installment</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Choose Later Delivery & Get Reward</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainerLast}>
                <Text style={style.MenusText}>Buy On Bloomzon & Pick-Up Reward</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <Text style ={style.headText}> Message Center </Text>
            
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainerLast}>
                <Text style={style.MenusText}>Your Message to Bloomzon Help Desk</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <Text style ={style.headText}>Notification Settings </Text>
            
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Orders</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
                   
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Promotion</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Activities</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Deals Or Sales Alert</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Purchase Reminder</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Product on Your Cart Reminder</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainerLast}>
                <Text style={style.MenusText}>My Inquiries</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <Text style ={style.headText}> Personalized Content </Text>
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>My Profile</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>My Fan Shop</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainerLast}>
                <Text style={style.MenusText}>Recommendation</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

                 <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Bloomzon Food & Grocery Settings</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>

            <TouchableOpacity
             // onPress = {()=>setSettingsDropDownState(~SettingsDropdownState)}
           >
            <View style = {style.MenusContainer}>
                <Text style={style.MenusText}>Manage Content And Device</Text>
                <Ionicons name="chevron-forward-outline" size={24} color="black" />
            </View>     
            </TouchableOpacity>
*/
