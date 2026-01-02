import Header from "./Header"
import React, { useState, useEffect } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert
} from "react-native"
import { useDispatch, useSelector } from "react-redux"
import { ScrollView } from "react-native-virtualized-view"
import { useLocalSearchParams, useRouter } from "expo-router"

import ProductMedia from "Home/Products/ProductMedia/ProductMedia"
import ProductSpecification from "Home/Products/ProductSpecifications/ProductSpecification"
import ProductInfo from "Home/Products/ProductInfo/ProductInfo"
import ProductDescription from "Home/Products/ProductDescription/ProductDescription"
import ProductSelection from "Home/Products/ProductSelection/ProductSelection"

import { useAddToCartMutation } from "../../../../Redux/Stores/cartApi"

const windowHeight = Dimensions.get("window").height

const ProductDetails = () => {
  const router = useRouter()

  const userID = useSelector((state: any) => state.appState.userID)
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn)

  const [quantity] = useState(1)

  const params = useLocalSearchParams()
  const product = params.data ? JSON.parse(params.data as string) : null
  console.log('Product details product:', product)

  const [addToCart, { isLoading }] = useAddToCartMutation()

  if (!product) {
    return (
      <View>
        <Header />
        <Text style={{ textAlign: "center", marginTop: 40 }}>
          Product not found
        </Text>
      </View>
    )
  }

  /* ================= ADD TO CART ================= */

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      router.push("/login")
      return
    }

    if (!userID || !product?.id) {
      Alert.alert("Error", "Invalid product or user")
      return
    }

     const payload = {
      product_id: Number(product.id),
      product_title: product.name,
      product_image: product.images?.[0] ?? '',
      product_price: product.base_price,
      product_variation: {}, // ✅ EMPTY OBJECT ALLOWED
      quantity: Math.max(1, quantity)
    }


    try {
       await addToCart({
        userId: Number(userID),
        product: payload
      }).unwrap()
      Alert.alert("Success", "Product added to cart")
    } catch (error) {
      console.error("Add to cart failed:", error)
      Alert.alert("Error", "Failed to add product to cart")
    }
  }

  /* ================================================= */

  return (
    <View style={{ flex: 1 }}>
      <Header />

      <ScrollView>
        <ProductMedia Product={product} />
        <ProductInfo product={product} />
        <ProductSelection product={product} />
        <ProductDescription product={product} />
        <ProductSpecification product={product} />

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ===== FIXED ADD TO CART BAR ===== */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.addToCartBtn}
          onPress={handleAddToCart}
          disabled={isLoading}
        >
          <Text style={styles.addToCartText}>
            {isLoading ? "Adding..." : "Add to Cart"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default ProductDetails

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#E5E7EB"
  },

  addToCartBtn: {
    backgroundColor: "#F67F00",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center"
  },

  addToCartText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700"
  }
})
