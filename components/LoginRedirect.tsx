import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Platform, Dimensions } from 'react-native';
import { useSelector } from 'react-redux';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import SignInButton from './GetStartedButton';
import { useRouter } from 'expo-router';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const LoginRedirect = () => {
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn);
  const navigation = useRouter();

  const handleSignIn = () => {
    navigation.replace('/login');
  };

  return (
    <View style={style.container}>
      <View style={style.iconContainer}>
        <MaterialCommunityIcons name="account-lock-outline" size={80} color="#F67F00" />
      </View>

      <Text style={style.headText}>Please Sign in to access this feature</Text>

      <SignInButton title="Sign in" Onpress={handleSignIn}  />

      <StatusBar style="dark" />
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: windowWidth * 0.05,

  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: windowHeight * 0.03,
  },
  headText: {
    fontWeight: 'bold',
    fontSize: windowWidth * 0.055,
    textAlign: 'center',
    color: '#333',
    marginBottom: windowHeight * 0.04,
  },
});

export default LoginRedirect;
