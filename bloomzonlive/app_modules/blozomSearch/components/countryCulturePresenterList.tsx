import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet,Text } from 'react-native';
// import PagerView from 'react-native-pager-view';
import { useSelector } from 'react-redux';
import useCountries, { Country } from '../Hooks/useCountries';
import useCountriesBanners from '../Hooks/useCountriesBanners';
import { random } from '../../../logics/date';
import { blozomSearchState } from '../../../redux/slices/blozomSearchSlice';
import CountryCulturePresenter from './countryCulturePresenter';
import { Spinner } from 'native-base';
import globStyle from '../../../glob/style';
import { useFocusEffect } from 'expo-router';
import CustomPager from './CustomPager';

export interface CulturalPresenter {
  logo: any;
  name: string;
  titles: string[];
  productSampleImages: any[];
  backgroundImage: any;
}
export interface culturalPresenter{
    logo:any,
    name:string,
    titles:string[],
    productSampleImages:any[],
    backgroundImage:any
}
const CountryCulturePresenterList = () => {
  const selectedCountry = useSelector(
    (root: { blozomSearch: blozomSearchState }) => root.blozomSearch.selectedCountry
  );
  const bannersMethods = useCountriesBanners();
  const { countries,loading,error } = useCountries('/Countries');
  const data: CulturalPresenter[] = bannersMethods.CountriesBanners;

  const completeSampleData = useMemo(() => {
    return countries
      .filter((e) => e.name !== 'Global')
      .map((country: any) => {
        const presenterInList = data.find((e) => country.name.includes(e.name));
        return (
          presenterInList || {
            ...data[Math.floor(random(0, data?.length - 1))],
            logo: country?.image ? { uri: country.image } : require('../assets/globe.png'),
            name: country.name,
          }
        );
      });
  }, [countries, data,loading,error]);
  // Auto-scroll logic
  // const pagerViewRef = useRef<PagerView>(null);
  const [index, setIndex] = useState(0);
  const intervalId = useRef<NodeJS.Timeout | null |number>(null);
  const [countryChange,setCountryChange]=useState<boolean>(false);

  const autoScroll = useCallback(() => {
    if (intervalId.current) clearInterval(intervalId.current);

    intervalId.current = setInterval(() => {
      // if (pagerViewRef.current) {
      //   let nextIndex = index;
      // if(nextIndex >= completeSampleData?.length){
      //   nextIndex=0
      // }
      // else{
      //   nextIndex++
      // }
      //   pagerViewRef.current.setPage(nextIndex);
      //   setIndex(nextIndex);
      // }
    }, 5000); // Adjust interval as needed
  }, [index, completeSampleData?.length,countryChange]);

  useEffect(() => {
    return () => {
      if (intervalId.current) clearInterval(intervalId.current);
    };
  }, [autoScroll]);

  useEffect(() => {
    if (selectedCountry && countryChange) {
      const selectedIndex = completeSampleData.findIndex((e) => e.name === selectedCountry.name);
      if (selectedIndex !== -1) {
        setIndex(selectedIndex);
        // pagerViewRef.current?.setPage(selectedIndex);

        // Pause auto-scroll for 10 seconds
        if (intervalId.current) clearInterval(intervalId.current);
        setTimeout(() => {
          setCountryChange(false)
          autoScroll();
        }, 10 * 1000);
      }
    }
  }, [selectedCountry, completeSampleData, autoScroll]);
useEffect(()=>{
  setCountryChange(true);
},[selectedCountry])
    useFocusEffect(
        useCallback(() => {
          // Runs when the screen is focused
          autoScroll();
          return () => {
            console.log("component should stop re-rendering now")
            if (intervalId.current) clearInterval(intervalId.current);
          };
        }, [])
      );
  return (
    <View style={styles.container}>
      {loading ? <View  style={[globStyle.flexItem,globStyle.flexCenter,{
        width: '100%', height: 200 
      }]}>
<Text><Spinner size={20} />Loading Countries...  </Text>
      </View>:
<CustomPager
  data={completeSampleData}
  height={200}
  renderItem={(item, i) => (
    <CountryCulturePresenter key={i} item={item} countries={countries} />
  )}
  onIndexChange={(index) => setIndex(index)}
/>}
    </View>
  );
};

export default memo(CountryCulturePresenterList);

const styles = StyleSheet.create({
  container: {
    margin: 0,
    width: '100%',
    padding: 0,
  },
});




// import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// import { View, StyleSheet,FlatList } from 'react-native';
// import PagerView from 'react-native-pager-view';
// import useCountries, { Country } from '../Hooks/useCountries';
// // import CountryCulturePresenter from './countryCulturePresenter';
// import { random } from '../../../logics/date';
// import { configureStore } from '@reduxjs/toolkit';
// import { useSelector } from 'react-redux';
// import { blozomSearchState } from '../../../redux/slices/blozomSearchSlice';
// import useCountriesBanners from '../Hooks/useCountriesBanners';

// const CountryCulturePresenterList = () => {
//   const selectedCountry=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch.selectedCountry)
//   const bannersMethods= useCountriesBanners();
//   const data:culturalPresenter[]=bannersMethods.CountriesBanners;
// const {countries}=useCountries('/Countries');

// const completeSampleData:any=useMemo(()=>countries.filter((e)=>e.name!=='Global').map((country:any)=>{
// const presenterInList=data.filter((e)=>country.name.includes(e.name));
// if(presenterInList?.[0]){
//   return presenterInList?.[0]
// }
// else {// from the final product is expected that this should never run this block of code but this is for starting....
//   const randomPresenter=data[Math.floor(random(0,data?.length-1))];
//  return {
//   ...randomPresenter,
//     logo:country?.image ? {uri:country.image}:require('../assets/globe.png'),
//     name:country.name,
//   }
// }
// }),[countries]);
// // Auto-scroll function
// const pagerViewRef = useRef<PagerView>(null);
// let [index,setIndex]=useState<any>(0)
// const [intervalId,setIntervalId]=useState<any>(undefined)
// const autoScroll = () => {
//   if(intervalId!==undefined)clearInterval(intervalId);
//  const id= setInterval(() => {
//   if(pagerViewRef.current){
//     pagerViewRef.current.setPage(index);
//       index++
//       if(index>=data?.length)index=0
//       setIndex(index)
//   }
//   }, 5000); // Adjust interval as needed
//   setIntervalId(id)
// };

// useEffect(() => {
//  if(intervalId===undefined) autoScroll();
// }, []);

// useEffect(()=>{
// // console.log({changed:true,selectedCountry})
// if(selectedCountry){
//   console.log("running foreach")
// completeSampleData.forEach((e:typeof data[0],i:number)=> {
//   if(e.name==selectedCountry?.name){
//     console.log("found index to be",i)
// setIndex(i)
// if(pagerViewRef?.current)pagerViewRef.current.setPage(i);
// clearInterval(intervalId);
// setTimeout(() => {
//   autoScroll();
// }, 10*1000);
//   }
// });
// }
// },[selectedCountry])



// console.log("component re-rendered")
//   return (
//     <View style={styles.container}>

// <PagerView    ref={pagerViewRef} style={{width:"100%",height:200}} initialPage={0}>
// {/* {((completeSampleData||[])?.length >0 ?completeSampleData||[]:data).map((item:typeof data[0],i:number)=>{
//   return <CountryCulturePresenter item={item} countries={countries} key={i} />
// })} */}
// {[1,2,3,4,5,6].map((e,i:number)=><View style={{width:'100%',height:200,backgroundColor:i%2==0?"red":'blue'}}>{i}</View>)}
// </PagerView>
//     </View>
//   );
// };

// export default CountryCulturePresenterList;

// const styles = StyleSheet.create({
//   container: {
//    margin:0,
//    width:'100%',
// //    backgroundColor:'red',
//    padding:0
//   },
// });
