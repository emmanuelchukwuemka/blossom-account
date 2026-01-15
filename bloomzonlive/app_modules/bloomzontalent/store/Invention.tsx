import React, { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, Linking, ScrollView, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from "react-native";
import StoreNav from "./components/nav";
import globStyle, { screenPadding } from "../../../glob/style";
import { BR } from "../../../utils/height";
import { FashionStyleItem } from "./components/fashionStyleItem";

import { useDispatch, useSelector } from "react-redux";
import { Colors } from "../../../constants/Colors";
import CategoryButton from "./filters/categoryButton";
import { AdsText } from "./components/AdsText";
import { SponsoredText } from "./components/sponsoredText";
import FilterCategoryList from "./filters/filterCategoryList";
import AdsWithVideo from "./components/adsWithVideo";
import { ProductAdsV } from "./components/productAdsV";
import Shop from "./components/shop";
import useEndpointData from "../../blozomSearch/Hooks/useEndpointData";
import { Ads } from "../sampleAdsVideos";
import { GeneralAdsStore, LatestStyle } from "../../app.interface";
import { ProductAdsSkeleton } from "./components/productAdsV.skeleton";
import { bloomzon_seller_store,productColors, WinnersProduct } from "../productDetails/interface";
import { api } from "../../../configs/api";
import ProductItemSkeleton from "../../blozomSearch/components/product-components/productItemSkeleton";
import { ProductItem } from "./components/product";
import useUser from "../../blozomSearch/Hooks/useUser";
import { random, truncateString } from "../../../logics/date";
import { AdsProps } from "../ads.interface";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FashionStyleItemSkeleton } from "./components/fashionStyleitem.skeleton";
import { StatusBar } from "expo-status-bar";
import MyButton from "../../../utils/button";
import useStoreCategories from "../hooks/useStoreCategories";
import { ProductListCategoriesName } from "./categoryList.interface";
import { blozomTalentState } from "../../../redux/slices/bloomzonTalentSlice";
import { router, useFocusEffect } from "expo-router";
import Skeleton from "bloomzonlive/utils/skeleton";
import { Divider } from "react-native-elements";
import Heading from "util/custom/heading";

const Invention = () => {
  const dispatch = useDispatch();
const {user}=useUser()

const [searchKeyword,setSearchKeyword]=useState<string>("")
const v_list = [
  {
    name: "Price Sample",
    list: [
      { name: "$200", click:async () => {
        setLoading(true)
        gotoProducts();
        setSearchKeyword("Prices $200")
await GetWinnersProduct("$200")
      } },
      { name: "$500", click:async () => {
        setLoading(true)
        gotoProducts();
        setSearchKeyword("Prices $500")
        await GetWinnersProduct("$500")
      } },
      { name: "$1000", click: async () => {
        setLoading(true)

        gotoProducts();
        setSearchKeyword("Prices $1000")

        await GetWinnersProduct("$1000")
      } },
      { name: "$1500", click:async () => {
        setLoading(true)

        gotoProducts();
        setSearchKeyword("Prices $1500")

        await GetWinnersProduct("$1500")
      } },
      { name: "$2000", click:async () => {
        setLoading(true)

        gotoProducts();
        setSearchKeyword("Prices $2000")

        await GetWinnersProduct("$2000")
      }},
    ],
  },
  {
    name: "Brands",
    list: [
      { name: "Nike", click: async () => {
        setLoading(true)

        gotoProducts();
        setSearchKeyword("Nike")
        await GetWinnersProduct("Nike")
      } },
      { name: "Adidas", click:async () => {
        setLoading(true)

        setSearchKeyword("Adidas")
        
          gotoProducts();
  
          await GetWinnersProduct("Adidas")
        
      } },
      { name: "Puma", click:async () => {
        setLoading(true)

        setSearchKeyword("Puma")
        gotoProducts();

        await GetWinnersProduct("Puma")
      } },
      { name: "Under Armour", click: async () => {
        setLoading(true)

        setSearchKeyword("Under Armour")

        gotoProducts();

        await GetWinnersProduct("Under Armour")
      }},
      { name: "Reebok", click: async () => {
        setLoading(true)

        setSearchKeyword("Reebok")
        
        gotoProducts();

        await GetWinnersProduct("Reebok")
      } },
    
    ],
  },
  {
    name: "Categories",
    list: [
      { name: "Men's Wear", click:   async () => {
        setLoading(true)

        gotoProducts();
setSearchKeyword("Men's Wear");
        await GetWinnersProduct("Men's Wear")
      }  },
      { name: "Women's Wear", click:  async () => {
        setLoading(true)

setSearchKeyword("Women's Wear");

        gotoProducts();

        await GetWinnersProduct("Women's Wear")
      }  },
      { name: "Accessories", click:async () => {
        setLoading(true)

setSearchKeyword("Accessories");

        gotoProducts();

        await GetWinnersProduct("Accessories")
      } },
      { name: "Footwear", click:async () => {
        setLoading(true)

setSearchKeyword("Footwear");
        
        gotoProducts();

        await GetWinnersProduct("Footwear")
      } },
      { name: "Sportswear",click:async () => {
        setLoading(true)

setSearchKeyword("Sportswear");
        gotoProducts();
        await GetWinnersProduct("Sportswear")
      }  },
    ],
  },
];



  const items=[
{
  name:"Shirt",
  id:"",
  click:async ()=>{
    setLoading(true)

setSearchKeyword("Shirt");
    gotoProducts();
    await GetWinnersProduct("Shirt")
  }
},
{
  name:"Pants",
  id:"",
  click:async ()=>{
    setLoading(true)

setSearchKeyword("Pants");
    gotoProducts();
    await GetWinnersProduct("Pants")
  }
},
{
  name:"Coat",
  id:"",
  click:async ()=>{
    setLoading(true)

setSearchKeyword("Coat");
    gotoProducts();
    await GetWinnersProduct("Coats")
  }
},
{
  name:"SweatShirt",
  id:"",
  click:async ()=>{
    setLoading(true)

setSearchKeyword("SweatShirt");
    gotoProducts();
    await GetWinnersProduct("SweatShirt")
  }
},
{
  name:"Skirt",
  id:"",
  click:async ()=>{
    setLoading(true)

setSearchKeyword("Skirt");
    gotoProducts();
    await GetWinnersProduct("Skirt")
  }
},    
{
  name:"Shoes",
  id:"",
  click:async ()=>{
    setLoading(true)

setSearchKeyword("Shoes");
    gotoProducts();
    await GetWinnersProduct("Shoes")
  }
},
  ]

  const data_section1 = Array(12); // Example data
  
  const renderItem = ({ item, index }: { item: WinnersProduct; index: number }) => {
    return <ProductItem key={index} product={item}/>
  };

  const ads=useEndpointData("/Ads");//get this very endpoint and return the data
const AdsProductsList=(ads.data||[]).filter((e:GeneralAdsStore | any)=>e.type=="product")
const AdsVideosList=(ads.data||[]).filter((e:GeneralAdsStore | any)=>e.type=="video")
const AdsTextList=(ads.data||[]).filter((e:GeneralAdsStore | any)=>e.type=="text")
const ScreenAdsText:AdsProps=AdsTextList[Number(random(0,AdsTextList?.length))];
const [winnersProducts,setWinnersProducts]=useState<WinnersProduct[]>([])
const [winnersProducts2,setWinnersProducts2]=useState<WinnersProduct[]>([])
const [winnersProducts3,setWinnersProducts3]=useState<WinnersProduct[]>([])
const [winnersProducts4,setWinnersProducts4]=useState<WinnersProduct[]>([])
const [data,setData]=useState<WinnersProduct[]>([]);
const [loading,setLoading]=useState<boolean>(false);
const GetWinnersProduct=async (search:string="")=>{
  if(!isFocused)return
  try{
    setLoading(true)
 const res= await api.get(`/registry-app/WinnersProduct?search=${search||""}`)
const data=res.data.result
 setWinnersProducts(res.data.result.slice(0,12))
 setData(data)
 if(data?.length > 12){
  setWinnersProducts2(data.slice(12,data?.length > 24? 24:data?.length))
 }
 if(data?.length > 24){
  setWinnersProducts3(data.slice(24,data?.length > 36? 36:data?.length))
 }
 if(data?.length > 36){
  setWinnersProducts4(data.slice(36,data?.length > 48? 48:data?.length))
 }

  }
  catch(Err){
    console.log(Err)
  }
  finally{
    setLoading(false)
  }
}

useEffect(()=>{
  console.log(winnersProducts?.length,winnersProducts2?.length,winnersProducts?.length,winnersProducts4?.length)
},[winnersProducts,winnersProducts2,winnersProducts3,winnersProducts4]);


// console.log(AdsVideosList)
const [isFocused,setIsFocused]=useState<boolean>(false);
 useFocusEffect(
      useCallback(() => {
        // Runs when the screen is focused
        setIsFocused(true)
        return () => {
         setIsFocused(false)
        };
      }, [])
    );


    // const [stores,setStores]=useState<bloomzon_user_store[]>([])
    
    // const GetStores=async ()=>{
    
    
    //   try{
    //     console.log("getting stores...")
    //   // console.log(data);
    // const res=await api.get(`/Stores/?max=20`,{
    //   headers:{
    
    //   }})
    //   console.log(res.data);
    // setStores(res.data.result)
    //   }
    //   catch(err:any){
    //       console.log({err})
    //   }
    //   finally{
  
          
    //   }
    
    
    // }


    const categoriesServer=useStoreCategories();
const [categoriesNames,setCategoriesList]=useState<ProductListCategoriesName[]>([])

useEffect(() => {
  setCategoriesList(categoriesServer.data.map((e)=>{
    e.list=e.list.map((l:any)=>{
      l.click=async ()=>{
      setLoading(true)

      setSearchKeyword(l.name);
              gotoProducts();
              await GetWinnersProduct(l.name)
    }
    return l;
  })
    return e;
  }))
  return () => {
    
  };
}, [categoriesServer.data]);
      useEffect(()=>{
        if(isFocused && winnersProducts?.length ==0)GetWinnersProduct()
      },[user,isFocused])
      

// useEffect(()=>{
// console.log({stores});
// },[stores]);
    // if(!isFocused)return <></>//to clear momory help improve app speed
const [currentStyle,setCurrentStyle]=useState<LatestStyle>()

    const scrollRef=useRef<ScrollView>(null)
    const fashionStyleItems=useEndpointData("/registry-app/LatestStyle");
    const gotoProducts=useCallback(()=>{
      if(scrollRef?.current)scrollRef.current.scrollTo({y:600,animated:true})
    },[])
    const LatestStyles=fashionStyleItems.data.map((e)=>{
      return {
        ...e,
        click:()=>{
          console.log("fire search",e)
          setCurrentStyle(e);
          setSearchKeyword(e.name);
          GetWinnersProduct(e.searchKeyword);
          setLoading(true);
          gotoProducts()
        }
      }
    }).sort((a, b) => a.name.localeCompare(b.name));
    const sampleAdsProduct=data[Math.floor(random(0,data?.length))] as WinnersProduct
    const {productStyle}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

  return (
    <>
      <StatusBar backgroundColor={Colors.color}/>
    <ScrollView style={{backgroundColor:"white"}} ref={scrollRef}>
      <BR height={10} />
      <ScrollView horizontal>
      <View style={{ padding: 10,gap:10,display:"flex",flexDirection:"row" }}>
      {categoriesServer.loading
  ? [1, 2, 3, 4,5,6].map((_, i) => (
      <Skeleton
        key={i}
        width={120} // Adjust width to match button size
        height={40} // Adjust height to match button size
        style={{ borderRadius: 5, marginHorizontal: 5,height:40 }}
      />
    ))
  : categoriesNames.map((e: any, i: number) => (
      <FilterCategoryList key={i} name={e.name} dropdownList={e.list} />
    ))}



        <MyButton style={{paddingVertical:5,backgroundColor:Colors.color2,
          borderRadius:productStyle==='rounded' ? 40:10

        }} onPress={()=>{
        // navigate.navigate("EditStoreCategories" as never);
        router.push("/talent-catch-screens/edit-store-categories" as never)
        AsyncStorage.setItem("page","Invention");
        }}><Text>Add</Text></MyButton>
      </View>
      </ScrollView>
      <BR height={10} />

      <View
        style={[
          globStyle.alignCenter,
          globStyle.flexBetween,
          globStyle.flexItem,
          {
            padding:10
          }
        ]}
      >
        <Image
          style={{ width: 100, height: 50,borderRadius:4,objectFit:"contain" }}
          source={require("../assets/fashionicon.jpg")}
        />
        <Text style={{ fontWeight: "bold" }}>Be your fashion stylist</Text>
      </View>
      <BR height={5} />
      <ScrollView horizontal >
        <View style={{padding:screenPadding,display:"flex",alignItems:"center",justifyContent:"flex-start",flexDirection:"row",gap:16}}>
      <ScrollView horizontal >
              <View style={{padding:screenPadding,display:"flex",alignItems:"center",justifyContent:"flex-start",flexDirection:"row",gap:16}}>
              {!fashionStyleItems.loading ?  LatestStyles.map((item: any, i: number) => (
                <FashionStyleItem
                  name={item.name}
                  image={item.image}
                  click={item.click}
                  key={i}
                />
              )):[1,2,3].map((e:any,i:number)=><FashionStyleItemSkeleton key={i}/>)}
              </View>
            </ScrollView>
        </View>
      </ScrollView>
      <BR height={10} />
      <Divider/>
      <BR height={5}/>
      <View style={[globStyle.flexItem, globStyle.flexBetween,globStyle.alignCenter,{padding:10,gap:10}]}>


      <TouchableHighlight style={{width:"70%"}} underlayColor={Colors.lightGray} onPress={async ()=>{
          if(!sampleAdsProduct)return
           try{
            await AsyncStorage.setItem("productId",sampleAdsProduct.id.toString());
            // navigate.navigate("WinnersProductDetails" as never)
            router.push("/talent-catch-screens/winners-product-details" as never)
            }
            catch(err:any){
Alert.alert("Something went wrong",err.message)
            }
            finally{
            }
          
        }}><Text style={{ color: Colors.color2,fontSize:16}}>
          Shop the pretty Garden store on bloomzon
        </Text>
        </TouchableHighlight>
    
        <SponsoredText productId="" />
      </View>
      <BR height={10} />
      <View style={{backgroundColor:Colors.lighterGray,height:20}} />
      <Heading  style={{fontSize:18,color:Colors.gray,fontWeight:"bold",padding:screenPadding}}>Popular Shopping Ideas</Heading>
      <ScrollView
        style={{
         width:"100%"
        }}

        horizontal
      >
        <View style={[globStyle.alignCenter,globStyle.flexGap10,globStyle.flexItem,{
         padding:screenPadding
        }]}>
        {items.map((e, i: number) => {
          return (
            <CategoryButton
              key={i}
              click={e.click}
              name={e.name}
            />
          );
        })}
        </View>
      </ScrollView>
      <View style={[{
        padding:screenPadding
      }]}> 
      <Heading>Result</Heading>
      <Text style={{color:Colors.gray}}>
        Price and product size may be based on product sizes and colors
      </Text>
<BR height={10}/>




</View>

{loading ?<>
<View style={{flex:1}}>
{searchKeyword && <><View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter]}><ActivityIndicator size={20}/> 
</View>
 <Text style={{textAlign:"center"}}>Searching  "{searchKeyword}"</Text>
  </>}
<FlatList
      data={[1,2,3,4,5,6,7,8,9,0]}
      renderItem={({ item, index }: { item: number; index: number }) => {
        return <ProductItemSkeleton key={index} />
      }}
      keyExtractor={(item:any, index:number) => index.toString()}
      numColumns={2} // Adjust this to match your layout (e.g., two columns)
      columnWrapperStyle={styles.columnWrapper} // Optional styling for rows
      contentContainerStyle={{padding:screenPadding}}
      scrollEnabled={false}
    />
    <View style={{padding:screenPadding}}><ProductAdsV onlyLoader/></View>
</View>
</>:<>
<View style={{flex:1}}>
<FlatList
      data={winnersProducts}
      renderItem={renderItem}
      keyExtractor={(item:any, index:number) => index.toString()}
      numColumns={2} // Adjust this to match your layout (e.g., two columns)
      columnWrapperStyle={styles.columnWrapper} // Optional styling for rows
      contentContainerStyle={{padding:screenPadding}}
      scrollEnabled={false}
    />
</View>

<View style={{padding:10}}>
{AdsTextList?.length>0  && ScreenAdsText && <AdsText
        {...{
          heading: ScreenAdsText.name,
          subText: JSON.parse(ScreenAdsText.data).title,
          mainText:JSON.parse(ScreenAdsText.data).text,
          image:{uri:JSON.parse(ScreenAdsText.data).image},
          learnMore: () => {
            console.log("go to ads url");
            if(ScreenAdsText?.data?.to){
              Linking.openURL(ScreenAdsText.data.to)
            }
          },
        }}
      /> }
</View>



<View style={{flex:1}}>
<FlatList
      data={winnersProducts2}
      renderItem={renderItem}
      keyExtractor={(item:any, index:number) => index.toString()}
      numColumns={2} // Adjust this to match your layout (e.g., two columns)
      columnWrapperStyle={styles.columnWrapper} // Optional styling for rows
      contentContainerStyle={{padding:screenPadding}}
      scrollEnabled={false}
    />
</View>
<View>
{AdsVideosList?.[0] && <AdsWithVideo VideoAds={AdsVideosList[0]}/>}
</View>

<View style={{padding:10}}>
 {ads.loading ? <ProductAdsSkeleton/>:ads.data?.[0] && <ProductAdsV ads={AdsProductsList[0]}/>}
</View>
<Divider/>
<View style={[globStyle.flexEnd,{padding:10}]}><SponsoredText/></View>
<BR height={10}/>
<View style={{height:10,backgroundColor:Colors.lighterGray}}/>
<BR height={10}/>
<View style={{padding:10}}>
<Text style={{fontWeight:'bold',fontSize:16}}>More Result</Text>
</View>
<View style={{flex:1}}>
<FlatList
      data={winnersProducts3}
      renderItem={renderItem}
      keyExtractor={(item:any, index:number) => index.toString()}
      numColumns={2} // Adjust this to match your layout (e.g., two columns)
      columnWrapperStyle={styles.columnWrapper} // Optional styling for rows
      contentContainerStyle={{padding:screenPadding}}
      scrollEnabled={false}
    />
</View>
<View style={[globStyle.flexItem,globStyle.flexBetween,{padding:10,width:"100%"}]}>
<Text style={{fontWeight:'bold',fontSize:16,width:'70%'}}>Brands related to your search</Text>
<SponsoredText/>
</View>
<ScrollView horizontal>
<View style={[{padding:10},globStyle.flexItem,globStyle.flexGap10]}>
{[1,2,3,4,5,6,7,8].map((e:any,i:number)=>{
  const product=data[Math.floor(random(0,data?.length))] as WinnersProduct
  if(!product)return <></>

 return <Shop name={truncateString(product?.title||"",16)} image={{uri:(product?.productColors as any)[0].imageUrl}} description={truncateString(product?.description||"",40)} click={async ()=>{
  try{
    await AsyncStorage.setItem("productId",product.id.toString());
    // navigate.navigate("WinnersProductDetails" as never)
    router.push("/talent-catch-screens/winners-product-details" as never);
    }
    catch(err:any){
Alert.alert("Something went wrong",err?.message)
    }
}} key={i}/>

})}
</View>
</ScrollView>
<BR height={20}/>
<View style={{width:"100%",backgroundColor:Colors.lighterGray,height:10}}></View>
<View style={{flex:1}}>
<FlatList
      data={winnersProducts4}
      renderItem={renderItem}
      keyExtractor={(item:any, index:number) => index.toString()}
      numColumns={2} // Adjust this to match your layout (e.g., two columns)
      columnWrapperStyle={styles.columnWrapper} // Optional styling for rows
      contentContainerStyle={{padding:screenPadding}}
      scrollEnabled={false}
    />
</View>
<BR height={20}/>
</>}
    </ScrollView>
    </>
  );
};

export default Invention;

const styles=StyleSheet.create({
  list: {
    width: '100%',
  },
  columnWrapper: {
    justifyContent: 'space-between', // Ensures columns have spacing
  },
})