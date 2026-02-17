import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, Image } from "react-native";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { setUserToken, setUserData, setUserId, setUserLoggedIn } from "../Redux/slices/userSlice";
import { postData } from "../services/login/apiRequests";
import Spinner from "react-native-loading-spinner-overlay";
import Toast from "react-native-toast-message";
import TextInputItem from "../components/TextInput";
import { Button } from "@rneui/base";
import { logger, LogCategories } from "../utils/logger";

// Log when LoginScreen is mounted
logger.info(LogCategories.AUTH, 'LoginScreen mounted');

export default function LoginScreen() {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        logger.debug(LogCategories.AUTH, 'LoginScreen rendered', { email: !!email, password: !!password });
    }, [email, password]);

    const handleLoginUser = async () => {
        logger.info(LogCategories.AUTH, 'Login attempt started', { email });
        const newData = {
            email,
            password
        };
        
        try {
            logger.debug(LogCategories.AUTH, 'Calling login API', { endpoint: 'auth/login' });
            const response = await postData('auth/login', newData, "", setLoading);
            if (response) {
                logger.info(LogCategories.AUTH, 'Login successful', { userId: response.data.id });
                dispatch(setUserToken(response.data.token));
                dispatch(setUserData(response.data));
                dispatch(setUserId(response.data.id));
                dispatch(setUserLoggedIn(true));
                
            // Navigate to main app
                logger.info(LogCategories.NAVIGATION, 'Navigating to Home');
                (navigation as any).replace("Home");
            }
        } catch (error: any) {
            logger.error(LogCategories.AUTH, 'Login failed', error);
            console.error('Login error:', error);
        }
    };

    return (
        <ScrollView 
            showsVerticalScrollIndicator={false} 
            style={styles.scrollview}
        >
            <Spinner 
                visible={loading} 
                overlayColor="white" 
                color='#41CCC7' 
                textContent="Logging In" 
                textStyle={{color: '#41CCC7'}}
            />
            <Image 
                source={require('../assets/bloomzonlogo.png')} 
                style={styles.logo}
            />
            <Text style={styles.title}>Welcome Back</Text>
            <TextInputItem 
                textOnChange={(text) => setEmail(text)} 
                placeHolder="Email" 
                style={styles.input} 
                value={email} 
                keyboardType="email-address"
            />
            <TextInputItem 
                textOnChange={(text) => setPassword(text)} 
                placeHolder="Password" 
                value={password} 
                secureTextEntry
            />
            <Button 
                title="Login" 
                onPress={handleLoginUser}
                containerStyle={styles.buttonContainer}
                buttonStyle={styles.button}
            />
            <Toast />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollview: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: 'white',
        paddingTop: 50
    },
    logo: {
        width: 100,
        height: 100,
        alignSelf: 'center',
        marginBottom: 40
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 40,
        color: '#333'
    },
    input: {
        marginBottom: 20
    },
    buttonContainer: {
        marginHorizontal: 50,
        marginVertical: 20
    },
    button: {
        backgroundColor: '#41CCC7',
        borderRadius: 25,
        paddingVertical: 15
    }
});