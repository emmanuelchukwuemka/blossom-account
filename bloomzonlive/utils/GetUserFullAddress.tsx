import React, { useState, useRef, useEffect, memo } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Platform } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { mapApiKey } from '../env/getEnvs';
import * as Location from 'expo-location';
import globStyle, { iconButtonStyle } from '../glob/style';
import { BR } from './height';
import { useDispatch, useSelector } from 'react-redux';
import { setBottomSheet } from '../redux/slices/blozomSearchSlice';
import { ScrollView, Spinner, useToast } from 'native-base';
import MyButton from './button';
import { Colors } from '../constants/Colors';
import fetchAddressFromCoordinates from '../logics/fetchAddressFromCoordinates';
import { blozomRegistryState, setRegistryFormData } from '../redux/slices/giftRegistrySlice';
import { deliveryAddressProps, registry } from '../app_modules/gift_registery/registery.interface';
import CustomGooglePlacesAutocomplete from 'libs/GooglePlaceAutoComplete';

const { width, height } = Dimensions.get('window');

const GetUserFullAddress = () => {
  const [region, setRegion] = useState({
    latitude: 37.7749, // Default to San Francisco (change as needed)
    longitude: -122.4194,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });


  const {registryFormData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
  async function getCurrentLocation() {
    if((registryFormData?.deliveryAddress as deliveryAddressProps).latitude){
        //go to already selected address
        setRegion((prevRegion) => ({
            ...prevRegion,
            latitude:(registryFormData?.deliveryAddress as deliveryAddressProps).latitude,
            longitude:(registryFormData?.deliveryAddress as deliveryAddressProps).longitude
          }));
      
          // Move the map to the user's location
          mapRef.current?.animateToRegion({
            latitude:(registryFormData?.deliveryAddress as deliveryAddressProps).latitude,
            longitude:(registryFormData?.deliveryAddress as deliveryAddressProps).longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
          return 
    }
    // console.log("getting user address.")
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.log("Permission not granted");
      return;
    }
  
    try {
      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High, // Get the most precise location
      });
      const { latitude, longitude } = location.coords;
  
      // Update region state with user location
      setRegion((prevRegion) => ({
        ...prevRegion,
        latitude,
        longitude,
      }));
  
      // Move the map to the user's location
      mapRef.current?.animateToRegion({
        latitude,
        longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    } catch (err) {
      console.log("Error getting location:", err);
    }
  }
  

  useEffect(()=>{
    getCurrentLocation()
  },[])
  const mapRef = useRef<MapView>(null);

  const dispatch=useDispatch()
const [fullAddress,setFullAddress]=useState<any>();
const [loadingAddress,setLoadingAddress]=useState<boolean>(false);
const toast=useToast();
const getAddressLists=async ()=>{
try{
    setLoadingAddress(true);
    const res=await fetchAddressFromCoordinates(region.latitude,region.longitude);
console.log(res)
if(res?.fullAddress){
dispatch(setRegistryFormData({
    ...(registryFormData as registry),
    deliveryAddress:res
}))
dispatch(setBottomSheet(false));
}
else{
    toast.show({title:"Something went wrong "})
}
}
catch(err:any){
    console.error(err)
}
finally{
    setLoadingAddress(false);
}
}
  
  return (
    <View style={{height:height-(height/5)<700? 700: height-(height/5)}}>
    <View style={styles.container}>
        <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween]}>
        <Text style={{fontWeight:"bold",fontSize:16,maxWidth:"80%",padding:16}}>Please enter the address you want gifts shipped to</Text>

        <TouchableOpacity style={[globStyle.flexCenter,iconButtonStyle.closeButton,globStyle.flexItem]} onPress={()=>{
          dispatch(setBottomSheet(false))
        }}><Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>


        </View>

<View style={{position:"relative"}}>
        <BR height={10}/>
      {/* Google Places Autocomplete */}
      <View style={[globStyle.flexItem,globStyle.flexCenter,{
        position:"absolute",
        marginTop:20,
        zIndex:1,
        width:"100%",
        padding:5
      }]}> 
      <CustomGooglePlacesAutocomplete
        placeholder="Search for an address..."
        fetchDetails={true}
        
        onPress={(data, details = null) => {
          if (details) {
            const { lat, lng } = details.geometry.location;
            setRegion({
              latitude: lat,
              longitude: lng,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            });

            mapRef.current?.animateToRegion({
              latitude: lat,
              longitude: lng,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            });
          }
        }}
        query={{
          key: mapApiKey, // Replace with your API Key
          language: 'en',
        }}
        styles={autocompleteStyles}
      />
</View>
      {/* Map View */}
      <MapView
        ref={mapRef}
        // provider={PROVIDER_GOOGLE}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
      >{region.latitude && region.longitude && (
        <Marker coordinate={region} title="Selected Location" />
      )}
      </MapView>

      {/* Show Address & Coordinates */}
      <View style={styles.addressContainer}>
        <Text style={styles.text}>Latitude: {region.latitude.toFixed(6)}</Text>
        <Text style={styles.text}>Longitude: {region.longitude.toFixed(6)}</Text>
      </View>

      <MyButton onPress={()=>{
        getAddressLists()
      }} style={{backgroundColor:loadingAddress ? Colors.lightGray:Colors.color2}}><Text style={{color:Colors.white,fontWeight:"bold",fontSize:16}}>{loadingAddress ? <Text style={{color:Colors.black}}>Please Wait ...<Spinner color={Colors.color2} size={10}/></Text>:"Set Address"}</Text></MyButton>
      </View>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1,overflow:"hidden",minWidth:width-50,width:"100%",minHeight:height/2,height:900 },
  map: { width, height: height * 0.5 },
  addressContainer: { padding: 10, backgroundColor: 'white' },
  text: { fontSize: 16, fontWeight: 'bold' },
});

const autocompleteStyles = {
  container: {  width: '80%', zIndex: 1},
  textInput: { height: 46, fontSize: 16,borderRadius:20 },
};

export default memo(GetUserFullAddress)
