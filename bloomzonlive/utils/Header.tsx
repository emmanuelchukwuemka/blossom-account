import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { router } from 'expo-router';

interface HeaderProps {
    title: string;
    onBackPress?: () => void;
  }
  const Header: React.FC<HeaderProps> = ({ title, onBackPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBackPress ? onBackPress : ()=>{
if(router.canGoBack())router.back();
        }}>
          <AntDesign name='arrowleft' size={20} />
        </TouchableOpacity>
        <Text style={styles.headerText}>{title}</Text>
        <TouchableOpacity style={styles.placeholder}>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal:10,
    backgroundColor: "#fff"
  },
  backButton: {
    backgroundColor: '#eee',
    padding: 16,
    width: 55,
    alignItems: "center",
    borderRadius: 100,
    
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginBottom: 40,
    // marginTop: 20,
    alignItems: 'center',
    paddingVertical:16,
    paddingHorizontal: 1,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    padding: 20,
  },
});
