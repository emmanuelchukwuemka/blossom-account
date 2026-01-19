import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  Modal,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { Product } from "../../types/product.interface";
import { Colors } from "../../../constants/Colors";
import BottomNavHeading from "../../../utils/bottomNavHeading2";

import ModalProductCard from "./ModalProductCards";
import ProductCard from "Home/Products/ProductCard";
import { SwapSearchProductsToRetailType } from "bloomzonlive/app_modules/blozomSearch/funcs/SwapSearchProductsToRetailType";

interface ProductSelectModalProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  loading?:boolean,
  error:string
}

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2; // 16px padding on both sides + 16px gap

const ProductsRenderOnModal: React.FC<ProductSelectModalProps> = ({
  open,
  onClose,
  products,
  loading,
  error
}) => {
 
  const renderItem = ({ item }: { item: Product }) => (
    <ModalProductCard item={item} />
  );

  return (
    <Modal
      visible={open}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      {/* Overlay background */}
      <Pressable style={styles.overlay} onPress={onClose} />

      {/* Bottom sheet */}
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.dragHandle} />
        </View>

<BottomNavHeading  text="Products" textStyle={{fontSize:20}} onClose={onClose}/>

{loading ? <View style={{flex:1,padding:30,display:"flex",alignItems:"center",justifyContent:"center"}}>
<ActivityIndicator size={30}/>
  
  </View>:(products.length == 0 || error) && <View style={{padding:20}}><Text style={{fontSize:18,textAlign:'center',fontStyle:"italic",marginVertical:20}}>{error||"No products found on this list"}</Text></View>}

        <FlatList
          showsVerticalScrollIndicator={false}
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: 16,
          }}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      </View>
    </Modal>
  );
};

export default ProductsRenderOnModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  container: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  header: {
    alignItems: "center",
    marginBottom: 12,
  },
  dragHandle: {
    width: 50,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#ccc",
  },
  heading: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: "#fafafa",
    borderRadius: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: "100%",
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: Colors.primary,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});
