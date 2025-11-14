import React, { useEffect, useRef } from 'react';
import { Text, View, FlatList, Image, StyleSheet, Animated } from 'react-native';
import useProducts from '../../../../blozomSearch/Hooks/useProducts';
import { blozomRegistryState } from '../../../../../redux/slices/giftRegistrySlice';
import { useSelector } from 'react-redux';
import { formatToNaira } from '../../../../../logics/lib';
import { Colors } from '../../../../../constants/Colors';
import { width } from '../../../../../glob/style';
import { generateProducts } from '../../../../blozomSearch/staticData/productsGenerator';







export const SkeletonLoader = () => {
    const opacity = useRef(new Animated.Value(0.6)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0.6,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    return (
        <Animated.View style={[styles.skeleton, { opacity }]} />
    );
};
const SharedProductsList = () => {
    const { error, products, loading } = useProducts();
    const { currentShoppingBrand } = useSelector((root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry);

    return (
        <View style={styles.container}>
            <Text style={styles.price}>
              Shares  ({formatToNaira(Number(currentShoppingBrand?.shares || '0'), false)})
            </Text>

            <FlatList
                              data={loading ? generateProducts(6):products.reverse()}
            keyboardShouldPersistTaps="handled"
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => item.id?.toString() + index.toString() + Date.now().toString()}
                renderItem={({ item }) => (loading? <SkeletonLoader/>:
                    <View style={styles.imageContainer}>
                        <Image source={{ uri: item.images.split(",")[0] }} style={styles.image} />
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    imageContainer: {
        marginRight: 10, // Adds spacing between images
        borderRadius: 10,
        overflow: 'hidden',
    },
    image: {
        width: width/4,
        height: width/4,
        borderRadius: 10,
        resizeMode: 'cover',
        backgroundColor:Colors.lighterGray
    },
    skeleton: {
        width: width/4,
        height: width/4,
        borderRadius: 10,
        backgroundColor: Colors.lighterGray,
        marginLeft:10
    },
});


export const someOtherProductSharedStyles=styles;
export default SharedProductsList;
