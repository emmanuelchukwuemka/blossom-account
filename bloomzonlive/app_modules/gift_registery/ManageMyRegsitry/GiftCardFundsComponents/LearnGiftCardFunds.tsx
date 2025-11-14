import React from "react";
import { View, Text, ScrollView } from "react-native";
import { screenPadding } from "../../../../glob/style";
import { Colors } from "../../../../constants/Colors";
import { BR } from "../../../../utils/height";
import MyButton from "../../../../utils/button";
import { router } from "expo-router";

const BloomzonGiftCardFunds = () => {
    return (
        <ScrollView style={{ flex: 1, padding: 0, backgroundColor:Colors.white }}>
            <View style={{ padding: screenPadding, borderRadius: 12, backgroundColor: "#fff" }}>
                <Text style={{ fontSize: 19, fontWeight: "bold", marginBottom: 10, color: "#333" }}>
                    Bloomzon Gift Card Funds: A New Way to Receive Contributions
                </Text>
                
                <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 15 }}>What Are Bloomzon Gift Card Funds?</Text>
                <Text style={{ fontSize: 14, color: "#555", marginTop: 5 }}>
                    Bloomzon Gift Card Funds allow friends, family, and well-wishers to contribute any amount toward a personalized fund of your choice. Each contribution is received as a Bloomzon eGift Card, which you can redeem and use for eligible purchases on the Bloomzon platform.
                </Text>
                
                <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 15 }}>Am I Receiving Cash?</Text>
                <Text style={{ fontSize: 14, color: "#555", marginTop: 5 }}>
                    At this time, we do not offer direct cash withdrawals. Instead, you are creating a Gift Card Fund where contributions are received as Bloomzon eGift Cards. These funds can be used to purchase products and services available on Bloomzon.
                </Text>
                
                <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 15 }}>How Do I Redeem My Gift Card Fund Contributions?</Text>
                <Text style={{ fontSize: 14, color: "#555", marginTop: 5 }}>
                    You will receive a confirmation email whenever someone contributes to your Bloomzon Gift Card Fund. To redeem the contribution:
                </Text>
                <Text style={{ fontSize: 14, color: "#555", marginTop: 5, marginLeft: 15 }}>1. Visit your Thank You List on Bloomzon.</Text>
                <Text style={{ fontSize: 14, color: "#555", marginLeft: 15 }}>2. Select the contribution and apply it to your Bloomzon Gift Card balance.</Text>
                <Text style={{ fontSize: 14, color: "#555", marginLeft: 15 }}>3. Once redeemed, the funds will be available for use immediately.</Text>
                
                <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 15 }}>How Do I Use My Redeemed Funds for Purchases?</Text>
                <Text style={{ fontSize: 14, color: "#555", marginTop: 5 }}>
                    After redemption, your Bloomzon Gift Card balance will reflect the contributed amount. You can then use these funds to make purchases across eligible products and services on Bloomzon. Please note that certain items, such as other gift cards and specific restricted goods, may not be purchasable with a Bloomzon Gift Card.
                </Text>
                
                <Text style={{ fontSize: 14, color: "#777", marginTop: 20, fontStyle: "italic" }}>
                    For more details, please refer to the Bloomzon Gift Card Fund Help Section and Gift Card Usage Policy.
                </Text>
                <BR height={20}/>
                <MyButton onPress={()=>{
  
  // console.log("")
//   navigation.navigate("CreateGiftFunds" as never);
  router.push("/registry-screens/create-gift-funds" as never)

}} style={{backgroundColor:Colors.yellow}}><Text style={{fontWeight:"bold",textAlign:"center",color:Colors.white}}>Create and personalize a Gift Card Fund</Text></MyButton>

            </View>
        </ScrollView>
    );
};

export default BloomzonGiftCardFunds;
