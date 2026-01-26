import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, FlatList, Platform, ScrollView, Text, TouchableHighlight, TouchableOpacity, View } from "react-native";
import Presenter from "./components/Presenter";
import { BR } from "../../../utils/height";
import MyButton from "../../../utils/button";
import globStyle, { screenPadding } from "../../../glob/style";
import { Colors } from "../../../constants/Colors";
import PresentProductDataDisplay from "./components/presentProductDataDisplay";
import ColorProduct, { selectColor } from "./components/colorProduct";
import {
  bloomzon_seller_store,
  productColors,
  productSize,
  Purchase,
  WinnersProduct,
} from "./interface";
import CategoryButton from "../store/filters/categoryButton";
import GroupButton from "../store/filters/groupButtons";
import NewPurchase from "./components/newPurchase";
import useUser from "../../blozomSearch/Hooks/useUser";
import MinorModerate from "./components/minorModerate";
import { Feather } from "@expo/vector-icons";
import AddOnAccessories from "./components/AddOnAccessories";
import { random, romanToInt } from "../../../logics/date";
import ProductInformationDisplay from "./components/productInformationDisplay";
import UsePurchase from "./components/usePurchase";
import FeaturesAndDetails from "./components/FeaturesAndDetails";
import { StatusBar } from "expo-status-bar";
import StoreDisplay from "./components/storeDisplay";
import ProductListV from "./components/ProductListV";
import { ProductAdsV } from "../store/components/productAdsV";
import { SponsoredText } from "../store/components/sponsoredText";
import useProductAlgorithmData from "./hooks/useProductAlgorithmData";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../../configs/api";
import { formatSellerStoreData } from "../logicFuncs";
import { formatToDollars } from "../../../logics/format";
import useEndpointData from "../../blozomSearch/Hooks/useEndpointData";
import { GeneralAdsStore, User } from "../../app.interface";
import { useDispatch, useSelector } from "react-redux";
import { blozomTalentState, setUpAutoBuyData } from "../../../redux/slices/bloomzonTalentSlice";
import ProductListVSkeleton from "./components/productListV.skeleton";
import DeliveryTypeButtons from "./components/DeliveryTypeButtons";
import DecodeUnicode from "../../../utils/decodeUnicode";
import BottomButtons from "./components/customized-sub-component/bottomButtons";
// import { setBottomSheet, setBottomSheetComponent } from "../../../redux/slices/blozomSearchSlice";
import PickAddressInfo from "./components/pickAddressInfo";
import SheetIos from "../../blozomSearch/CountryProductsView/SheetIos";
import { getCountrySizes } from "../StaticData/sizes";
import { setBottomSheet, setBottomSheetComponent } from "../../../redux/slices/blozomSearchSlice";
import getSimilarUsedProducts from "./hooks/getSimilarUsedProduct";
import { setBrandSearchKeyword } from "../../../redux/slices/giftRegistrySlice";
import { router, useFocusEffect } from "expo-router";
import Spinner from "util/custom/Spinner";

export type sizeType="EUROPE"| "ASIAN" | "STANDARD" | 'CHINA' | "UK" | "US"

const ProductDetails = () => {
      const {autoBuyData,disableProductDetailsScroll}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)
  const [product,setProduct]=useState<WinnersProduct>()
  const availabilityData=[
    {
      name: "L",
      left: product?.SizesManager?.L||0,
    },
    {
      name: "M",
      left: product?.SizesManager?.M||0,
    },
    {
      name: "S",
      left:product?.SizesManager?.S||0,
    },
    {
      name: "XL",
      left:product?.SizesManager?.XL||0,
    },
    {
      name: "XXL",
      left:product?.SizesManager?.XXL||0,
    },
    {
      name: "XXXL",
      left:product?.SizesManager?.XXXL||0,
    }
  ]
  // const productsSample = useMemo(() => productGenerator(20), []);
  const [store, setStore] = useState<bloomzon_seller_store>();
  const [selectedStyle, setSelectedStyle] = useState<string>(product?.style||"");
const dispatch=useDispatch()
  const [loading, setLoading] = useState<boolean>(true);
  const [purchasedData, setPurchasedData] = useState<Purchase>();
  const [selectedSize, setSelectedSize] = useState<"Regular" | "Slim" | "Oversized">("Regular");
  const [isFocused, setIsFocused] = useState<boolean>(false);


  //products search data stores
  const {
    AccessoriesServer,
    FrequentlyBoughtTogetherServer,
    RelatedProductsServer,
    YouMightLikeServer,
    PickedForYouServer,
    FromRecentViewServer,
    ComparedSimilarProductsServer,
    CompareSimilarProductPriceServer,
    SameProductsWithHigherRatingsServer,
  SimilarColorsServer,
    ProductsFromThisBrandServer,
    AlternativesServer
  } = useProductAlgorithmData(isFocused);

  // const [AccessoriesProduct3,setAccessoriesProduct3]=useState<WinnersProduct>()
  //end products search data stores
  const user = useUser();
  const [availability, setAvailability] = useState<
    { name: string; left: number }[]
  >([]);
  const [selected_availabilitySize, setSelect_AvailabilitySize] = useState<
    { name: string; left: number }
  >();
  const [deliveryType, setDeliveryType] = useState<"Delivery" | "Pickup">(
    "Delivery"
  );
  const [countrySizeName,setCountrySizeName]=useState<sizeType>();
  useEffect(()=>{
if(countrySizeName==="STANDARD")setAvailability(availabilityData);
  else if(product)setAvailability(getCountrySizes(countrySizeName||"STANDARD",product));
  console.log({countrySizeName});
  },[countrySizeName]);
  const [purchaseType, setPurchaseType] = useState<any>('new');;
useEffect(()=>{
  setAvailability(availabilityData)
},[product])
  const fetchProductAndStore = useCallback(async () => {
    const id = await AsyncStorage.getItem("productId");
    if (!id) {
     return router.back();
    }
    setLoading(true)
    try {
      console.log("getting winners products")
      const productRes = await api.get("/registry-app/WinnersProduct/" + id);
      const product=productRes?.data?.result?.[0]
      
      if(product)setProduct(product)
        else{
   return   Alert.alert("Error","can't find product you are looking for",[
    {
      text:"Go back",
      onPress:()=>router.back()
    }
   ],{
        onDismiss:()=>router.back(),
      })
        }
      const res = await api.get(`/bloomzon-talent/Stores/${product.winnerId}`, {
        headers: {},
      });
      const store=res.data.result?.[0];
      // console.log({store,winnerId:product.winnerId,currentUserId:user.user?.id||null});
    await AsyncStorage.setItem("storeId",store?.id?.toString()||"");
if(store)setStore(formatSellerStoreData(store));
        else{
      Alert.alert("Error","can't find store you are looking for",undefined,{
        onDismiss:()=>router.back()
      })
        }


     const data=await getSimilarUsedProducts((product as WinnersProduct).productColors[0].price);
     if(data){
      setSimilarUsedProducts(data);
      console.log('similar:',data?.length);
     }
    }
     catch(err:any){
     console.log(err.response)
     }
     finally {
      console.log("finished getting products")
      setLoading(false);
    }
  },[])

  useFocusEffect(
    useCallback(() => {
      // Runs when the screen is focused
      console.log("running is focused callback")
      fetchProductAndStore();
      setIsFocused(true);

      return () => {
        setIsFocused(false);
      };
    }, [])
  );
  useEffect(() => {
    if (isFocused) {
    }
    // console.log({isFocused});
  }, [isFocused, user]);




  const [setInProgress,setSetUpInProgress]=useState<boolean>(false);
  const autoBuySettings=async (user:User)=>{
    try{
      setSetUpInProgress(true);
  const res=await api.get(`/registry-app/AutoBuy/${user?.id||0}`)
  const _=res.data.data;
  dispatch(setUpAutoBuyData(_));
    }
    catch(err:any){
      console.log(err);
    }
    finally{
      setSetUpInProgress(false)
    }
  }
  
  useEffect(()=>{
  if(user.user && !autoBuyData && !setInProgress)autoBuySettings(user.user)
  },[user])
  
const [showBottom,setShowBottom]=useState<boolean>(false);



const getAvailableSizeList = async (
  value: "Regular" | "Slim" | "Oversized" |string
) => {
  // Example availability array
   const availability = availabilityData;
// console.log(value);
  let data:any;
  switch (value) {
    case "Regular":
      // Arrange in ascending order based on Roman numeral values
      data = availability
      break;

    case "Slim":
      // Arrange in ascending order, then center items moved to the start
      data = availability.slice(2,8);
      break;

    case "Oversized":
      // Arrange in descending order based on Roman numeral values
          data = availability.slice(-6).reverse();
      break;

    default:
      data = [];
      break;
  }

  return data;
};


const [similarUsedProducts,setSimilarUsedProducts]=useState<any>();

useEffect(()=>{
  console.log("Similar USed Products",similarUsedProducts?.length);
  },[similarUsedProducts])
  
useEffect(()=>{
  const get=async()=>{
setAvailability(await (getAvailableSizeList(selectedStyle)))
  }
  get();
},[selectedStyle]);


  
  const ads=useEndpointData("/Ads");//get this very endpoint and return the data
const AdsProductsList=(ads.data||[]).filter((e:GeneralAdsStore | any)=>e.type=="product")

  if(!product ||  !store)return <View style={[globStyle.flexCenter,globStyle.flexItem,{flex:1,backgroundColor:Colors.white}]}><Spinner size={28} color={Colors.color2}/></View>
  if (!isFocused) return <View style={{flex:1}}></View> //to clear momory help improve app speed
  return (<>
     <BottomButtons isVisible={showBottom}/>
  
    <FlatList data={[0]} style={{backgroundColor:Colors.white}} scrollEnabled={!disableProductDetailsScroll}  onScroll={(e)=>{
      const y=e.nativeEvent.contentOffset.y
      if(y>1300 && !showBottom)setShowBottom(true)
        if(y<1300 && showBottom)setShowBottom(false)
        }} renderItem={()=>{
      
     return <>
     {store && <StoreDisplay store={store} />}

      <BR height={10} />
      <Presenter store={store}/>
      <BR height={10} />
      <StatusBar backgroundColor={Colors.color} />

      <View
        style={[
          globStyle.flexItem,
          globStyle.flexGap10,
          { width: "100%", backgroundColor: "white", padding: 5 },
          globStyle.flexCenter,
        ]}
      >
        <MyButton
          style={{
            backgroundColor: Colors.lighterGray,
            borderRadius: 30,
            paddingVertical: 9,
          }}
          textStyle={{ color: Colors.gray, fontSize: 14 }}
          label="Virtual Try-On"
        ></MyButton>
        <MyButton
          style={{
            backgroundColor: Colors.lighterGray,
            borderRadius: 30,
            paddingVertical: 9,
          }}
          textStyle={{ color: Colors.gray, fontSize: 14 }}
          label="View in 3D"
        ></MyButton>
      </View>

      <BR height={7} />

      {product && <PresentProductDataDisplay product={product} />}
      <BR height={7} />
      <View style={{ backgroundColor: "white", padding: 20 }}>
        <Text>
          Style : <Text style={{ fontWeight: "bold" }}>{selectedStyle}</Text>
        </Text>
        <BR height={9} />
        <View style={[globStyle.flexItem, globStyle.flexGap5]}>
          {productSize.map((e: any, i: number) => (
            <CategoryButton
              style={[
                e === selectedStyle
                  ? {
                      borderColor: Colors.red,
                      borderWidth: 1,
                      color: Colors.red,
                      backgroundColor:selectColor
                    }
                  : {},
                { borderRadius: 30, padding: 10 },
              ]}
              key={i}
              name={e}
              click={() => setSelectedStyle(e)}
            />
          ))}
        </View>
      </View>

      <BR height={10} />
      <View style={{ backgroundColor: "white", padding: 20 }}>
        <View
          style={[
            globStyle.flexBetween,
            globStyle.alignCenter,
            globStyle.flexItem,
            { alignItems: "center", height: 50 },
          ]}
        >
          <View
            style={[{ width: "12%" }, globStyle.flexCenter, globStyle.flexItem]}
          >
            <Text style={{ alignSelf: "flex-start" }}>Size:</Text>
          </View>
          <View style={{ maxWidth: "75%" }}>
            <GroupButton
              buttons={[
                {
                  name: "Standard",
                  selected:countrySizeName==="STANDARD",
                  click: () => {
                    setCountrySizeName("STANDARD")
                  },
                },
                {
                  name: "EUROPE",
                  selected:countrySizeName==="EUROPE",
                  click: () => {
                    setCountrySizeName("EUROPE")
                  },
                },
                {
                  name: "ASIAN",
                  selected:countrySizeName==="ASIAN",
                  click: () => {
                    setCountrySizeName("ASIAN")
                  },
                },
                {
                  name: "CHINA",
                  selected:countrySizeName==="CHINA",
                  click: () => {
                    setCountrySizeName("CHINA")
                  },
                },
                {
                  name: "UK",
                  selected:countrySizeName==="UK",
                  click: () => {
                    setCountrySizeName("UK")
                  },
                },
                {
                  name: "US",
                  selected:countrySizeName==="US",
                  click: () => {
                    setCountrySizeName("US")
                  },
                },
              ]}
            />
          </View>

          {/* <View  style={[{width:"12%"},globStyle.flexCenter,globStyle.flexItem]}> */}

          <TouchableOpacity onPress={()=>{
            dispatch(setBottomSheetComponent('size-guide'));
            dispatch(setBottomSheet(true))
          }}><Text
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              flexWrap: "nowrap",

              overflow: "hidden", // Hides overflow if content exceeds width
            }}
          >
            Size Guide
          </Text></TouchableOpacity> 
        </View>
        <BR height={6} />
        <ScrollView style={{ width: "100%" }} horizontal>
          <View style={[globStyle.flexItem, globStyle.flexGap5]}>
            {availability.map((e, i) => {
              return (
                <View key={i+Date.now()} style={{"alignSelf":"flex-start" }}>
                  <GroupButton
                  style={selected_availabilitySize?.name == e.name?{
                    borderColor:Colors.yellow,
                    borderWidth:1,
                  }:{}}
                    buttons={[
                      {
                        name: e.name,
                        selected: true,
                        click: () => {
                        setSelect_AvailabilitySize(e)
                        },
                      },
                      {
                        name: e.left + " Left",
                        click: () => {
                        setSelect_AvailabilitySize(e)
                          
                        },
                      },
                    ]}
                  />
                </View>
              );
            })}
          </View>
        </ScrollView>
      </View>

<DeliveryTypeButtons setDeliveryType={setDeliveryType} deliveryType={deliveryType}/>
{deliveryType ==="Pickup" && <PickAddressInfo/>}

  <View style={{ backgroundColor: "white", padding: screenPadding }}>
        <BR height={10} />
        {user.user && product && (
          <NewPurchase
            user={user.user}
            product={product}
            onSelectClick={() => {
              setPurchaseType("new");
            }}
            selected={purchaseType === "new"}
          />
        )}
        <BR height={10} />
        {user.user && similarUsedProducts?.[0] && (
          <UsePurchase
            onSelectClick={() => {
              setPurchaseType("used");
            }}
            selected={purchaseType == "used"}
            user={user.user}
            product={similarUsedProducts?.[0]}
          />
        )}
        <BR height={10} />
        <MinorModerate
          onPress={() => {
            setPurchaseType("monor");
          }}
          name="Minor Wear (Refurbish)"
          price={formatToDollars(similarUsedProducts?.[0]?.condition?.minor?.price||0)}
          selected={purchaseType == "minor"}
        />
        <BR height={10} />
        <MinorModerate
          name="Moderate Wear (Refurbish)"
          onPress={() => {
            setPurchaseType("moderate");
          }}
          price={formatToDollars(similarUsedProducts?.[0]?.condition?.moderate?.price||0)}
          selected={purchaseType == "moderate"}
        />
        <BR height={13} />
{user?.user?.id &&<TouchableOpacity onPress={()=>{
     AsyncStorage.setItem("addThisProductIdToRegistry",(product?.id||"").toString());
     AsyncStorage.setItem("AddToRegistryProductImage",((product as WinnersProduct).productColors[0].imageUrl||"").toString());

          dispatch(setBottomSheet(true));
          dispatch(setBottomSheetComponent("add-to-registry"))
        }}>
          <Text style={{ color: Colors.color2 }}>
            Add to <Feather size={12} name="chevron-down" />
          </Text>
        </TouchableOpacity>}
{user?.user?.id &&
        <TouchableOpacity onPress={async ()=>{
          

        await  AsyncStorage.setItem("addThisProductIdToRegistry",(product?.id||"").toString());
       await   AsyncStorage.setItem("AddToRegistryProductImage",((product as WinnersProduct)?.productColors?.[0]?.imageUrl||"").toString());
        router.push('/registry-screens/create-registry' as never)
        }}>
          <Text style={{ color: Colors.color2 }}>
            Add or Create a Gift Registry
            <Feather size={12} name="chevron-down" />
          </Text>
        </TouchableOpacity>}
      </View>
      
     {!AccessoriesServer.loading &&AccessoriesServer.data?.[0]   && <>
      <BR height={7} />
      <AddOnAccessories
        {...{
          heading: "Add on Accessories",
          text:AccessoriesServer.data?.[0].description||"",
          price:AccessoriesServer.data?.[0].condition.new.price,
          buttonText: "",
          onButtonPress: () => {
            console.log("add to cart");
          },
        }}
      />
</>}

{!AccessoriesServer.loading &&AccessoriesServer.data?.[1]   && <>
      <BR height={7} />
      <AddOnAccessories
        {...{
          heading: "Add on Accessories",
          text:AccessoriesServer.data?.[1].description||"",
          price:AccessoriesServer.data?.[1].condition.new.price,
          buttonText: "",
          onButtonPress: () => {
            console.log("add to cart");
          },
        }}
      />
</>}



{!AccessoriesServer.loading &&AccessoriesServer.data?.[2]   && <>
      <BR height={7} />
      <AddOnAccessories
        {...{
          heading: "Add on Accessories",
          text:AccessoriesServer.data?.[2].description||"",
          price:AccessoriesServer.data?.[2].condition.new.price,
          buttonText: "Free Shipping",
          buttonStyle: {
            backgroundColor: "white",
            color: Colors.gray,
            maxWidth: "90%",
            borderWidth: 1,
            borderColor: Colors.lightGray,
          },
          onButtonPress: () => {
            console.log("add to cart");
          },
        }}
      />
</>}
      {/* <BR height={7} />
      <AddOnAccessories
        {...{
          heading: "Other Sellers on Bloomzon ",
          text: "Compared this product with other sellers",
          price: random(50, 100),
          buttonText: "Free Shipping",
          buttonStyle: {
            backgroundColor: "white",
            color: Colors.gray,
            maxWidth: "90%",
            borderWidth: 1,
            borderColor: Colors.lightGray,
          },
          onButtonPress: () => {
            console.log("add to cart");
          },
        }}
      /> */}
      <BR height={7} />
      <View style={{ padding: screenPadding, backgroundColor: Colors.white }}>
        <Text style={{ fontWeight: "bold", fontSize: 17 }}>Description</Text>
        <Text><DecodeUnicode>{product?.description||""}</DecodeUnicode></Text>
      </View>
      <BR height={7} />
      {FrequentlyBoughtTogetherServer.loading ? <ProductListVSkeleton  heading="Frequently Bought together"
        seeMore="See more"/>: <>
     {FrequentlyBoughtTogetherServer.data && <ProductListV
        products={FrequentlyBoughtTogetherServer.data}
        heading="Frequently Bought together"
        seeMore="See more"
        onSeeMorePress={() => {
          
          // route.navigate("/SearchMore" as never);
          router.push('/talent-catch-screens/search-more' as never)
          dispatch(setBrandSearchKeyword(FrequentlyBoughtTogetherServer?.data[0]?.title||""))//more product like the first one u can enhence this also
        }}
      />}
      </>}
      <BR height={7} />
      {product && <FeaturesAndDetails
        heading="Features and Details"
        details={product.FeaturesAndDetails}
      />}
      <BR height={7} />
      <View style={{ padding: screenPadding, backgroundColor: Colors.white }}>
        <Text style={{ fontWeight: "bold", fontSize: 17 }}>
          Product Information
        </Text>
        {/* <Text>{faker.commerce.productDescription()}</Text> */}
      </View>

      <ProductInformationDisplay
        data={product.productionInformation}
      />
{RelatedProductsServer.loading ? <ProductListVSkeleton      
        heading="Related Products"
        seeMore="See more"/>: <>
     {RelatedProductsServer.data && <ProductListV
        products={RelatedProductsServer.data}
        heading="Related Products"
        seeMore="See more"
        onSeeMorePress={() => {
          // route.navigate("/SearchMore" as never);
          router.push('/talent-catch-screens/search-more' as never)

          dispatch(setBrandSearchKeyword(RelatedProductsServer?.data[0]?.title||""))//more product like the first one u can enhence this also
        }}
      />}
      </>}
      <BR height={10} />



      {YouMightLikeServer.loading ? <ProductListVSkeleton      
               heading="You might also like these items"
        seeMore="See more"/>: <>
     {YouMightLikeServer.data && <ProductListV
        products={YouMightLikeServer.data}
        heading="You might also like these items"
        seeMore="See more"
        onSeeMorePress={() => {
          // route.navigate("/SearchMore" as never);

          router.push('/talent-catch-screens/search-more' as never)

          dispatch(setBrandSearchKeyword(YouMightLikeServer?.data[0]?.title||""))//more product like the first one u can enhence this also
        }}
      />}
      </>}
      <BR height={10} />



      {PickedForYouServer.loading ? <ProductListVSkeleton      
        heading="Picked for you"
        
        seeMore="See more"/>: <>
     {PickedForYouServer.data && <ProductListV
        products={PickedForYouServer.data}
        heading="Picked for you"

        seeMore="See more"
          onSeeMorePress={() => {
            // route.navigate("/SearchMore" as never);
          router.push('/talent-catch-screens/search-more' as never)

            dispatch(setBrandSearchKeyword(PickedForYouServer?.data[0]?.title||""))//more product like the first one u can enhence this also
          }}
      />}
      </>}
     
      <BR height={10} />

      <View
        style={{ width: "100%", backgroundColor: Colors.white, padding: 10 }}
      >
        {AdsProductsList?.[0] && <ProductAdsV ads={AdsProductsList[0]} />}
      </View>

      <BR height={10} />
      <View
        style={[
          { width: "100%", backgroundColor: Colors.white, padding: 10 },
          globStyle.flexEnd,
          globStyle.flexItem,
        ]}
      >
        <SponsoredText />
      </View>
      <BR height={10} />


      
      {FromRecentViewServer.loading ? <ProductListVSkeleton      
            heading="Inspired from recent view"
        seeMore="See more"/>: <>
     {FromRecentViewServer.data && <ProductListV
        products={FromRecentViewServer.data}
        heading="Inspired from recent view"
        seeMore="See more"
        onSeeMorePress={() => {
          // route.navigate("/SearchMore" as never);
          router.push('/talent-catch-screens/search-more' as never)

          dispatch(setBrandSearchKeyword(FromRecentViewServer?.data[0]?.title||""))//more product like the first one u can enhence this also
        }}
      />}
      </>}
     
      <BR height={10} />





      {ComparedSimilarProductsServer.loading ? <ProductListVSkeleton      
                heading="Compared Similar products"

        seeMore="See more"/>: <>
     {ComparedSimilarProductsServer.data && <ProductListV
        products={ComparedSimilarProductsServer.data}
        heading="Compared Similar products"

        seeMore="See more"
        onSeeMorePress={() => {
          // route.navigate("/SearchMore" as never);
          router.push('/talent-catch-screens/search-more' as never)

          dispatch(setBrandSearchKeyword(ComparedSimilarProductsServer?.data[0]?.title||""))//more product like the first one u can enhence this also
        }}
      />}
      </>}
  
      <BR height={10} />
      <View
        style={{ width: "100%", backgroundColor: Colors.white, padding: 10 }}
      >
        {/* <ProductAdsV /> */}
        {AdsProductsList?.[1] && <ProductAdsV ads={AdsProductsList[1]} />}

      </View>

  




   


      <BR height={10} />


      {SameProductsWithHigherRatingsServer.loading ? <ProductListVSkeleton      
                        heading="Products with 4 stars and above ratings"

        seeMore="See more"/>: <>
     {SameProductsWithHigherRatingsServer.data && <ProductListV
        products={SameProductsWithHigherRatingsServer.data}
        heading="Products with 4 stars and above ratings"



        seeMore="See more"
        onSeeMorePress={() => {
          // route.navigate("/SearchMore" as never);
          router.push('/talent-catch-screens/search-more' as never)

          dispatch(setBrandSearchKeyword(SameProductsWithHigherRatingsServer?.data[0]?.title||""))//more product like the first one u can enhence this also
        }}
      />}
      </>}

      <BR height={10} />


      {SimilarColorsServer.loading ? <ProductListVSkeleton      
                               heading="More Colors of this product"
        seeMore="See more"/>: <>
     {SimilarColorsServer.data && <ProductListV
        products={SimilarColorsServer.data}
        heading="More Colors of this product"




        seeMore="See more"
        onSeeMorePress={() => {
          // route.navigate("/SearchMore" as never);
          router.push('/talent-catch-screens/search-more' as never)

          dispatch(setBrandSearchKeyword(SimilarColorsServer?.data[0]?.title||""))//more product like the first one u can enhence this also
        }}
      />}
      </>}
      <BR height={10} />
      <View
        style={{ width: "100%", backgroundColor: Colors.white, padding: 10 }}
      >
               {AdsProductsList?.[2] && <ProductAdsV ads={AdsProductsList[2]} />}

      </View>

      <BR height={10} />



      {ProductsFromThisBrandServer.loading ? <ProductListVSkeleton      
                                      heading="Products from this brand"

        seeMore="See more"/>: <>
     {ProductsFromThisBrandServer.data && <ProductListV
        products={ProductsFromThisBrandServer.data}
        heading="Products from this brand"





        seeMore="See more"
          onSeeMorePress={() => {
            // route.navigate("/SearchMore" as never);
          router.push('/talent-catch-screens/search-more' as never)

          }}
      />}
      </>}


    

      <BR height={10} />




      {AlternativesServer.loading ? <ProductListVSkeleton      
       heading="Alternative products"
        seeMore="See more"/>: <>
     {AlternativesServer.data && <ProductListV
        products={AlternativesServer.data}
        heading="Alternative products"
        seeMore="See more"
        onSeeMorePress={() => {
          // route.navigate("/SearchMore" as never);
          router.push('/talent-catch-screens/search-more' as never)

          dispatch(setBrandSearchKeyword(AlternativesServer?.data[0]?.title||""))//more product like the first one u can enhence this also
        }}
      />}
      </>}
      {/* <View style={{ padding: screenPadding }}>
        <Text>Services</Text>
        <Text style={{ fontSize: 15 }}>Minor customization design based</Text>
      </View> */}
      <BR height={150}/>
       </>
      
      }}/>

  {Platform.OS=='ios' && <SheetIos/>} 

    </>
  );
};

export default ProductDetails;
