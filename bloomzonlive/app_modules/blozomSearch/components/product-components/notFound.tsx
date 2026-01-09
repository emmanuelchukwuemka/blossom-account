import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '../../../../constants/Colors';
import globStyle from '../../../../glob/style';
import { blozomSearchState, setDeliverTo, setFireSearch, setSearchKeywords, setSelectedCategory, setSelectedCountry } from '../../../../redux/slices/blozomSearchSlice';
import { Alert } from 'native-base';
import React from 'react'
import { Button, Image, StyleSheet } from 'react-native';
import { Text } from 'react-native';
import { View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux';


const NotFound = () => {
  const {selectedCountry, selectedCategory } = useSelector((root: { blozomSearch: blozomSearchState }) => root.blozomSearch);
  const dispatch = useDispatch();

  const reset=async ()=>{

        dispatch(setSearchKeywords(''))
        dispatch(setSelectedCategory(null))
        dispatch(setSelectedCountry(null))
        dispatch(setDeliverTo({ zipCode: '', country: null }));

        await AsyncStorage.removeItem('deliverTo')
        await AsyncStorage.removeItem("sourcingPreferenceIndustry")
        await AsyncStorage.removeItem("sourcingPreference")
        await AsyncStorage.removeItem("search")
        dispatch(setFireSearch(Date.now().toString()));
        console.log("cleared....");
      
  }

  const renderButton = (title: string, onPress: () => void) => (
    <View style={[styles.buttonContainer, globStyle.flexItem, globStyle.justifyCenter]}>
      <Pressable style={styles.roundedButton} onPress={onPress}>
        <Text style={styles.buttonText}>{title}</Text>
      </Pressable>
    </View>
  );

  let content = (
    <>
      <Text style={styles.centeredText}>No products found</Text>
      {renderButton('Explore Bloomzon Products', reset)}
    </>
  );

  if (selectedCategory && selectedCountry) {
    content = (
      <>
        <Text style={styles.centeredText}>
          No products found in{' '}
          <Text style={styles.boldText}>{selectedCountry?.name || ''}</Text> of{' '}
          <Text style={styles.boldText}>{selectedCategory.name}</Text> category
        </Text>
        {renderButton('Reset Category', reset)}
      </>
    );
  } else if (selectedCategory) {
    content = (
      <>
        <Text style={styles.centeredText}>
          No products found in <Text style={styles.boldText}>{selectedCategory.name}</Text> category
        </Text>
        {renderButton('Reset Category', reset)}
      </>
    );
  } else if (selectedCountry) {
    content = (
      <>
        <Text style={styles.centeredText}>
          No products found in <Text style={styles.boldText}>{selectedCountry?.name || ''}</Text>
        </Text>
        {renderButton('Show Other Countries', reset)}
      </>
    );
  }




  return (
    <View style={{ padding: 16, backgroundColor: Colors.white }}>
      <View style={[globStyle.flexItem, globStyle.flexCenter]} >
        <Image source={require('../../assets/not-found.png')} style={[globStyle.imageSquare50]} alt='' width={30} height={30} />
      </View>
      {content}

    </View>
  )
}

export default NotFound


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  centeredText: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
  },
  boldText: {
    fontWeight: '800',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  roundedButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25, // Makes the button rounded
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});