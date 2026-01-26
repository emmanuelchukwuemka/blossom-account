import { View, Text, TouchableOpacity, ActivityIndicator, FlatList, Alert } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import useNavHeight from '../../../hooks/useNavHeight'
import HeaderBar from '../../bloomzon-tv/components/headerBar';
import TopStreamItem from '../components/home/TopStremItem';
import { bloomzon_live_stream, productCategory } from '../types/bloomzonlive.types';
import ProductCarousel from '../components/home/TopProductCarousal';
import { Product } from '../../types/product.interface';
import { bloomzonlive_api } from '../../../configs/api';
import { getErrorMessage, parse } from '../../../logics/date';
import useUser from '../../../hooks/useUser';
import { Colors } from '../../../constants/Colors';
import Tabs from '../components/home/Tabs';
import Browse from './Browse';
import { BR } from '../../../utils/height';
import globStyle, { height, width } from '../../../glob/style';
import StreamItem from '../components/home/StreamItem';
import SearchStreamScreen from './SearchStream';
import { router } from 'expo-router';
import HeaderWithIcon from 'bloomzonlive/utils/headerWithIcon';
import ProductService from 'services/products/productServices';
import { SwapSearchProductsToRetailType } from 'bloomzonlive/app_modules/blozomSearch/funcs/SwapSearchProductsToRetailType';

const BloomzonliveHome = () => {
  const navHeight = useNavHeight();
  const [products, setProducts] = useState<Product[]>([]);
  const [productError, setProductError] = useState<string>("");
  const [loadingProduct, setLoadingProduct] = useState<boolean>(false);

  const { user } = useUser();
  const token = (user as any)?.token || "";
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<productCategory[]>()
  const fetchProductDetails = async (streamItem: bloomzon_live_stream) => {
    try {
      setProductError("")
      setLoadingProduct(true)
      console.log('fetching products...', streamItem.productIds);
      const res = await bloomzonlive_api.get("/product-ids/" + JSON.stringify(parse(streamItem?.productIds || "[]")), {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      })
      // console.log(res.data.data.length);
      if (res.data.data) setProducts(res.data.data);
      else setProductError("Product not found");
    }
    catch (err: any) {
      console.log(err);
      setProductError(getErrorMessage(err));
    }
    finally {
      setLoadingProduct(false);
    }
  }
  const [streams, setStreams] = useState<bloomzon_live_stream[]>([]);
  const fetchAllData = async () => {
    try {
      if (streams.length != 0) return
      setLoading(true);
      const res = await bloomzonlive_api.get("/live/");
      // console.log(res.data);
      if (res.data && res.data.length > 0) {

        setStreams(res.data)
      }
      else {
        console.log("no data");
      }

    }
    catch (err: any) {
      console.log('could not get all bloomzon live videos', err);
    }
    finally {
      setLoading(false);
    }
  }
  ///categoriies data
  const upcomnig = useMemo(() => {
    return streams.filter((item: bloomzon_live_stream) => {
      return !item.finishedAt
    })
  }, [streams]);

  const topStreamItem = useMemo(() => {
    const current = streams.filter((e) => e.startAt && !e.finishedAt)
    if (current.length > 0) return current[0];
    return streams[2]
  }, [streams]);

  useEffect(() => {
    fetchAllData();
  }, []);

  useEffect(() => {
    if (topStreamItem) {

      fetchProductDetails(topStreamItem);
    }
    else {
      console.log({ topStreamItem })
    }
    return () => {

    }
  }, [topStreamItem]);
  const [open, setOpen] = useState<boolean>(false);
  const [tab, setTab] = useState<"Discover" | "Following" | "Browse">("Discover");
  return (
    <View style={{ flex: 1, backgroundColor: Colors.color }}>
      <View style={{ height: navHeight }}></View>
      <HeaderBar onBack={() => router.back()} title='Bloomzon live' onSearchTab={() => {
        setOpen(true);
      }} />

      <Tabs tabs={["Discover", "Following", "Browse"]}
        onChange={(tab: "Discover" | "Following" | "Browse") => {
          setTab(tab);
        }}
      />

      <FlatList data={[1]} renderItem={() => {

        return <View style={{ backgroundColor: "#fff", flex: 1, minHeight: height }}>

          {loading && <View style={[{ flex: 1, height: 50 }, globStyle.flexItem, globStyle.alignCenter, globStyle.justifyCenter]}><ActivityIndicator size={20} /></View>}
          {tab == 'Browse' && <>
            <Browse onPress={(item) => {
              setSelectedCategory(item);
              setTab("Discover");
            }} />
          </>}
          {(tab == 'Discover' || tab == 'Following') && <>
            {topStreamItem && <TopStreamItem item={topStreamItem} />}
            <ProductCarousel products={products} onPressProduct={(item) => {
              const fetchData = async () => {
                try {
                  const product=SwapSearchProductsToRetailType(item as any);
                  // const { data: product } = await ProductService.getRetailerProductById(item?.id) as any;
                  if (product?.id) {
                    router.push({
                       pathname: "/(screens)/Product/ProductDetails/ProductDetails",
                        params: { data: JSON.stringify(product) }
                       })
                  }
                  else {
                    console.log(product);

                  }
                }
                catch (err: any) {
                  Alert.alert("Can't load products data pelase try again", "", [{
                    text: "Give up",
                    onPress: () => {

                    }
                  }, {
                    text: "Try again",
                    onPress: () => fetchData()
                  }])
                }

              }
              fetchData();

            }} />
            <BR height={10} />
            <View style={{ padding: 16 }}>
              <FlatList
                data={streams}
                keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                renderItem={({ item }) => <StreamItem item={item} />}
                showsVerticalScrollIndicator={false}
                scrollEnabled={false}
                contentContainerStyle={{ padding: 10, width: "100%" }}
              />
              <BR height={20} />
              <HeaderWithIcon text='Upcomming live streams' />


              <FlatList
                data={upcomnig}
                horizontal
                keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                renderItem={({ item, index }) => <StreamItem item={item} />}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: 10, width: "100%" }}
              />



            </View>
          </>}


          <View style={{ padding: 16 }}>
            <View style={{ width: "100%", borderRadius: 10, borderWidth: 1, borderColor: "#eee", padding: 10 }}>
              <Text style={{ fontSize: 20, fontWeight: "bold" }}>Are you a creator or a brand interested on live streaming?</Text>
              <BR height={10} />
              <TouchableOpacity onPress={() => {
                router.push("/bloomzon-live/faqs");
              }} style={{ borderColor: Colors.color, borderWidth: 2, padding: 10, borderRadius: 5 }}><Text style={{ color: Colors.color2, textAlign: "center", fontWeight: "bold" }}>{'Learn more'}</Text></TouchableOpacity>
            </View>
          </View>
          <BR height={30} />

        </View>
      }} />
      <SearchStreamScreen open={open} onClose={() => setOpen(false)} />
    </View>
  )
}

export default BloomzonliveHome