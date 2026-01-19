import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  Modal,
  FlatList,
  StyleSheet,
  TouchableHighlight,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors';
import useNavHeight from 'bloomzonlive/hooks/useNavHeight';
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault';
import { Colors } from 'bloomzonlive/constants/Colors';
import globStyle from 'bloomzonlive/glob/style';
import { Divider } from 'react-native-elements';
import useUser from 'bloomzonlive/hooks/useUser';
import { Post, PostProfile } from '../../types/post.types';
import { RetailedProduct } from 'bloomzonlive/app_modules/blozomSearch/staticData/products.interface';
import { uploadImage } from 'bloomzonlive/logics/uploadImage';
import { api } from 'bloomzonlive/configs/api';
import ProductService from 'services/products/productServices';
import { router, useLocalSearchParams } from 'expo-router';
import { formatToNaira } from 'bloomzonlive/logics/lib';
import { AxiosError } from 'axios';
import { getErrorMessage } from 'bloomzonlive/logics/date';
import { CommonUser } from 'bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice';
import PostProfileServices from '../profile/profile.services';

const CreateSuccess: React.FC = () => {
  const height = useNavHeight();
  const { file } = useLocalSearchParams() as any;
  const { user, token } = useUser();

  const [selectedProduct, setSelectedProduct] = useState<RetailedProduct | null>(null);
  const [productsList, setProductsList] = useState<RetailedProduct[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [pleaseWait, setPleaseWait] = useState(false);
  const [productPrice, setProductPrice] = useState<number>(0);
  const [currentOperation,setCurrentOperation]=useState<string>("")
  const [postTitle, setPostTitle]=useState<string>("")

  const [fetchingProducts,setFetchingProducts]=useState<boolean>(false);
  const [fetchProductError,setFetchProductError]=useState<string>("");

  const [profile,setProfile]=useState<PostProfile>();
   const fetchProfileDetails=async (userId:string)=>{
      try{
        const data=await PostProfileServices.getProfileByUserId(userId,user as CommonUser);
        if(data)setProfile(data);
      }
      catch{
      }
    }
    
    console.log(profile)
  const fetchProducts = async () => {
    try {
      console.log("fetching products");
      setFetchingProducts(true)
      const { data } = (await ProductService.getRetailerProducts()) as any;
      setProductsList(data);
    } catch (er: any) {
      console.error(er);
      setFetchProductError(getErrorMessage(er));
    }
    finally{
      setFetchingProducts(false)
    }
  };

  useEffect(() => {
    fetchProducts();
    if(user)fetchProfileDetails(user?.id.toString() as string);
  }, [user]);

  const submit = async () => {
    try {
      if (!user?.id) return Alert.alert("You must login to create a post");
      if (!selectedProduct) return Alert.alert("Please select a product to add to your post");
setCurrentOperation("uploading...")
      setPleaseWait(true);

      const { url:fileUrl } = await uploadImage(file as string);
      setCurrentOperation("publishing...")
      const postData: Post | any = {
        user: user?.id.toString(),
        userImage: profile ? profile?.profilePic:(user as CommonUser).picture || "https://res.cloudinary.com/dms52tipw/image/upload/v1768572180/download_11_uafhcs.jpg",
        productImage: selectedProduct.productMedia[0]?.url || fileUrl ,
        userName:profile? profile?.publicName : (user as CommonUser).first_name+" "+(user as CommonUser).first_name,
        productId: selectedProduct.id,
        productCurrency:selectedProduct?.currency?.code,
        extraVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        extraPostUrl: fileUrl,
        title: postTitle ||selectedProduct.name,
        price:selectedProduct?.base_price,
        size: selectedProduct.metadata?.specifications[0]?.value || "unknown",
      };


      const res = await api.post("/posts/", postData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 200 || res.status === 201) {
       router.push({
        pathname:"/posts/create-success",
        params:{file:fileUrl}
       })
        
    

      } else {
        Alert.alert("Error", "There was an error while publishing your post, please try again later");
      }
    } catch (er: AxiosError | any) {
        console.log(JSON.stringify(er.response))
      Alert.alert("Error", "There was an error while publishing your post, please try again later");
    } finally {
      setPleaseWait(false);
    }
  };

  const bottomH=useNavHeight();
  return (
    <View style={{ flex: 1, backgroundColor: GENERAL }}>
      <View style={{ height }} />
      <SearchInputDefault allowBack />
      <View style={{ height: 20 }} />
      <View style={{ flex: 1, backgroundColor: Colors.white }}>
        <View style={{ height: 30 }} />
        <View style={[globStyle.justifyCenter, globStyle.flexItem, { height: 200 }]}>
          <Image
            source={{ uri: file }}
            style={{ width: "90%", height: "100%", borderRadius: 10 }}
          />
        </View>

        <View style={{ height: 15 }} />
        <Divider />
        <View style={{ height: 10 }} />

        <View style={{ padding: 16 }}>
          <Text style={{ color: Colors.darkGray, fontSize: 17, fontWeight: "bold" }}>
            Add products & subscriptions
          </Text>
        </View>

        <View style={[globStyle.alignCenter, globStyle.flexItem, globStyle.flexGap10, { padding: 10 }]}>
          <TouchableOpacity
            style={{
              width: 80,
              height: 80,
              borderRadius: 10,
              backgroundColor: "rgb(244, 244, 248)",
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => setModalVisible(true)}
          >
            {selectedProduct ? (
              <Image
                source={{ uri: selectedProduct.productMedia[0]?.url }}
                style={{ width: "100%", height: "100%", borderRadius: 10 }}
              />
            ) : (
              <Text style={{ color: Colors.gray, fontSize: 40 }}>+</Text>
            )}
          </TouchableOpacity>

          <View>
            {selectedProduct ? <View>
            <Text>{selectedProduct.name}</Text>
            <Text>{selectedProduct.currency.code=="NGN" ? "₦" : "$"} {formatToNaira(Number(selectedProduct.base_price)||0,false)}</Text>
            <TouchableHighlight onPress={() => setModalVisible(true)}><Text style={{color:Colors.gray,textDecorationColor:"gray"}}>Tab here to change product</Text>
            </TouchableHighlight>

            </View>:
            <Text>{"Add at least 1 product"}</Text>}

          </View>
        </View>

        <View style={{ padding: 10 }}>
          <TextInput
            style={[globStyle.input, { minHeight: 70 }]}
            multiline
            numberOfLines={4}
            onChangeText={(text) => setPostTitle(text)}
            placeholder="Write a caption (Optional)"
          />
        </View>

        <View style={{ height: 30 }} />

        <View style={{ padding: 16 }}>
          <TouchableOpacity disabled={pleaseWait} style={[globStyle.button,{
            opacity: pleaseWait ? 0.5 : 1
          }]} onPress={submit}>
            <Text style={globStyle.buttonText}>{pleaseWait ? currentOperation : "Create post"}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Modal for product selection */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            
            <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
              Select a product
            </Text>


            {fetchProductError ? <Text style={{
              color:"red",
              textAlign:"center",
              width:"100%"
            }}>{fetchProductError}</Text>:fetchingProducts ? <Text 
            style={{
              
              width:"100%"
            }}
            >loading bloomzon products <ActivityIndicator size={20}/></Text>:null}
            <FlatList
              data={productsList}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.productItem}
                  onPress={() => {
                    setSelectedProduct(item);
                    setModalVisible(false);
                  }}
                >
                  <Image
                    source={{ uri: item.productMedia[0]?.url }}
                    style={{ width: 60, height: 60, borderRadius: 5 }}
                  />
                  <View style={{ marginLeft: 10, flex: 1 }}>
                    <Text numberOfLines={1} style={{ fontWeight: "bold" }}>{item.name}</Text>
                    <Text>
                         {item.currency.symbol} {formatToNaira(item.base_price,false)}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={[globStyle.button, { marginTop: 10 }]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={globStyle.buttonText}>Cancel</Text>
            </TouchableOpacity>

            <View style={{height:bottomH}}/>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CreateSuccess

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },
  modalContainer: {
    width: "100%",
    maxHeight: "80%",
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 16,
    
  },
  productItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomColor: "rgba(0,0,0,0.1)",
    borderBottomWidth: 1,
  },
});
