import React, { useRef } from 'react';
import { View, Text, StyleSheet, RefreshControl, StatusBar } from 'react-native';
import AddressBarDisplay from '../../Home/AddressBar/Modal/AddressBarDisplay';
import AppTabHeader from '../../Home/Header/AppTabHeader';
import Header from '../../Home/Header/Header';
import Category from '../../Home/Category/Category';
import HomeScrollHeader from '../../Home/Header/HomeScrollableHeader';
import AllDeal from '../../Home/Deals/All';
import { ScrollView } from 'react-native-virtualized-view';
import MoreLikeModal from '../../Home/Products/MoreLikeModal';
import Explore from '../../Home/Explore/Explore';
import { useDispatch } from 'react-redux';
import { setAppScrollState, setRefreshHome } from "../../Redux/Stores/appSettings";
import AddToCartModal from '../../Home/Products/addToCartModal';
import AddressModal from '../../components/Address/AddressModal';
import HomeBox from 'bloomzonlive/app_modules/bloomzontalent/homeBox';
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors';
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault';
import useNavHeight from 'bloomzonlive/hooks/useNavHeight';
import { GeneralAdsStore } from 'bloomzonlive/app_modules/app.interface';
import useEndpointData from 'bloomzonlive/app_modules/blozomSearch/Hooks/useEndpointData';
import { ProductAdsV } from 'bloomzonlive/app_modules/bloomzontalent/store/components/productAdsV';
import { Colors } from 'bloomzonlive/constants/Colors';
import { SponsoredText } from 'bloomzonlive/app_modules/bloomzontalent/store/components/sponsoredText';

const Home = () => {
  const dispatch = useDispatch();

  const ref = React.useRef(null);

  const scrollOffsetY = useRef(-23);
  const scrollViewRef = useRef(null);
  /*useScrollToTop(
     React.useRef({
       scrollToTop: () => ref.current.scrollTo({ y: 100 }),
     })
   );*/
  const onRefresh = React.useCallback(() => {
    dispatch(setRefreshHome("refresh"))

  }, []);

  const handleScroll = (event: any) => {

    const currentOffsetY = event.nativeEvent.contentOffset.y;
    if (currentOffsetY <= 0) {
      dispatch(setAppScrollState("flex"))
    } else if (currentOffsetY > scrollOffsetY.current) {
      dispatch(setAppScrollState("none"))

    } else {
      dispatch(setAppScrollState("flex"))


    }
    scrollOffsetY.current = currentOffsetY

  }


  const h = useNavHeight();
  return (<>
    <StatusBar backgroundColor={GENERAL} barStyle="dark-content" />
    <View style={styles.container}>
      <View style={{ backgroundColor: GENERAL, padding: 10, paddingTop: h }}>
        <SearchInputDefault />
      </View>
      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={onRefresh}

          />
        }
      >

        <AppTabHeader />
        <HomeScrollHeader />
        <AddressBarDisplay />
        <Category />

 

        <HomeBox />
        <Explore />
        <MoreLikeModal />
        <AddToCartModal />
        <AddressModal />


      </ScrollView>
    </View>
  </>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: { flex: 1 },
  text: { fontSize: 18 },
});
//
