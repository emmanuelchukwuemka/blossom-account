import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { logger, LogCategories } from '../../utils/logger';

type HomeTabNavigationProp = NativeStackNavigationProp<any>;

// Log when HomeTab is mounted
logger.info(LogCategories.APP, 'HomeTab mounted');

export default function HomeTab() {
  const navigation = useNavigation<HomeTabNavigationProp>();

  useEffect(() => {
    logger.debug(LogCategories.UI, 'HomeTab rendered');
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Bloomzon</Text>
      <Text style={styles.subtitle}>Your shopping experience starts here</Text>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.buttonText}>Go to Login</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('AccountSettings')}
        >
          <Text style={styles.buttonText}>Account Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});