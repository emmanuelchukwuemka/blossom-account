import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import globStyle, { width } from '../../glob/style';
import { Colors } from '../../constants/Colors';

interface props{
    navigation:any
}

const BottomBars: React.FC<props> = ({navigation}) => {
    const translateX = useRef(new Animated.Value(0)).current;
const [active,setActive]=useState<'search' | "upload" | "barcode">('search')
    useEffect(() => {
        let toValue = 0; // Default position for "search"
        if (active === 'upload') toValue = width/2-(width/5.7); // Center position
        if (active === 'barcode') toValue = (width-(width/2.9)); // End position

        Animated.timing(translateX, {
            toValue,
            duration: 300,
            useNativeDriver: true,
        }).start();
    }, [active]);

    return (
        <View style={styles.container}>
            {/* Sliding Indicator */}
            <Animated.View style={[styles.indicator, { transform: [{ translateX }] }]}> 
                <View style={styles.indicatorValue} />
            </Animated.View>

            {/* Navigation Buttons */}
            <View style={[globStyle.flexItem, globStyle.alignCenter, globStyle.flexBetween, styles.navContainer,{marginTop:10}]}>
                {/* Search */}
                <TouchableOpacity style={styles.navItem} onPress={() =>{
                    setActive('search')
                    navigation.navigate("SnapProduct")
                }
                }>
                    <Feather color={active === 'search' ? Colors.yellow : Colors.darkGray} size={20} name="camera" />
                    <Text style={styles.text}>Search</Text>
                </TouchableOpacity>

                {/* Upload */}
                <TouchableOpacity style={styles.navItem} onPress={() =>{
                    setActive('upload')
                    navigation.navigate("SearchProductByImage")

                }}>
                    <Feather color={active === 'upload' ? Colors.yellow : Colors.darkGray} size={20} name="image" />
                    <Text style={styles.text}>Upload</Text>
                </TouchableOpacity>

                {/* Barcode */}
                <TouchableOpacity style={styles.navItem} onPress={() =>{
                     setActive('barcode')
                    navigation.navigate("ScanBarCode")
                     
                }}>
                    <MaterialCommunityIcons color={active === 'barcode' ? Colors.yellow : Colors.darkGray} size={20} name="barcode-scan" />
                    <Text style={styles.text}>Barcode</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 60,
        position: 'absolute',
        paddingHorizontal: 15,
        backgroundColor: Colors.white,
        bottom: 0,
        left: 0,
    },
    navContainer: {
        marginTop: 5,
    },
    navItem: {
        width: '30%',
        alignItems: 'center',
    },
    text: {
        fontSize: 12,
        color: Colors.darkGray,
        textAlign: 'center',
    },
    indicator: {
        position: 'absolute',
        bottom: 50, // Positioned above the navigation items
        width: '38%',
        height: 6,
        borderRadius: 10,
        display:"flex",
        justifyContent:"center",
        flexDirection:"row",
        // backgroundColor:'red'
    },
    indicatorValue: {
        backgroundColor: Colors.yellow,
        width: '50%',
        height: '100%',
        borderRadius: 30,
    },
});

export default BottomBars;
