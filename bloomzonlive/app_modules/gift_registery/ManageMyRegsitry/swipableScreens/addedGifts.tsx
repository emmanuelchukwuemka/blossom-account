import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Alert, FlatList, ScrollView, Text, View } from 'react-native'
import globStyle, { height, screenPadding } from '../../../../glob/style'
import RegistryMenu from '../../Create-Registry/menu'
import { Colors } from '../../../../constants/Colors'
import TopPresenterAbleToChangeBackground from '../../Create-Registry/topPresenterAbleToChangeBackground'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentManageRegistryScreenIndex, setSwipableTapHeight } from '../../../../redux/slices/giftRegistrySlice'
import { getErrorMessage, parse } from '../../../../logics/date'
import DisplayTitleAndDate from '../../ManageMyRegsitry/DisplayTitleAndDate'
import ShareMoreDetails from '../../ManageMyRegsitry/ShareMoreDetails'
import { BR } from '../../../../utils/height'
import UserNameAndAddressTop from '../../ManageMyRegsitry/userNameAndAddressTop'
import CategoryButton from '../../../bloomzontalent/store/filters/categoryButton'
import Product from '../../ManageMyRegsitry/product'
import useProducts from '../../../blozomSearch/Hooks/useProducts'
import { Spinner, useToast } from 'native-base'
import { Product  as ProductProps} from '../../../app.interface'
import { WinnersProduct } from '../../../bloomzontalent/productDetails/interface'
import { api } from '../../../../configs/api'
import MyButton from '../../../../utils/button'
import RenderError from '../../../../utils/renderError'
import GiftCardFundItems from '../giftcard'
import { giftCardFundsProps, giftPurchaseProps } from '../../registery.interface'
import useUser from '../../../blozomSearch/Hooks/useUser'
import { myShoppingList } from '../EditRegistryItem'
import { setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice'
import useFetchProductsAndGiftCards from '../../hooks/useFetchProductsAndGiftCards'
import { filterProps } from './addGifts'
import CustomDropdown from '../../../bloomzontalent/store/filters/FilterCategoryListPaper'
import { useFocusEffect } from 'expo-router'

export interface productOptions{
    comment:string,
    wanted:boolean
}
const AddedGifts = () => {
  
    const {myShoppingList,currentManageRegistryScreenIndex,currentRegistryData,shoppingUserType,guestShoppingList}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
const {user}=useUser();

    const [loading,setLoading]=useState<boolean>(true);
    const [error,setError]=useState<string>("");
    const [products,setProducts]=useState<(ProductProps | WinnersProduct)[]>([])
    const [giftCards,setGiftCards]=useState<(ProductProps | WinnersProduct)[]>([])
const dispatch=useDispatch();
const getProducts=async (myShoppingList:myShoppingList[])=>{
    if((shoppingUserType=="me"? myShoppingList:guestShoppingList).length==0)return setLoading(false);
    try{
        setLoading(true)
const res=await api.get(`/registry-app/ProductsOfIds/?ids=${JSON.stringify((shoppingUserType=="me"? myShoppingList:guestShoppingList).filter((E)=>E.type==="product"))}`)
const giftCardsListIds=(shoppingUserType=="me"? myShoppingList:guestShoppingList).filter((E)=>E.type==="giftCard")
const giftcard_res=await api.get(`/registry-app/ProductsOfIds/?ids=${JSON.stringify(giftCardsListIds)}`);

// console.log(giftcard_res?.data);
if(giftcard_res?.data?.results){
    setGiftCards(giftcard_res?.data?.results)
}
if(res.data.results)setProducts(res.data.results);
setLoading(false)

    }
    catch(error:any){
        setError(getErrorMessage(error))
    }
    finally{
        setLoading(false)
    }
}
//products filter login should have be in hook but its here





//new update starts here 
const shoppingProducts=useFetchProductsAndGiftCards(myShoppingList);//the once registrant added
const [filterName,setFilterName]=useState<filterProps>("");
const [productsData,setProductsData]=useState<(ProductProps | WinnersProduct)[]>([])
    const [stillWantedLoading,setStillWantedLoading]=useState<boolean>(true)

useEffect(()=>{
if(productsData.length==0)setProductsData([...products]);
else if(productsData.length==myShoppingList.length)setProductsData((prev:any)=>[...prev,...products])
},[products,myShoppingList])
async function getProductsFromFilter(filter:filterProps){
    try{
        // setLoading(true)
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
            setProductsData([...products.map((e:any)=>e.data)])
            break;
}
    }
finally{
    setStillWantedLoading(false)
}
}


useEffect(()=>{
getProductsFromFilter(filterName);
},[filterName])




  const filterPrecisedName=useMemo(() => {
                    const labels: Record<string, string> = {
                      PriceLow_High: "Price (Low - High)",
                      PriceHigh_Low: "Price (High - Low)",
                      MostWanted: "Most Wanted",
                      StillNeeded: "Still Needed",
                    };
                
                    return labels[filterName] || "Filter";
                  }, [filterName]);




//end product filters


useEffect(()=>{
    if(arrangeData.length !==myShoppingList.length)getProducts(myShoppingList);
    else{
        setLoading(false)
    }
    },[myShoppingList])

const updateHeight=()=>{
    if(loading){
        dispatch(setSwipableTapHeight(height/2))
    }
   else if(currentManageRegistryScreenIndex==5) {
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
        if(currentManageRegistryScreenIndex===5) updateHeight()
                  },[currentManageRegistryScreenIndex,loading,products]))
                  useEffect(() => {
                  if(currentManageRegistryScreenIndex===5)  updateHeight()
                  },[currentManageRegistryScreenIndex,loading,products])
    
    
                  const [activeTap,setActiveTap]=useState<"all" | "wanted">("all")


                  
const arrangeData=useMemo(()=>{
    const data= (shoppingUserType=="me"? myShoppingList:guestShoppingList).map((e)=>{
    const checkGiftCard=giftCards.filter((_)=>e?.id.toString()===_.id.toString())?.[0];
    if(checkGiftCard)return {"_t":"giftcard",...checkGiftCard};
    const checkProducts=products.filter((_)=>e?.id.toString()===_.id.toString())?.[0];
    if(checkProducts)return {"_t":"product",...checkProducts};
    return null
    }).filter((e)=>e!=null);
    if (activeTap === "wanted") {
        return data.sort((a: any, b: any) => b?.most_wanted - a?.most_wanted);
    }
    
    return data;

    },[myShoppingList,products,giftCards,activeTap]);

const toast=useToast();
    const SaveChanges=async ()=>{
try{
    setSaving(true);
    if(shoppingUserType=="me"){
const res=await api.post("/registry/buyforme/",{
    registryId:currentRegistryData?.id, ownerId:user?.id, list:JSON.stringify(myShoppingList)
})
console.log(res.data);
toast.show({title:res.data?.message||"Operation successful"});
Alert.alert("Success",res.data?.message||"Operation successful");

    }
    else{
        dispatch(setBottomSheetComponent('collect-card-details'))
        dispatch(setBottomSheet(true));
        setSaved(true);
    }
}
catch(err:any){
Alert.alert("Error",getErrorMessage(err))
}
finally{
    setSaving(false)
}
    }

    const [saving,setSaving]=useState<boolean>(false);
    const [saved,setSaved]=useState<boolean>(false);
    useEffect(()=>{
setSaved(false);
    },[myShoppingList])
return (<>

{/* <ScrollView keyboardShouldPersistTaps='handled'> */}


<View style={{backgroundColor:Colors.white}}>

<View style={[globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter,{padding:10,gap:10}]}>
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

{/* {<MyButton onPress={()=>{
    console.log("clicked...");
    dispatch(setCurrentManageRegistryScreenIndex(2))
}} style={{
    borderRadius:10,
    backgroundColor:Colors.yellow,
    
}}>
    <Text style={{color:Colors.white}}>Add More Gifts</Text>
</MyButton>} */}

</View>
<BR height={10}/>


{error&&!loading && products.length && giftCards.length==0 &&<View   style={{padding:10}}><RenderError 
retryButton={()=>getProducts(myShoppingList)} title="Something went wrong" text={error}/></View>}

{!error&&!loading && products.length==0 && giftCards.length===0 && <View style={{padding:10}}><RenderError title="No data found" text={"Product you added will appear here"}/></View>}


        {(loading || stillWantedLoading) && <View style={[globStyle.flexItem,globStyle.justifyCenter,{padding:30}]}><Spinner size={35}/></View>}
        <FlatList
      data={productsData as ProductProps[]}
      numColumns={2} // Display 2 items per row
      keyExtractor={(item, index) => item.id?.toString() + index.toString()+""+Date.now()}
      contentContainerStyle={{ padding: 10 }} // Padding around the entire list
      columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }} // Gap between row
      scrollEnabled={false}
    ListFooterComponent={()=><BR height={60}/>}
      renderItem={({ item }:{item:any}) => item ? item._t=='giftcard' ? <GiftCardFundItems key={Date.now()} giftcardfund={item}/>:<Product product={item as any} key={Date.now()}/>:<></>}
    />
    <BR height={20}/>
    <View style={{padding:screenPadding}}>
        {shoppingUserType=="me"? <MyButton onPress={SaveChanges} style={{width:"100%",backgroundColor:saved ? Colors.gray:Colors?.yellow}}>
            <Text style={{color:Colors.white,fontWeight:"bold"}}>{saving ?<>Saving <Spinner  color={Colors.white} size={15}/></>:saved ? "Changes Saved":"Save List"}</Text>
        </MyButton>:<MyButton onPress={SaveChanges} style={{width:"100%",backgroundColor:saved||saving ? Colors.gray:Colors?.yellow}}>
            <Text style={{color:Colors.white,fontWeight:"bold"}}>{saving ?<>Processing <Spinner  color={Colors.white} size={15}/></>:saved ? "Order sent":"Submit Order"}</Text>
        </MyButton>}
    </View>
      <BR height={100}/>
{/* </ScrollView> */}
</View>
      </>
    
  )
  
}

export default AddedGifts