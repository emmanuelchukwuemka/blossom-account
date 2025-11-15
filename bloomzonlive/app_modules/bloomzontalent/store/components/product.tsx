import React, { memo, useCallback, useEffect, useState } from "react";
import {
  Alert,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AntDesign, Feather } from "@expo/vector-icons";
import { AirbnbRating } from "react-native-elements";
import { Skeleton } from "native-base";
import { WinnersProduct } from "../../productDetails/interface";
import { formatToDollars } from "../../../../logics/format";
import { parse, truncateString } from "../../../../logics/date";
import { Colors } from "../../../../constants/Colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { calculateRatingScore } from "../../logicFuncs";
import { shopBlockRadius, shopRoundedRadius } from "../../../../glob/style";
import { router, useFocusEffect } from "expo-router";

interface Props {
  product: WinnersProduct;
}

export const ProductItem: React.FC<Props> = memo(({ product }) => {
  const [selectedColor, setSelectedColor] = useState(parse(product.productColors)[0]);
  const [loading, setLoading] = useState(true); // To manage loader visibility
  // console.log(selectedColor.imageUrl.split(",")[0]);

  const [productStyle,setProductStyle]=useState<'rounded' | 'block'>("block")




   useFocusEffect(
      useCallback(() => {
        const get=async()=> {
          const style=  await AsyncStorage.getItem("storeStyleType")
            setProductStyle((style||"block") as 'block');
           }
           get();
      }, [])
    );
  // useEffect(()=>{
  //  const get=async()=> {
  // const style=  await AsyncStorage.getItem("storeStyleType")
  //   setProductStyle((style||"block") as 'block');
  //  }
  //  get();
  // },[])
  return (
    <View style={styles.container}>
      <TouchableOpacity  onPress={async () =>{
            try{
            await AsyncStorage.setItem("productId",product.id.toString());
            // navigate.navigate("WinnersProductDetails" as never)
            router.push("/talent-catch-screens/winners-product-details" as never )
            }
            catch(err:any){
Alert.alert("Something went wrong",err.message)
            }
            finally{
            }
          }
          }         style={styles.imageContainer}>
          {loading && <Skeleton
            height={180}
            borderRadius={productStyle=='rounded'  ? shopRoundedRadius:5}
            startColor="gray.200"
            endColor="gray.300"
          />}
        <ImageBackground
          style={[styles.image,{maxHeight:loading ? 0:undefined,borderRadius:productStyle == "rounded" ?  shopRoundedRadius:4 }]}
          imageStyle={[styles.image,{
            borderRadius:productStyle == "rounded" ? shopRoundedRadius:4 
          }]}
          source={{ uri: selectedColor.imageUrl.split(",")[0] }}
          onError={(error:any)=>{
            console.log("error happened",error)
          }}
          onLoadStart={() => setLoading(true)} // Show skeleton when image starts loading
          onLoad={() => setLoading(false)} // Hide skeleton when image finishes loading
          
        >
          <Pressable style={styles.icon}>
            <AntDesign size={23} name="scan1" />
          </Pressable>
        </ImageBackground>
      </TouchableOpacity>
      <View style={styles.colorPicker}>
        {parse(product.productColors).slice(0, 5).map((color, i) => (
          <Pressable
            key={i}
            onPress={() => setSelectedColor(color)}
            style={[
              styles.colorParent,
              color.color === selectedColor.color && styles.selectedParent,
              { backgroundColor: color.color },
            ]}
          >
            <View
              style={[
                styles.colorChild,
                color.color === selectedColor.color && styles.selectedChild,
                { backgroundColor: color.color },
              ]}
            ></View>
          </Pressable>
        ))}
      </View>
      <Text>{truncateString(product?.title || "", 50)}</Text>
      <View style={styles.ratingContainer}>
        <AirbnbRating
          count={5}
          defaultRating={Number(calculateRatingScore(parse(product?.reviews||"[]")))}
          size={15}
          showRating={false}
          isDisabled
        />
        <Text>({parse(product.reviews||"[]")?.length})</Text>
      </View>
      <View style={styles.priceContainer}>
        <Text style={styles.price}>
          {formatToDollars(product.condition.new.price)}
        </Text>
        <Pressable
          style={styles.cartButton}
          onPress={async () =>{
            try{
            await AsyncStorage.setItem("productId",product.id.toString());
            // navigate.navigate("WinnersProductDetails" as never)
            router.push("/talent-catch-screens/winners-product-details" as never)
            }
            catch(err:any){
Alert.alert("Something went wrong",err.message)
            }
            finally{
            }
          }
          }
        >
          <Feather size={18} name="shopping-cart" />
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  imageContainer:{
height:180,
overflow:"hidden"
  },
  container: {
    padding: 10,
    width: "48%",
    marginVertical: 10,
  },
  image: {
    height: 180,
    borderRadius: 10,
    width:"100%"
  },
  icon: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "white",
    width: 33,
    height: 33,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  colorPicker: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 10,
  },
  colorParent: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  selectedParent: {
    width: 23,
    height: 23,
  },
  colorChild: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  selectedChild: {
    borderWidth: 2,
    borderColor: 'black',
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cartButton: {
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 20,
    width: 40,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
});
