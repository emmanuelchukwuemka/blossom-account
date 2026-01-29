import React from "react";
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import useEndpointData from "../blozomSearch/Hooks/useEndpointData";
import useNavHeight from "bloomzonlive/hooks/useNavHeight";
import { GeneralAdsStore } from "../app.interface";
import { ProductAdsV } from "./store/components/productAdsV";
import { SponsoredText } from "./store/components/sponsoredText";
import { Colors } from "bloomzonlive/constants/Colors";
import globStyle from "bloomzonlive/glob/style";

const HomeBox = () => {
  const imageUrl =
    "https://files.catbox.moe/pq4v1y.png"; // replace with actual extracted image URL if needed
  const ads=useEndpointData("/Ads");//get this very endpoint and return the data
  const h = useNavHeight();
  // console.log(ads.data)
const AdsProductsList=(ads.data||[]).filter((e:GeneralAdsStore | any)=>e.type=="product")
const rndomAds=AdsProductsList[Math.floor(Math.random()*AdsProductsList.length)]
  return (
    <>
           <View
          style={{ width: "100%", backgroundColor: Colors.white, padding: 10 }}
        >
          {rndomAds && <ProductAdsV ads={rndomAds} />}

        </View>
        <View style={[{width:"100%",padding:10},globStyle.flexItem,globStyle.flexEnd]}>
           <SponsoredText />
           </View>
    
    <View style={styles.container}>
        <Text style={styles.title}>Bloomzon Talent Catch Store</Text>

      <ImageBackground source={require("./assets/box-image.png")} style={styles.image} imageStyle={styles.imageStyle}>
        <View style={styles.overlay}>
          <Ionicons name="play-circle" size={48} color="white" />
        </View>
      </ImageBackground>

      <View style={styles.bottomSection}>
        <View style={styles.buttonsRow}>
          <TouchableOpacity onPress={()=>{
            router.push("/(tabs)/bloomzon-talent-catch")
          }} style={[styles.button]}>
            <Text style={styles.buttonText}>View Bloomzon Talent Catch</Text>
          </TouchableOpacity>
<View style={
  {
            borderRightWidth:1,
            borderRightColor:"#eee",
            height:"110%",
            marginTop:"2.5%"
          }  
}/>
          <TouchableOpacity onPress={()=>{
            router.push("/(tabs)/bloomzon-product-details")
          }} style={styles.button}>
            <Text style={styles.buttonText}>View Bloomzon Talent Store</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </>
  );
};

export default HomeBox;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 1,
    backgroundColor: "#fff",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  imageStyle: {
    resizeMode: "cover",
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 50,
    padding: 10,
  },
  bottomSection: {
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    padding:10,
    marginBottom: 10,
  },
  buttonsRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
  },
  buttonText: {
    fontSize: 12,
    color: "#333",
    fontWeight: "500",
  },
});
