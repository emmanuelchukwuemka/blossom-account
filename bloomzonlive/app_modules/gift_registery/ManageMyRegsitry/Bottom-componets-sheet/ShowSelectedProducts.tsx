import React, { useEffect, useState, useRef } from 'react';
import {
  Animated,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { api } from '../../../../configs/api';
import { getErrorMessage } from '../../../../logics/date';
import { Product } from '../../../app.interface';
import { WinnersProduct } from '../../../bloomzontalent/productDetails/interface';
import {
  blozomRegistryState,
  setGuestShoppingList,
  setGuestShoppingSelection,
  setMyShoppingList,
  setMyShoppingSelection,
} from '../../../../redux/slices/giftRegistrySlice';
import BottomNavHeading from '../../../../utils/bottomNavHeading';
import { Colors } from '../../../../constants/Colors';
import globStyle from '../../../../glob/style';
import { BR } from '../../../../utils/height';
import RenderError from '../../../../utils/renderError';
import MyButton from '../../../../utils/button';
import { setBottomSheet } from '../../../../redux/slices/blozomSearchSlice';
import Spinner from 'util/custom/Spinner';
import { myShoppingList } from '../EditRegistryItem';
import { getErrorText } from 'bloomzonlive/app_modules/blozomSearch/Hooks/useEndpointData';

const ShowSelectedProducts = () => {
  const { myShoppingSelection,guestShoppingSelection, shoppingUserType,myShoppingList,guestShoppingList } = useSelector(
    (root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [products, setProducts] = useState<(Product | WinnersProduct)[]>([]);
  const dispatch = useDispatch();
  const animatedValues = useRef<{ [key: string]: Animated.Value }>({}).current;
  const getProducts = async (myShoppingList: myShoppingList[]) => {
    if (myShoppingList.length === 0) return setLoading(false);
    try {
      setLoading(true);
      setError("")
      const res = await api.get(`/registry-app/ProductsOfIds/?ids=${JSON.stringify(myShoppingList)}`);
      if (res.data.results) {
        setProducts(res.data.results);
        res.data.results.forEach((product: Product | WinnersProduct) => {
          animatedValues[product?.id] = new Animated.Value(0);
        });
      }
    } catch (err: any) {
       const er = getErrorMessage(err);
      if (err !== error) setError(getErrorText(err)||er);
    } finally {
      setLoading(false);
    }
  };

  const listSelection=(shoppingUserType!=="me" ? guestShoppingSelection: myShoppingSelection);
  useEffect(() => {
    getProducts( listSelection);
  }, []);




  const removeProduct = (productId: string) => {
    Animated.timing(animatedValues[productId], {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setProducts((prev) =>{
        const newProducts= prev.filter((e) => e?.id.toString() !== productId.toString());
        if(newProducts.length==0){
            dispatch(setBottomSheet(false))
        }
return newProducts
    });
     if(shoppingUserType=='me') dispatch(setMyShoppingSelection(listSelection.filter((e) => e?.id !== productId.toString())));
     else dispatch(setGuestShoppingList(listSelection.filter((e) => e?.id !== productId.toString())));
    });
  };

  const addAll=()=>{
const toAdd=listSelection.filter((e)=>listSelection.filter((_)=>{
return _.id==e?.id
}).length==0);
if(shoppingUserType=="me"){
dispatch(setMyShoppingList([...myShoppingList,...toAdd]));
dispatch(setMyShoppingSelection([]));
dispatch(setBottomSheet(false));
}
else{
  dispatch(setGuestShoppingList([...guestShoppingList,...toAdd]));
dispatch(setGuestShoppingSelection([]));
dispatch(setBottomSheet(false));
}
  }
  
  return (
    <ScrollView style={{ width: '100%' }}>
      <View style={{ width: '100%' }}>
        <BottomNavHeading
          text={shoppingUserType === 'me' ? `Add ${listSelection.length} products` : `Buy (${listSelection.length}) products`}
        />
        <BR height={10} />
        {error && (
          <RenderError
            title="Something went wrong"
            text={error}
            retryButtonText="Try Again"
            retryButton={() => getProducts(myShoppingSelection)}
          />
        )}
        <BR height={10} />

        {loading ? (
          // Skeleton Loader
          <View style={{width:"100%"}}>
        <Spinner size={20} color={Colors.color2}/>
        </View>
        ) : (
          products.map((product: Product | WinnersProduct, index: number) => (
            <Animated.View
              key={product?.id+""+index+""+Date.now()}
              style={[
                {
                  width: '100%',
                  height: 50,
                  gap: 2,
                  transform: [
                    {
                      translateX: animatedValues[product?.id]?.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, 300],
                      }),
                    },
                  ],
                  opacity: animatedValues[product?.id]?.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 0],
                  }),
                },
                globStyle.flexItem,
                globStyle.flexBetween,
                { marginTop: 7 },
                globStyle.shadowDark,
              ]}
            >
              
              <Image style={{ width: 50, height: 50, borderRadius: 10 }} source={{ uri: product.images?.split(',')[0] }} />
              <Text style={{ width: '57%',height:80 }}>{product?.title} ({myShoppingSelection[index]?.quantity})
              </Text>
              <TouchableOpacity onPress={() => removeProduct(product?.id.toString())}>
                <Text style={{ color: Colors.red }}>remove</Text>
              </TouchableOpacity>
            </Animated.View>
          ))
        )}
        <BR height={10}/>
        {!loading && <MyButton onPress={addAll} style={{borderRadius:30,backgroundColor:Colors.yellow}}><Text >Add all to {shoppingUserType=="me" ? "Gift List":"Buy List"}</Text></MyButton>}
        <BR height={10}/>

      </View>
    </ScrollView>
  );
};

export default ShowSelectedProducts;
