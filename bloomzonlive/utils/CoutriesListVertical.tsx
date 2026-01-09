import React, { memo, useEffect, useRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import useCountries from '../app_modules/blozomSearch/Hooks/useCountries';
import { useDispatch, useSelector } from 'react-redux';
import { blozomSearchState, setSelectedCountry } from '../redux/slices/blozomSearchSlice';
import globStyle from '../glob/style';
import { CountryItem } from '../app_modules/blozomSearch/components/categories-component/countryItem';
import { CategoryItemSkeleton } from '../app_modules/blozomSearch/components/categories-component/categoryItem-Skeleton';

const CoutriesListVertical = () => {
  const { countries, error, loading, fetchCountries } = useCountries('/Countries');
  const selectedCountry = useSelector((root: { blozomSearch: blozomSearchState }) => root.blozomSearch.selectedCountry);
// console.log({t:countries?.[1]});

  const dispatch = useDispatch();
  const scrollViewRef = useRef<ScrollView>(null);

  // useEffect(() => {
  //   // Scroll to a specific position (e.g., leftmost on load)
  //   scrollViewRef.current?.scrollTo({ x: 0, animated: true });
  //   // Example to scroll right after a short delay
  //   const timer = setTimeout(() => {
  //     scrollViewRef.current?.scrollTo({ x: 40, animated: true });
  //   }, 2000);
  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <ScrollView
      ref={scrollViewRef}
      keyboardShouldPersistTaps="handled"
      horizontal
      contentContainerStyle={[styles.scrollViewContainer]}
    >
      <View style={[globStyle.flex, globStyle.flexStart, globStyle.flexGap10]}>
        {loading
          ? [1, 2, 3, 4, 5, 6, 7].map((e: any, i: number) => <CategoryItemSkeleton key={i} />)
          : <>
              <CountryItem
                imageSource={require('../app_modules/blozomSearch/assets/globe.png')}
                selected={!selectedCountry || selectedCountry.name === 'Global'}
                name="Global"
                click={() => {
                  dispatch(setSelectedCountry(null));
                }}
              />
              {[selectedCountry, ...countries.filter((e) => e.id !== selectedCountry?.id)].map((e, i) => {
                if (!e) return null;
                if (e.name === 'Global') return null;
                return (
                  <CountryItem
                    key={i}
                    imageSource={e?.name!=='Global' ? { uri: `https://flagcdn.com/48x36/${e?.iso2?.toLowerCase()}.png` } : require('../app_modules/blozomSearch/assets/globe.png')}
                    selected={e.id === selectedCountry?.id || (!selectedCountry && e.name === 'Global')}
                    name={e.name}
                    click={() => {
                      if (e.name === 'Global') dispatch(setSelectedCountry(null));
                      else dispatch(setSelectedCountry(e));
                    }}
                  />
                );
              })}
            </>}
      </View>
    </ScrollView>
  );
};

export default memo(CoutriesListVertical);

const styles = StyleSheet.create({
  scrollViewContainer: {
    flexDirection: 'row', // Ensures the content is displayed in a row
    paddingHorizontal: 0, // Adds space around the items
  },
});
