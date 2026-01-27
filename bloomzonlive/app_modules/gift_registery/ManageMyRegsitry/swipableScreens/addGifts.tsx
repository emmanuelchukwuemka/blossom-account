import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, ScrollView, Text, View } from 'react-native'
import globStyle, { height, screenPadding } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setSwipableTapHeight } from '../../../../redux/slices/giftRegistrySlice'
import { BR } from '../../../../utils/height'
import useProducts from '../../../blozomSearch/Hooks/useProducts'
import Spinner from 'util/custom/Spinner';
import {    Product  as ProductProps} from '../../../app.interface'
import RenderError from '../../../../utils/renderError'
import RegistryTags from '../../components/RegistryTags'
import CustomDropdown from '../../../bloomzontalent/store/filters/FilterCategoryListPaper'
import { WinnersProduct } from '../../../bloomzontalent/productDetails/interface'
import useFetchProductsAndGiftCards from '../../hooks/useFetchProductsAndGiftCards'
import { giftPurchaseProps } from '../../registery.interface'
import Product from '../product'
import { useFocusEffect } from 'expo-router'

export type filterProps="StillNeeded"  | "MostWanted" | "PriceLow_High" | "PriceHigh_Low"| "";
const AddGiftList:React.FC = () => {
    const {currentRegistryData,currentManageRegistryScreenIndex,myShoppingList}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);

    const {loading,products,fetchProducts}=useProducts()
    const [stillWantedLoading,setStillWantedLoading]=useState<boolean>(true)
const dispatch=useDispatch();
const shoppingProducts=useFetchProductsAndGiftCards(myShoppingList);
const [filterName,setFilterName]=useState<filterProps>("");
const [productsData,setProductsData]=useState<(ProductProps | WinnersProduct)[]>([])
const [finished,setFinished]=useState<boolean>(false)
useEffect(()=>{
if(productsData.length==0)setProductsData([...(products as any)]);
else if(productsData.length==myShoppingList.length)setProductsData((prev:any)=>[...prev,...products])
},[products,myShoppingList])
async function getProducts(filter:filterProps){
    try{
        setStillWantedLoading(true)
const products=await shoppingProducts.fetchProducts(myShoppingList);    

    switch (filter) {
        case "StillNeeded":
            setProductsData((prev: ProductProps[]) => {
              // Extract product IDs that are in the shopping list
              const shoppingListIds = myShoppingList.map((e) => e.id);
          
              // Filter products that are in the shopping list but not fully purchased
              const stillNeededProducts = products?.filter((item:any) => {
                if (item.type !== "product") return false; // Only process products
          
                // Get the product from shopping list
                const shoppingItem = myShoppingList.find((e) => e.id == item.data.id);
                if (!shoppingItem) return false;
          
                // Get purchased count for this product
                const purchasedData = currentRegistryData?.giftPurchasedForMe?.filter(
                  (productItem: giftPurchaseProps) => productItem.productId == item.data.id
                ) || [];
          
                const hasEnoughPurchase = purchasedData && purchasedData.length >= Number(shoppingItem.quantity);
                return !hasEnoughPurchase; // Keep only products that still need purchases
              }).map((e:{data:ProductProps})=>e.data);
        //   console.log(stillNeededProducts.length);
              // Remove duplicates from prev
              const prevWithoutDuplicates = prev?.filter((e) => !shoppingListIds.includes(e?.id.toString()));
              // Merge still needed products first, then the rest
              return [...stillNeededProducts, ...prevWithoutDuplicates];
            });
            break;
          
case "MostWanted":
    setProductsData((prev: ProductProps[]) => {
      // Extract wanted product IDs
      const wantedIds = myShoppingList?.filter((e) => e.productOptions?.wanted).map((e) => e.id);
      // Find "Most Wanted" products
      const wantedProducts = products?.filter((e: {type:string,data:ProductProps}) => wantedIds.includes(e?.data?.id.toString())).map((e:any)=>e.data);

  
      // Remove any existing "wanted" products from the previous list
      const prevWithoutWanted = prev?.filter((e) => !wantedIds.includes(e.id));
  
      // Filter new products that should be added (not in the previous list & still needed)
      const filteredProducts = products?.filter((item: {type:string,data:ProductProps}, index: number) => {
        if (item.type !== "product") return false; // Only process products
  
        // Ensure product is not already in the final list
        const isAlreadyAdded = prevWithoutWanted.some((e) => e.id === item.data.id);
        if (isAlreadyAdded) return false;
  
        // Get purchased products for the current item
        const productPurchasedForMeData = currentRegistryData?.giftPurchasedForMe?.filter(
          (productItem: giftPurchaseProps) => Number(productItem.productId) == item.data.id
        ) || [];
  
        // Check if the product has enough purchases
        const hasEnoughPurchase = productPurchasedForMeData && productPurchasedForMeData?.length >= Number(myShoppingList[index]?.quantity || 0) 
  
        return !hasEnoughPurchase; // Keep only products that still need purchases
      }).map((e:any)=>e.data);
// console.log({wantedProducts,filteredProducts})
      // Merge wanted products first, then filtered products, then the previous list
     const finalData=[ ...filteredProducts, ...prevWithoutWanted]?.filter((E:any)=>{
        //removew wanteds
return wantedProducts?.filter((w_p:any)=>E.id==w_p.id).length==0///it does not exist
     })
      return [...wantedProducts,...finalData];
    });
    break;
  
    case "PriceLow_High":
        setProductsData((prev: ProductProps[]) => {
          // Sort products by price (low to high)
          const sortedProducts = [...prev].sort((a, b) => Number(a.price) - Number(b.price));
          return sortedProducts;
        });
        break;
      
      case "PriceHigh_Low":
        setProductsData((prev: ProductProps[]) => {
          // Sort products by price (high to low)
          const sortedProducts = [...prev].sort((a, b) => Number(b.price) - Number(a.price));
          return sortedProducts;
        });
        break;
      
        default:
            console.warn("filter name not recognized");
            break;
}
    }
finally{
    setFinished(true);
    setStillWantedLoading(false)
}
}


useEffect(()=>{
getProducts(filterName);
},[filterName])


const updateHeight=()=>{
    if(loading){
        dispatch(setSwipableTapHeight(height/2))
    }
   else if(currentManageRegistryScreenIndex==2) {
      if(products.length===0){
               dispatch(setSwipableTapHeight(height/2))
           }
           else{
               if(products.length < 4){
                   dispatch(setSwipableTapHeight(400*products.length))
               
               }
   else if(products.length < 6){
       dispatch(setSwipableTapHeight(300*products.length))
   
   }
   else dispatch(setSwipableTapHeight(170*products.length))
           }
   }
}
       useFocusEffect(useCallback(()=>{
        if(currentManageRegistryScreenIndex===2 )updateHeight()
                  },[currentManageRegistryScreenIndex,loading,products]))
                  useEffect(() => {
                   if(currentManageRegistryScreenIndex===2 ) updateHeight()
                  },[currentManageRegistryScreenIndex,loading,products])
                

                 const filterPrecisedName=useMemo(() => {
                    const labels: Record<string, string> = {
                      PriceLow_High: "Price (Low - High)",
                      PriceHigh_Low: "Price (High - Low)",
                      MostWanted: "Most Wanted",
                      StillNeeded: "Still Needed",
                    };
                
                    return labels[filterName] || "Filter";
                  }, [filterName]);

  return (<>
    <View>
{/* <ScrollView keyboardShouldPersistTaps='handled'> */}

<View style={[globStyle.flexItem,globStyle.flexStart,globStyle.alignCenter,{padding:10,gap:10}]}>
<CustomDropdown  dropdownList={[
      {
        selected:filterName==="StillNeeded",
        name:"Still Needed (First)",
        click:()=>{
            setFilterName("StillNeeded")
        }
    },
    {
        selected:filterName=="MostWanted",
        name:"Most wanted",
        click:()=>{
setFilterName("MostWanted")
        }
    },
    {
        selected:filterName=="PriceLow_High",
        name:"Price (low - high)",
        click:()=>{
setFilterName("PriceLow_High")
        }
    },
    {
        selected:filterName=="PriceHigh_Low",
        name:"Price (high to low)",
        click:()=>{
setFilterName("PriceHigh_Low")
        }
    }
]} name={filterPrecisedName}/>
{currentRegistryData?.tags?.[0] &&<RegistryTags/>}
</View>
{!currentRegistryData?.tags?.[0] &&<RegistryTags/>}


{/* <ScrollView horizontal style={{padding:10}}>

<View style={[globStyle.flexItem,globStyle.alignCenter,{
    flexWrap:"wrap",
    gap:10
}]}>
<CategoryButton click={()=>{
    console.log("pressed")
}} name="Still needed"></CategoryButton>
<CategoryButton click={()=>{
    console.log("pressed")
}} name="Most wanted"></CategoryButton>

{shoppingUserType==="me" && currentRegistryData?.showWhatPeopleHavePurchasedForMe && <><CategoryButton click={()=>{
    console.log("pressed")
}} name="Purchased"></CategoryButton>
</>}

</View>
</ScrollView> */}


<View style={{backgroundColor:Colors.white}}>

<BR height={10}/>
{/* <Text style={{textAlign:"center",fontWeight:"bold",fontSize:16}}>Add Gifts</Text>
        <BR height={10}/> */}
{productsData.length===0 && products.length==0 && !loading && <View>
    <RenderError text="No product found please try searching other products" title='No Data found' retryButton={()=>{
        fetchProducts()
    }} retryButtonText='Keep Searching'/>
    </View>}
        {((loading && products.length==0)|| (shoppingProducts?.loading && stillWantedLoading )) && <View style={[globStyle.flexItem,globStyle.justifyCenter,{padding:30}]}><Spinner size={35}/></View>}


        {/* <View style={[globStyle.flexItem,   {
        padding: 5,
        gap: 5,
        flexWrap: "wrap",
        flexDirection: "row",
        justifyContent: "flex-start" 
      }]}>
        {productsData.map((e,i)=>{
return <Product key={i} product={e as any}/>
        })}
</View>*/}


<FlatList
      keyboardShouldPersistTaps="always"
      data={productsData}
      numColumns={2} // Display 2 items per row
      keyExtractor={(item, index) => item.id?.toString() + index.toString() + Date.now().toString()}
      contentContainerStyle={{ padding: 10 }} // Padding around the entire list
      columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }} // Gap between rows
    ListFooterComponent={()=><BR height={160}/>}
      renderItem={({ item }) => <Product product={item as any} />}
    />

</View> 

      <BR height={100}/>
{/* </ScrollView> */}
</View>
      </>
    
  )
}

export default AddGiftList