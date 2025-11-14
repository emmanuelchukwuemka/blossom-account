import { View } from 'native-base';
import React, { memo } from 'react';
import { generateCountries } from '../staticData/countries.fake.data';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../../constants/Colors';


import { ImageBackground} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { Button, IconButton, Text } from 'native-base';
import globStyle, { width } from '../../../glob/style';
import { BR } from '../../../utils/height';
import { Country } from '../Hooks/useCountries';
import { culturalPresenter } from './countryCulturePresenterList';
import { Pressable } from 'react-native-gesture-handler';
import {useDispatch} from 'react-redux'
import { setBottomSheet, setBottomSheetComponent, setSelectedCountry } from '../../../redux/slices/blozomSearchSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
interface props{
countries:Country[],
item:culturalPresenter,
style?:any,
countryBanner?:boolean
}
const radius=15
const CountryCulturePresenter:React.FC<props> = ({countries,item,style={},countryBanner}) => {
  const dispatch=useDispatch()
    return (

        <TouchableOpacity onPress={async ()=>{
          try{
          console.log("starting to open baner...")
          if(Object.values(style)?.length>0)return console.log('this banner is presenting....',style)//is presenting banner on top
          const name1=item.name.split(' ')[0]?.toLowerCase();
          const name2=item.name.split(' ')[0]?.toLowerCase();
          //filter test 1
          let country=countries.filter((country:Country)=>{
            if(name2)return country?.name?.toLowerCase().includes(name2)
              else return country?.name?.toLowerCase().includes(name1)
          })?.[0];
          // console.log({country})
          //filter test some counties might have no 2 names
          if(!country)country=countries.filter((country:Country)=>{
            if(name1)return country?.name?.toLowerCase().includes(name1?.toLowerCase())
              else return country?.name?.toLowerCase().includes(name1?.toLowerCase())
          })?.[0];
// console.log({country})
          if(country){
         await AsyncStorage.setItem("currentCountry",JSON.stringify(country))
          router.navigate('/source-by-region/country-products-view' as never);
dispatch(setSelectedCountry(country));
          }
          else{
            console.log("No Country found...")
          }
          // console.log(country,countries?.length)
        }
        catch(err:any){
          console.log("something went wrong please try again",err)
        }
        }} style={[styles.container,{...style}]}>
        {/* Background Image */}
        <ImageBackground
        imageStyle={{
                 borderRadius:radius,
...style
        }}
          style={[styles.backgroundContainer,style]}
          source={item.backgroundImage} // Correct path for local assets
          resizeMode="cover"
        >
          {/* Overlay Container */}
          <View style={[styles.overlayContainer,style]}>
            {/* Heading */}
           <View style={[globStyle.flexBetween,globStyle.flexItem]}>
           <View style={[globStyle.flexGap10,globStyle.flex,globStyle.alignCenter]}>
            <Image style={[globStyle.imageCircle30,{borderWidth:2,borderColor:'white',backgroundColor:"white"}]} source={item.logo}/>
            <Text style={{color:"white",fontWeight:"bold"}}>{item.name}</Text>
           </View>

           {countryBanner && <View style={[globStyle.flexStart,,globStyle.flexGap5,globStyle.flexGap10,{flexDirection:"row"}]}>
           <TouchableOpacity onPress={()=>{
            dispatch(setBottomSheetComponent('country-selector'));
            dispatch(setBottomSheet(true));
           }} style={styles.iconButton}>
           <Image  style={[globStyle.imageCircle30,{borderWidth:2,borderColor:'white',backgroundColor:"white",opacity:0.6}]} source={require('../assets/globe.png')}/>
           </TouchableOpacity>
           <TouchableOpacity onPress={()=>{
            console.log('pressed filter.')
            dispatch(setBottomSheetComponent('state-selector'));
            dispatch(setBottomSheet(true));
           }}  style={styles.iconButton}>
           <Image style={[globStyle.imageCircle30,{borderWidth:2,borderColor:'white',backgroundColor:"white",opacity:0.6}]} source={require('../assets/filter.png')}/>
           </TouchableOpacity>
           
           </View>}
</View>

  <BR height={5}/>
            {/* Subtext */}
            <Text style={styles.subText}>
              -  {item.titles?.[0]} {'\n'}
              -  {item.titles?.[1]} {'\n'}
              -  {item.titles?.[2]}
            </Text>
  
  {/* image section */}
           {!countryBanner  && <View style={[globStyle.flexItem,globStyle.flexGap5]}>
<Image style={[globStyle.imageSquare50,globStyle.borderRadius5]} source={item.productSampleImages[0]}/>
<Image style={[globStyle.imageSquare50,globStyle.borderRadius5]}  source={item.productSampleImages[1]}/>
           </View>}
           
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
}


const styles = StyleSheet.create({
    container: {
     width:'100%',
      height:200,
      // marginLeft:-10
    },
    backgroundContainer: {
      flex: 1,
      justifyContent: 'center',
           borderRadius:radius

    },
    overlayContainer: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay for readability
      justifyContent: 'center',
      paddingHorizontal: 20,
      paddingVertical: 30,
           borderRadius:radius


    },
    heading: {
      fontSize: 24,
      lineHeight: 28,
      color: 'white',
      fontWeight: 'bold',
      marginBottom: 10,
      textAlign: 'left', // Left aligned
    },
    subText: {
      color: 'white',
      fontSize: 16,
      lineHeight: 22,
      marginBottom: 20,
      textAlign: 'left', // Left aligned
    },
  iconButton:{
      width:40,
      height:40,
      borderRadius:20,
      backgroundColor:"rgba(0,0,0,0.5)",
      display:'flex',
      alignItems:'center',
      justifyContent:"center"
    }
  });
  

  export default memo(CountryCulturePresenter);