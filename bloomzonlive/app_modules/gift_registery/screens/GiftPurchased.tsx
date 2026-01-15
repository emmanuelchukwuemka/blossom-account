import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Image, KeyboardAvoidingView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Spinner from 'util/custom/Spinner';
import { Product as ProductProps } from '../../app.interface';
import { WinnersProduct } from '../../bloomzontalent/productDetails/interface';
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice';
import globStyle, { height, screenPadding } from '../../../glob/style';
import { Colors } from '../../../constants/Colors';
import RenderError from '../../../utils/renderError';
import Product from '../ManageMyRegsitry/product';
import { BR } from '../../../utils/height';
import useFetchProductsAndGiftCards from '../hooks/useFetchProductsAndGiftCards';
import { useFocusEffect } from 'expo-router';

const GiftPurchased = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [products, setProducts] = useState<(ProductProps | WinnersProduct)[]>([]);
    const [productsData, setProductsData] = useState<(ProductProps | WinnersProduct)[]>([]);
    
    const { brandSearchKeyword,currentRegistryData,myShoppingList} = useSelector(
        (root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry
    );
  const  myPurchasedList = currentRegistryData?.giftPurchasedForMe||[]
    const dispatch = useDispatch();
    
    const data = useFetchProductsAndGiftCards(myShoppingList);
    const purchasedProducts = useMemo(() => data.data.filter((f_item_p)=>{
        myPurchasedList.filter((_)=>_.productId==f_item_p.data.id).length > 0
    }).map((e) => e.data), [data]);

    useEffect(() => {
        setProducts(purchasedProducts);
        setProductsData(purchasedProducts);
    }, [purchasedProducts]);
    
    const filter = (text: string, products: any) => {
        if (!isFocused) return;
        setProductsData(
            products.filter((e: any) => e.title.includes(text) || e.description.includes(text))
        );
    };

    useEffect(() => {
        filter(brandSearchKeyword, purchasedProducts);
    }, [brandSearchKeyword, purchasedProducts]);
    
    const [isFocused, setIsFocused] = useState<boolean>(false);
    useFocusEffect(
        useCallback(() => {
            setIsFocused(true);
            return () => setIsFocused(false);
        }, [])
    );

    return (
        <KeyboardAvoidingView style={{ padding: screenPadding, backgroundColor: Colors.white, minHeight: height }}>
            {!loading && error && (
                <RenderError
                    text={error}
                    title='Something went wrong'
                    retryButton={() => setProducts(purchasedProducts)}
                />
            )}
            {!loading && !error && productsData.length === 0 && (
                <View style={{ alignItems: 'center', padding: 20 }}>
                    <Image source={require("../assets/noData.jpeg")} style={{ width: 150, height: 150, marginBottom: 10,backgroundColor:Colors.lightGray }} />
                    <Text style={{ color: Colors.gray, fontSize: 16, textAlign: 'center' }}>
                        No purchased gifts found. Start shopping to fill up your collection!
                    </Text>
                </View>
            )}
            {loading && (
                <View style={[globStyle.flexItem, globStyle.justifyCenter, { padding: 10 }]}>
                    <Spinner size={35} />
                </View>
            )}
            <FlatList
                keyboardShouldPersistTaps='always'
                data={productsData}
                numColumns={2}
                keyExtractor={(item, index) => item.id?.toString() + index.toString() + Date.now().toString()}
                contentContainerStyle={{ padding: 10 }}
                columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }}
                ListFooterComponent={() => <BR height={160} />}
                renderItem={({ item }) => <Product product={item as any} />}
            />
        </KeyboardAvoidingView>
    );
};

export default GiftPurchased;
