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
  const [selectedCategory, setSelectedCategory] = useState<productCategory>()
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
      setLoading(true);
      const res = await bloomzonlive_api.get("/live/");
      // console.log(res.data);
      if (res.data && res.data.length > 0) {

        setStreams(res.data)
      }
      else {
              setStreams([])

      }

    }
    catch (err: any) {
      console.log('could not get all bloomzon live videos', err);
    }
    finally {
      setLoading(false);
    }
  }

    const fetchFollowingStreams = async () => {
    try {
      if(!user?.id)return
      console.log("fetching following streams")
      setLoading(true);
      const res = await bloomzonlive_api.get("/live/following/"+user?.id);
      // console.log(res.data);
      if (res.data && res.data.length > 0) {
        setStreams(res.data)
      }
      else {
                setStreams([])

      }

    }
    catch (err: any) {
      setStreams([]);
      console.log('could not get all bloomzon live videos by following', err.response.data);
    }
    finally {
      setLoading(false);
    }
  }

 const fetchStreamsOfCategories = async (category:string) => {
    try {
      console.log("fetching streams of category",category)
      setLoading(true);
      const res = await bloomzonlive_api.get("/live/category/"+category);
      // console.log(res.data);
      if (res.data && res.data.length > 0) {
        setStreams(res.data)
      }
      else {
        setStreams([])
      }

    }
    catch (err: any) {
      setStreams([]);
      console.log('could not get all bloomzon live videos by categories', err.response.data);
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
    if (topStreamItem) {

      fetchProductDetails(topStreamItem);
    }
    else{
      setProducts([]);
    }

  }, [topStreamItem]);
  const [open, setOpen] = useState<boolean>(false);
  const [tab, setTab] = useState<"Discover" | "Following" | "Browse">("Discover");


  useEffect(()=>{
if(tab=='Following'){
fetchFollowingStreams();
}
else if(tab=='Discover'){
   selectedCategory ? fetchStreamsOfCategories(selectedCategory.name) : fetchAllData()
}
else{
  //user is selecting new category do nothing
}
},[tab,selectedCategory]);

const [activeTabIndex,setActiveTab]=useState(0)
const tabs=["Discover", "Following", "Browse"];
  return (
    <View style={{ flex: 1, backgroundColor: Colors.color }}>
      <View style={{ height: navHeight }}></View>
      <HeaderBar onBack={() => router.back()} title='Bloomzon live' onSearchTab={() => {
        setOpen(true);
      }} />

      <Tabs tabIndex={activeTabIndex} tabs={tabs}
        onChange={(tab: "Discover" | "Following" | "Browse") => {
          setTab(tab);
          setActiveTab(tabs.indexOf(tab));
        }}
      />

      <FlatList data={[1]} renderItem={() => {

        return <View style={{ backgroundColor: "#fff", flex: 1, minHeight: height }}>

          {loading && <View style={[{ flex: 1, height: 50 }, globStyle.flexItem, globStyle.alignCenter, globStyle.justifyCenter]}><ActivityIndicator size={20} /></View>}
          {tab == 'Browse' && <>
            <Browse onPress={(item) => {
              setSelectedCategory(item);
              setTab("Discover");
              setActiveTab(0);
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
              {streams.length == 0 && !loading ? <View style={{flex:1,height:height*0.5,width:"100%",alignItems:"center",justifyContent:"center"}}>
                {!selectedCategory ? <Text style={[globStyle.textItalic,{color:"#383838ff",textAlign:"center",width:"80%"}]}>No live streams found please check back later</Text>:
                <View style={{
                  width:"80%"
                }}>
               <Text style={[globStyle.textItalic,{color:"#383838ff",textAlign:"center"}]}>
                No live streams found in {selectedCategory.name} category please select another category or check back later
                  </Text>
                
                <TouchableOpacity style={{
                  backgroundColor:"#769ab9ff",
                  borderRadius:10,
                  padding:10,
                  marginTop:16
                }} onPress={()=>{
                  setSelectedCategory(null)
              
                }}><Text style={{padding:0,color:"#fff",textAlign:"center"}}>Reset browse filter</Text></TouchableOpacity>
                  
                  </View>}

                </View>:
              <FlatList
                data={streams}
                keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                renderItem={({ item }) => <StreamItem item={item} />}
                showsVerticalScrollIndicator={false}
                scrollEnabled={false}
                contentContainerStyle={{ padding: 10, width: "100%" }}
              />}
              <BR height={20} />
              {upcomnig.length >0 && !loading  &&  <HeaderWithIcon text='Upcomming live streams' />}
              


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
      <SearchStreamScreen onSelectStream={(stream)=>{
        router.push({
          pathname:"/(tabs)/bloomzon-live-stream",
          params:{item:JSON.stringify(stream)} as any
        })
      }} open={open} onClose={() => setOpen(false)} />
    </View>
  )
}

export default BloomzonliveHome