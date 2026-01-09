import React, { useCallback, useEffect, useRef, useState } from "react";
import { View } from "native-base";
import HomeNav from "../components/homeNav";
import { Image, SafeAreaView, ScrollView, StatusBar } from "react-native";
import HomeHeadingNav from "../components/homeHeadingNav";
import Presenter from "../components/presenter";
import { BR } from "../../../utils/height";
import RegionCategoryVerticalList from "../components/categories-component/region-category-vertical-list";
import HeaderWithIcon from "../../../utils/headerWithIcon";
import globStyle, { height, screenPadding } from "../../../glob/style";
import CountryCulturePresenterList from "../components/countryCulturePresenterList";
import ProductList from "../components/product-components/productList";
import useProducts from "../Hooks/useProducts";
import {
  blozomSearchState,
  setBottomSheet,
  setBottomSheetComponent,
  setDeliverTo,
} from "../../../redux/slices/blozomSearchSlice";
import { useDispatch, useSelector } from "react-redux";
import { Colors } from "../../../constants/Colors";
import { Pressable } from "react-native-gesture-handler";

import SearchInputDefault from "../CountryProductsView/SearchInput/searchInputDefault";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import CoutriesListVertical from "bloomzonlive/utils/CoutriesListVertical";
import { useNavigation } from "expo-router";
import { GENERAL } from "bloomzonlive/app_modules/bloomzon-trueview/constant/colors";
import { Product } from "../staticData/products.interface";
import { FlatList } from "react-native";

export default function SourceByRegionHome() {
  useEffect(() => {
    // console.log('products samples:',generateProducts(10))
    // const countriesData = generateCountries(5);
    // console.log('products sample:',countriesData);
  }, []);
  const { selectedCountry,selectedCategory,searchKeywords } = useSelector(
    (root: { blozomSearch: blozomSearchState }) => root.blozomSearch
  );
  const { products, loading, error ,searching} = useProducts();

  const dispatch = useDispatch();

  const [PassedHomeBanner, setPassedHomeBanner] = useState<boolean>(false);
  const navigation = useNavigation();
  const scrollableContainerRef=useRef<FlatList>(null)
  const [notInitState,setNotInitState]=useState<boolean |number >(false)
  useEffect(()=>{
setNotInitState((products||[])?.length);
  },[products])
  useEffect(() => {
   
    navigation.setOptions({
      headerStyle:{
        backgroundColor:Colors.color
          },
      headerRight: undefined,
      headerLeft:undefined
    })
    //get old data
    const fetch =async() =>{
     const data=await AsyncStorage.getItem('deliverTo')
      dispatch(setDeliverTo(JSON.parse(data||"null")))
  }
  fetch()
  }, []);


 useEffect(() => {
  if (
    ((searching && !PassedHomeBanner && searchKeywords !== '') ||
      (loading && !PassedHomeBanner && notInitState)) &&
    scrollableContainerRef.current
  ) {
    // scroll to a specific vertical offset
    scrollableContainerRef.current.scrollToOffset({
      offset: height - height / 4,
      animated: true,
    });
  }
}, [searching, loading, searchKeywords, PassedHomeBanner, notInitState]);

  // console.log(selectedCountry?.image)
        const [screenIsFocused,setScreenIsFocused]=useState<boolean>(false);
         useFocusEffect(
                useCallback(() => {
                  // Runs when the screen is focused
                  setScreenIsFocused(true)
                  return () => {
                    setScreenIsFocused(false)
                  };
                }, [])
              );

              if(!screenIsFocused)return <View style={{flex:1}}></View>
  return (
    <>
   <HomeNav />
         <StatusBar barStyle="dark-content" backgroundColor={GENERAL} />
    <FlatList
      data={[{}]}
      keyExtractor={(_, index) => index.toString()}
      onScroll={(event:any)=>{  
        const scrollY= event.nativeEvent.contentOffset.y;
        if(scrollY > 800 && !PassedHomeBanner)setPassedHomeBanner(true);
        if(scrollY<800 && PassedHomeBanner)setPassedHomeBanner(false)
      }}
      ref={scrollableContainerRef}
      renderItem={() => <>
      
      
  
    <SafeAreaView style={{backgroundColor:Colors.white}}>
      <View>
        <HomeHeadingNav />
        {/* {isOpen && <CountrySelectionSheet onClose={onClose} status={isOpen}/>} */}
        <Presenter />
         <BR height={10} />
        <RegionCategoryVerticalList />
        <View style={{ backgroundColor: "white", padding: screenPadding }}>
          <BR height={2} />
         
          <HeaderWithIcon
            text="Explore Regions"
            image={
              <Pressable
                style={[
                  {
                    backgroundColor: Colors.color,
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    width: 35,
                    height: 35,
                    borderRadius: 17,
                  },
                ]}
                onPress={async () => {
                  dispatch(setBottomSheetComponent("country-selector"));
                 dispatch(setBottomSheet(true));
                }}
              ><Image
                  style={[
                    globStyle.imageCircle30,
                    {
                      backgroundColor: Colors.white,
                      borderColor: Colors.white,
                      borderWidth: 1,
                    },
                  ]}
                  source={
                    selectedCountry &&  selectedCountry?.name!='Global' 
                      ? { uri: `https://flagcdn.com/48x36/${selectedCountry?.iso2?.toLowerCase()}.png` }
                      : require("../assets/globe.png")
                  }
                />
              </Pressable>
            }
          />
        
          <BR height={10} />
          <CoutriesListVertical/>
          <BR height={10} />
         
          <CountryCulturePresenterList />
        </View>
        <BR height={20} />
         <ProductList  {...{ loading, error,searching }} products={products as Product[]} />
         
        <BR height={50} /> 

      </View>
    </SafeAreaView>
        </>}

    />
</>
  );
}
