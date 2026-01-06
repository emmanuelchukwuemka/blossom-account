import React, { useState } from "react";
import { View, Image, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Product } from "../../types/product.interface";
import parseURLs from "../../../utils/parseURLS";
import { formatToDollars } from "../../../logics/format";
import { Colors } from "../../../constants/Colors";
import { truncateString } from "../../../logics/date";

interface ProductInfoCardProps {
  product: Product;
  tab:"live1" | "live2",
  setTab:(tab:"live1" | "live2")=>void,
  onLayout?:(e:any)=>void
}

const ProductInfoCard: React.FC<ProductInfoCardProps> = ({ product,setTab,tab,onLayout}) => {
if(!product)return <></>
  return (
    <View style={styles.card}   onLayout={(e) => onLayout?.(e.nativeEvent.layout.height)}
>
      <View style={{ flexDirection: "row" }}>
        <Image
          source={{ uri: parseURLs(product?.images)?.[0] }}
          style={styles.image}
        />
        <View style={styles.details}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.description}>{truncateString(product.description,70)}</Text>
          <Text style={styles.price}>
            {formatToDollars(product.price)}
            <Text style={styles.oldPrice}>
              {formatToDollars(product.purchasePrice || 0)}
            </Text>
          </Text>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={tab === "live1" ? styles.primaryBtn : styles.secondaryBtn}
          onPress={() => setTab("live1")}
        >
          <Text
            style={[
              styles.btnText,
              tab !== "live1" ? { color: Colors.gray } : {},
            ]}
          >
            B-TV Live 1
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[tab === "live2" ? styles.primaryBtn : styles.secondaryBtn,{marginLeft:10}]}
          onPress={() => setTab("live2")}
        >
          <Text
            style={[
              styles.btnText,
              tab !== "live2" ? { color: Colors.gray } : {},
            ]}
          >
            B-TV Live 2
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  card: {
    padding: 10,
    backgroundColor: "#fff",
    marginVertical: 8,
  },
  image: { width: 100, height: 100, marginRight: 10,objectFit:'cover'
   },
  details: { flex: 1 },
  title: { fontWeight: "bold", fontSize: 16 },
  description: { color: "#707070", fontSize: 13 },
  price: { fontWeight: "bold", fontSize: 16, marginVertical: 4 },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "#707070",
    fontWeight: "400",
  },
  buttonRow: { flexDirection: "row", marginTop: 2,width:'100%',paddingHorizontal:0, },
  primaryBtn: {
    backgroundColor: "white",
    borderColor: Colors?.yellow,
    borderWidth:2,
    padding: 8,
    width:'48%',
    borderRadius: 4,
  },
  secondaryBtn: {
    borderColor:Colors.gray,
    width:'48%',

    borderWidth: 2,
    padding: 8,
    borderRadius: 4,
  },
  btnText: { color: Colors?.yellow,textAlign:'center' },
});

export default ProductInfoCard;
