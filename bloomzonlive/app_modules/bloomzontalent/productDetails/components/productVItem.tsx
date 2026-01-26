import React, { useCallback, useState } from 'react';
import { View, Text, Image, StyleSheet, Animated, Easing, TouchableOpacity, Alert } from 'react-native';
import { Colors } from '../../../../constants/Colors';
import globStyle, { shopBlockRadius, shopRoundedRadius, width } from '../../../../glob/style';
import { truncateString } from '../../../../logics/date';
import { Product } from '../../../app.interface';
import { WinnersProduct } from '../interface';
import { formatToDollars } from '../../../../logics/format';
import { AirbnbRating, Rating } from 'react-native-elements';
import MyButton from '../../../../utils/button';
import { styles } from '../../../blozomSearch/components/product-components/productItem';
import { calculateRatingScore } from '../../logicFuncs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BR } from '../../../../utils/height';
import { useFocusEffect, useNavigation } from 'expo-router';
import Spinner from 'util/custom/Spinner';

// Sample Product Data Interface
const ProductVItem = ({ product }: { product:WinnersProduct }) => {
  const [scale] = useState(new Animated.Value(1)); // Default scale value is 1 (normal size)
  const navigate=useNavigation()
  const routeName=navigate.getState().routes[navigate.getState().index].name;
const handleMouseEnter = () => {
    Animated.timing(scale, {
      toValue: 1.2, // Zoom in by 20%
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };

  const handleMouseLeave = () => {
    Animated.timing(scale, {
      toValue: 1, // Reset scale to normal size
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };
  const image=product.productColors?.[0].imageUrl
  const openProduct=async ()=>{
    try{
   await AsyncStorage.setItem("productId",product?.id?.toString())
  // console.log(route.name);
    //navigate.navigate("/WinnersProductDetails");
if(routeName==="WinnersProductDetails"){
  navigate.navigate("WinnersProductDetails2" as never)
}
else{
  navigate.navigate("WinnersProductDetails" as never)
}
    }
    catch(err:any){
      Alert.alert("Error",err.message)
    }
    finally{

    }
  }
const [buttonStatus,setButtonStatus]=useState<"processing" | "added">()
  const submit=()=>{
    setButtonStatus("processing");
    setTimeout(() => {
      setButtonStatus("added")
    }, 3000);

  }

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
  return (
    <TouchableOpacity style={[globStyle.borderRadius10, styles.container,{width:200,maxHeight:"auto",position:"relative",height:300,
      borderRadius: productStyle=='rounded' ? shopRoundedRadius:10
    }]} onPress={()=>openProduct()}> 
      <Animated.View
        style={[styles.imageWrapper, { transform: [{ scale }] }]}
        onTouchStart={handleMouseEnter} // Trigger zoom on hover
        onTouchEnd={handleMouseLeave} // Reset zoom when hover ends
      ><Image source={image? {uri:image}:require('../../assets/cloth2.jpeg')} style={[styles.image,{
       borderRadius: productStyle=='rounded' ? shopRoundedRadius:10
      }]} />
      </Animated.View>
      <View style={styles.infoContainer}>
        <Text style={styles.productName}>{truncateString(product.title,20)}</Text>
       
<View style={[globStyle.flexItem,globStyle.flexGap5,{flexWrap:"wrap"}]}>
       
    {product?.reviews && <AirbnbRating
          count={5}
          defaultRating={Number(calculateRatingScore(product.reviews))}
          size={15}
          showRating={false}
          isDisabled
        />}
        {product?.reviews && <Text>{product?.reviews?.length} reviews</Text>}
      </View>

        <Text style={[styles.productPrice,{fontWeight:"bold",color:Colors.gray}]}>{formatToDollars(Number(product?.price||0))}</Text>
        {/* <Text style={styles.productCategory}>{product.categoryId}</Text> */}
     

      </View>

<View style={{
        position:"absolute",
        bottom:0,
        width:"100%",
        padding:6
}}>
      <MyButton onPress={submit} style={{
    backgroundColor:buttonStatus=='added'?Colors.gray:Colors.yellow,
width:"110%",
borderRadius: productStyle=='rounded' ? shopRoundedRadius:10
}}>
    <Text style={[{color:"white",fontWeight:"bold"}
     
    ]}>
        {!buttonStatus?"Add to cart":buttonStatus=="processing"?<Spinner color='white' size={15}/>:"Added to Cart"}
    </Text>
</MyButton>
<BR height={10}/>
</View>
    </TouchableOpacity>
  );
};
export default ProductVItem
