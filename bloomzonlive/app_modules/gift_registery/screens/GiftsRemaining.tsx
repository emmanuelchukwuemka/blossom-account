import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, KeyboardAvoidingView, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Spinner from 'util/custom/Spinner';
import { Product as ProductProps } from '../../app.interface';
import { WinnersProduct } from '../../bloomzontalent/productDetails/interface';
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice';
import { api } from '../../../configs/api';
import { getErrorMessage } from '../../../logics/date';
import globStyle, { height, screenPadding } from '../../../glob/style';
import { Colors } from '../../../constants/Colors';
import RenderError from '../../../utils/renderError';
import Product from '../ManageMyRegsitry/product';
import { BR } from '../../../utils/height';
import useFetchProductsAndGiftCards from '../hooks/useFetchProductsAndGiftCards';
import { useFocusEffect } from 'expo-router';

const GiftRemaining = () => {
    const [error, setError] = useState<string>('');
    const [products, setProducts] = useState<(ProductProps | WinnersProduct)[]>([]);
    const [productsData, setProductsData] = useState<(ProductProps | WinnersProduct)[]>([]);
    
    const { brandSearchKeyword, currentShoppingBrand, myShoppingList } = useSelector(
        (root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry
    );
    const dispatch = useDispatch();
    
    // Fetch products and remove purchased ones
    const data = useFetchProductsAndGiftCards(myShoppingList);
    const loading=data.loading;
    const shoppingProducts=useMemo(()=>{
return data.data.map((e)=>e.data);
    },[data])
    useEffect(() => {
        setProducts(shoppingProducts);
        setProductsData(shoppingProducts);
    }, [shoppingProducts]);
    
    const filter = (text: string, products: any) => {
        if (!isFocused) return;
        setProductsData(
            products.filter((e: any) => e.title.includes(text) || e.description.includes(text))
        );
    };

    useEffect(() => {
        filter(brandSearchKeyword, shoppingProducts);
    }, [brandSearchKeyword, shoppingProducts]);
    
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
                    retryButton={() => setProducts(shoppingProducts)}
                />
            )}
            {/* {!loading && !error && productsData.length === 0 && (
                <RenderError
                    retryButton={() => setProducts(shoppingProducts)}
                    text={`No result found for keywords (${brandSearchKeyword}) try other keywords`}
                    retryButtonText='Keep Searching'
                    title='No Result'
                />
            )} */}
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

export default GiftRemaining;
