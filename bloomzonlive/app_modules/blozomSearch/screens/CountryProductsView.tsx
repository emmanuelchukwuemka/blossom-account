import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Nav from '../CountryProductsView/nav';
import { Colors } from '../../../constants/Colors';
import HomeNav from '../components/homeNav';
import {  Divider, Heading, IconButton, Skeleton, Text, VStack } from 'native-base';
import {ScrollView, Button, StyleSheet, TouchableHighlight, TouchableWithoutFeedback, View } from 'react-native';
import { CategoryItem } from '../components/categories-component/category-item';
import globStyle, { width } from '../../../glob/style';
import useCountries, { Country } from '../Hooks/useCountries';
import { CountryItem } from '../components/categories-component/countryItem';
import CategoryItemUp from '../components/categories-component/categoryItemUp';
import { BR } from '../../../utils/height';
import ProductList from '../components/product-components/productList';
import { generateProducts } from '../staticData/productsGenerator';
import useProducts from '../Hooks/useProducts';
import useCategories from '../Hooks/useCategories';
import { CategoryItemSkeleton } from '../components/categories-component/categoryItem-Skeleton';
import { blozomSearchState, setSelectedCountry } from '../../../redux/slices/blozomSearchSlice';
import {useDispatch, useSelector} from 'react-redux'
import { Feather } from '@expo/vector-icons';
import SearchInputDefault from '../CountryProductsView/SearchInput/searchInputDefault';
import CountryCulturePresenter from '../components/countryCulturePresenter';
import { culturalPresenter } from '../components/countryCulturePresenterList';
import useCountriesBanners from '../Hooks/useCountriesBanners';
import { random } from '../../../logics/date';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from 'expo-router';
const CountryProductsViewScreen = () => {
const {selectedCountry,selectedCategory}=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch)
    const navigation=useNavigation()
    useEffect(() => {
        // Set initial header properties
        navigation.setOptions({
            headerShown: true,
            headerStyle:{
backgroundColor:Colors.color
            },
            headerLeft: () => {
              return  <IconButton style={{borderRadius:30}} onPress={() => navigation.canGoBack() ? navigation.goBack():null}><Feather size={20} name='arrow-left'/></IconButton>
             },
            // title:selectedCountry ? `Products in ${selectedCountry.name}`: 'Blozom Products',//should be country name
            headerTitle:()=><SearchInputDefault maxWidth={width-80}/>,
          });
},[])

const [showCategories,setShowCategories]=useState<boolean>(false);
const catgoriesMethods=useCategories("/Categories");
const {countries,error,loading,fetchCountries}=useCountries('/Countries');
// const {selectedRegion}=use
const products = useProducts();

const dispatch=useDispatch();


const bannersMethods= useCountriesBanners();
const data:culturalPresenter[]=bannersMethods.CountriesBanners;
const getPresenter=useCallback( async (selectedCountry?:Country,update?:boolean)=>{
  if(!selectedCountry)selectedCountry=JSON.parse((await AsyncStorage.getItem("currentCountry")||"{}"));
  const randomIndex=Math.floor(Math.random()*data?.length );
const randomPresenter=data[randomIndex];
//should filter banners get the countries banners
if(randomPresenter){
  console.log(randomPresenter);
 const $={
  ...randomPresenter,
    logo:selectedCountry?.image ? {uri:selectedCountry.image}:require('../assets/globe.png'),
    name:selectedCountry?.name||"",
  }
  if(update){setTimeout(() => {
    dispatch(setSelectedCountry(selectedCountry||null));    
  }, 100)};
  return $
}
else{
  console.log("cannot find presenter for",{countryName:selectedCountry?.name,randomIndex});
}
},[])
const [presenter,setPresenter]=useState<any>();
useFocusEffect(
  React.useCallback(() => {

  const get=async ()=>{
    setPresenter(await getPresenter(undefined,true))
  }
  get();
},[]));
const countryContainerRef=useRef<ScrollView| any>(null)
useEffect(()=>{
if(selectedCountry){
  getPresenter(selectedCountry,false);
}
},[selectedCountry])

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
       <View style={{backgroundColor:Colors.white,flex:1}}>
       <HomeNav/>
       <Nav  categories={catgoriesMethods.categories} showCategories={showCategories}/>
<ScrollView  onScroll={(event:any)=>{
     const scrollY= event.nativeEvent.contentOffset.y;
     if(scrollY > 300 && !showCategories)setShowCategories(true);
     if(scrollY<300 && showCategories)setShowCategories(false)
    }}
      keyboardShouldPersistTaps='handled' >


{presenter &&  <CountryCulturePresenter countryBanner style={{borderRadius:0,height:150,maxHeight:150}} countries={countries} item={presenter}/>}



       <Text style={{textAlign:'center',fontSize:12}}>Diversify your supply chain with partners in 130+ regions</Text>
       <ScrollView  keyboardShouldPersistTaps='handled' ref={countryContainerRef}  horizontal contentContainerStyle={[styles.scrollViewContainer,{height:undefined,maxHeight:undefined,minHeight:100}]}>
      <View style={[globStyle.flex, globStyle.flexStart, {gap:16}]}>
        {loading ? [1,2,3,4,5,6,7].map((e:any,i:number)=><CategoryItemSkeleton key={i}/>):<>

        <CountryItem
            imageSource={require('../assets/globe.png')}
            selected={selectedCountry?.name=='Global' || !selectedCountry}
            name={"Global"}
            click={()=>{
                dispatch(setSelectedCountry(null))
            }}
          />

        {[selectedCountry,...countries.filter((e)=>e.id!=selectedCountry?.id)].map((e, i) => {
          if(!e)return ''
          if(e.name=='Global')return <></>
         return <CountryItem
            key={i}
            imageSource={e?.image ? {uri:e.image}:require('../assets/globe.png')}
            selected={e.id==selectedCountry?.id || (!selectedCountry && e.name=='Global')}
            name={e.name}
            click={async ()=>{
                if(e.name=='Global') dispatch(setSelectedCountry(null))
                    else {
                  dispatch(setSelectedCountry(e))
                  setPresenter(await getPresenter(e,false))

                    }
                    if(countryContainerRef.current){
                      countryContainerRef.current.scrollTo({y:0,x:0});
                    }

            }}
          />
})}</>}
      </View>
    </ScrollView>
<BR height={14}/>
<Divider color={'rgba(245,245,245)'}/>
<Heading style={{paddingLeft:10,paddingTop:10,fontSize:16}}>Source by regionally categories</Heading>
    <ScrollView keyboardShouldPersistTaps='handled' horizontal contentContainerStyle={[styles.scrollViewContainer,{height:140}]}>
      <View style={[globStyle.flex, globStyle.flexStart, globStyle.flexGap5]}>
        {catgoriesMethods.loading? [1,2,3,4,5,6].map((index:number)=> <VStack key={index} style={{maxWidth:80,width:80,marginLeft:5}} width={80} space={2} alignItems="center">
          <Skeleton.Text
            lines={1}
            width="90%"
            alignSelf="center"
            startColor={Colors.grayBg}
            endColor={Colors.lightGray}
          />
            <Skeleton
            style={{width:80,maxWidth:80,height:100}}
            width={80}
            // height={37}
            borderRadius={8}
            startColor={Colors.grayBg}
            endColor={Colors.lightGray}
          />
        </VStack>):<>
        <CategoryItemUp
             category={{"banner": "60", "commision_rate": 0, "created_at": "2022-12-25T20:57:51.000Z", "deleted_at": "2021-11-14T07:53:00.000Z", "digital": 1, "featured": 1, 
              "food": 0, "icon": "11", "id": 123456789, "image":'', "level": 1, "meta_description": "", "meta_title": "COMPUTING", "name": "electronics", "parent_id": 0, "slug": "computing", "top": 1, "updated_at": "2021-11-14T07:53:00.000Z"}}
              imageSource={require('../assets/none.png')}
              name={'All'}
          />
        {catgoriesMethods.categories.map((e, i) => {
            // if(e.image==='')return <></>
         return <CategoryItemUp
            key={i}
            imageSource={{uri:e.image}}
            name={e.name}
            category={e}
          />
})}
</>}
      </View>

    </ScrollView>
{/* list down products of selected category */}
<ProductList products={products?.products||[] as  any} error={products.error} searching={products.searching} loading={products.loading}/>
<BR height={230}/>
</ScrollView>
       </View>
    );
}

export default memo(CountryProductsViewScreen)



const styles = StyleSheet.create({
    scrollViewContainer: {
        flexDirection: 'row', // Ensures the content is displayed in a row
        paddingHorizontal: 0, // Adds space around the items
        height:80,
      }

    }) 

