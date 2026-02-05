import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../Redux/store";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type HomeScreenNavigationProp = NativeStackNavigationProp<any>;

const HomeScreen = () => {
    const navigation = useNavigation<HomeScreenNavigationProp>();
    const isLoggedIn = useSelector((state: RootState) => state.userSlice.isLoggedIn);
    const userData = useSelector((state: RootState) => state.userSlice.data);

    if (!isLoggedIn) {
        // Redirect to login if not authenticated
        navigation.replace("Login");
        return null;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to Bloomzon</Text>
            {userData && userData.name && (
                <Text style={styles.userName}>Hello, {userData.name}!</Text>
            )}
            
            <TouchableOpacity 
                style={styles.button}
                onPress={() => navigation.navigate("AccountSettings" as never)}
            >
                <Text style={styles.buttonText}>Account Settings</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
                style={styles.button}
                onPress={() => {
                    // Add other navigation options here
                    console.log("Navigate to other features");
                }}
            >
                <Text style={styles.buttonText}>Browse Products</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 20
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        textAlign: 'center'
    },
    userName: {
        fontSize: 18,
        color: '#666',
        marginBottom: 40
    },
    button: {
        backgroundColor: '#41CCC7',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 25,
        marginBottom: 20,
        minWidth: 200,
        alignItems: 'center'
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold'
    }
});

export default HomeScreen;