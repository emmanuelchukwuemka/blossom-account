import React, { useMemo } from 'react'
import { Image, ScrollView, Text, View } from 'react-native'
import globStyle, { screenPadding, width } from '../../../glob/style'
import RegistryMenu from '../Create-Registry/menu'
import { Colors } from '../../../constants/Colors'
import TopPresenterAbleToChangeBackground from '../Create-Registry/topPresenterAbleToChangeBackground'
import { useSelector } from 'react-redux'
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice'
import { parse } from '../../../logics/date'
import DisplayTitleAndDate from '../ManageMyRegsitry/DisplayTitleAndDate'
import ShareMoreDetails from '../ManageMyRegsitry/ShareMoreDetails'
import { BR } from '../../../utils/height'
import UserNameAndAddressTop from '../ManageMyRegsitry/userNameAndAddressTop'
import CategoryButton from '../../bloomzontalent/store/filters/categoryButton'
import Product from '../ManageMyRegsitry/product'
import useProducts from '../../blozomSearch/Hooks/useProducts'
import Spinner from 'util/custom/Spinner';
import { GeneralAdsStore, Product  as ProductProps} from '../../app.interface'
import MyButton from '../../../utils/button'
import { formatToDollars } from '../../../logics/format'
import useEndpointData from '../../blozomSearch/Hooks/useEndpointData'
import { SponsoredText } from '../../bloomzontalent/store/components/sponsoredText'
import AdsWithVideo from '../../bloomzontalent/store/components/adsWithVideo'
import FilterCategoryList from '../../bloomzontalent/store/filters/filterCategoryList'
import ShareGiftIdeasCard from '../components/ShareGiftIdeasCard'

const KidGiftGuides:React.FC = () => {
    const {currentRegistryData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);

    const {loading,products}=useProducts()
     const categoriesSizes=useMemo(()=>{
 return [
    {
      "name": "0 - 2 Years",
      "id": 0,
      "image": "https://res.cloudinary.com/dms52tipw/image/upload/v1739180877/Kid_1_xn1giu.png",
      "click": ()=>{    }
    },
    {
      "name": "3 - 4 Years",
      "id": 1,
      "image": "https://res.cloudinary.com/dms52tipw/image/upload/v1739180878/Kid_2_h5tyfg.png",
      "click": ()=>{    }
    },
    {
      "name": "5 - 6 Years",
      "id": 2,
      "image": "https://res.cloudinary.com/dms52tipw/image/upload/v1739180881/Kid_3_srf81b.png",
      "click": ()=>{    }
    }
  ]
  
     },[])


   const  moreCategories=useMemo(()=>{
        return [
            {
              "name": "Art & Crafts",
              "id": 0,
              "image": "https://res.cloudinary.com/dms52tipw/image/upload/v1739180882/Arts_Crafts_xaktjt.png",
              "click": ()=>{    }
            },
            {
              "name": "Building Toys Block",
              "id": 1,
              "image": "https://res.cloudinary.com/dms52tipw/image/upload/v1739180882/Building_Toys_Blocks_lu0a5f.png",
              "click": ()=>{    }
            },
            {
              "name": "Dolls & Plush",
              "id": 2,
              "image": "https://res.cloudinary.com/dms52tipw/image/upload/v1739180884/Dolls_Plush_dppvpp.png",
              "click": ()=>{    }
            }
          ]
          
            },[])



            const  brands=useMemo(()=>{
                return ["Apple","Bix","Bunch O Ballon"].map((e,i:number)=> (
                    {
                        name:e ,
                        id:i,
                        image:"https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png",
                        click:()=>{
                console.log("fetch",e);
                        }
                    }
                ));
                    },[])



                    const ads=useEndpointData("/Ads");//get this very endpoint and return the data

                   
                    const AdsVideosList=(ads.data||[]).filter((e:GeneralAdsStore | any)=>e.type=="video")

  return (<>
    <View>
<View style={[globStyle.flexItem,globStyle.flexBetween,{
    padding:screenPadding,
    backgroundColor:Colors.white
}]}>
    <Text style={{fontWeight:"800",color:Colors.color2}}>Registry & Gifting</Text>
   <RegistryMenu/>
</View>
<ScrollView keyboardShouldPersistTaps='handled'>




<View style={{backgroundColor:Colors.white}}>

<BR height={10}/>
<View style={{width:"100%"}}>
<Text style={{textAlign:"center",fontWeight:"bold",fontSize:19}}>Kids Gift Guide</Text>
</View>

        <BR height={10}/>
        <Image style={{width:'100%',height:100}} source={{uri:"https://res.cloudinary.com/dms52tipw/image/upload/v1739180898/Tansformers_Cover_gixks0.png"}}/>
        <Text style={{textAlign:"center",padding:10}}>Transformers</Text>
        <BR height={20}/>
        
        <Text style={{textAlign:"left",fontWeight:"bold",fontSize:19,paddingHorizontal:10}}>Shop by age</Text>
<ScrollView horizontal  style={{padding:10}}>
    <View style={{
        gap:10,
        display:'flex',
        flexDirection:"row"
    }}>
{categoriesSizes.map((e,i:number)=>{
    return <View key={i+""+Date.now()} style={{borderRadius:4,width:(width/3)-13,height:(width/3)+20}}>
        <View style={[{backgroundColor:"rgb(236, 221, 200)",width:"100%",padding:5,borderRadius:5,height:(width/3)},globStyle.flexItem,globStyle.flexCenter]}>
        <Image source={{uri:e?.image||""}} style={{width:70,height:80,borderRadius:10}}/>
</View>
        <Text style={{textAlign:"center",color:Colors.gray}}>{e.name}</Text>
        </View>
})}
</View>
</ScrollView>
<View style={{backgroundColor:Colors.lighterGray,height:10}}></View>
        <BR height={5}/>

        <Text style={{textAlign:"left",padding:10,fontWeight:"bold"}}>Action Figures and Play Vehicles</Text>
        <Image style={{width:'100%',height:180}} source={{uri:"https://res.cloudinary.com/dms52tipw/image/upload/v1739180881/Action_Figures_and_Play_Vehicles_hhoau3.png"}}/>


        <BR height={10}/>
        <Text style={{textAlign:"left",padding:10,fontWeight:"bold"}}>Bloomzon Exclusive</Text>
        <Image style={{width:'100%',height:180}} source={{uri:"https://res.cloudinary.com/dms52tipw/image/upload/v1739180880/Bloomzon_Exclusive_ks6swl.png"}}/>
        <BR height={10}/>
        <Text style={{textAlign:"left",padding:10,fontWeight:"bold"}}>Preschool</Text>
        <Image style={{width:'100%',height:180}} source={{uri:"https://res.cloudinary.com/dms52tipw/image/upload/v1739180883/Preschool_wg9mzt.png"}}/>
        
        <BR height={10}/>
        <Text style={{textAlign:"left",padding:10,fontWeight:"bold"}}>STEP  & Learning</Text>
        <Image style={{width:'100%',height:180}} source={{uri:"https://res.cloudinary.com/dms52tipw/image/upload/v1739180885/STEM_Learning_hzudro.png"}}/>
        
        
    
        <BR height={10}/>
        <Text style={{textAlign:"left",padding:10,fontWeight:"bold"}}>Shop more categories</Text>
        <ScrollView horizontal  style={{padding:10}}>
    <View style={{
        gap:10,
        display:'flex',
        flexDirection:"row"
    }}>
{moreCategories.map((e,i:number)=>{
    return <View key={i+""+Date.now()} style={{borderRadius:4,width:(width/3)-10,height:140}}>
        <View style={[{backgroundColor:"rgba(178, 243, 240, 0.64)",width:"100%",padding:5,borderRadius:5,height:110},globStyle.flexItem,globStyle.flexCenter]}>
        <Image source={{uri:e?.image||""}} style={{width:70,height:80,borderRadius:10}}/>
</View>
        <Text style={{textAlign:"center",color:Colors.gray}}>{e.name}</Text>
        </View>
})}
</View>
</ScrollView>

<BR height={10}/>
        <Text style={{textAlign:"left",padding:10,fontWeight:"bold"}}>Shop by price</Text>
<View style={[{padding:10},globStyle.flexItem,globStyle.flexBetween,{gap:10,flexWrap:"wrap"}]}>
    {[20,30,50,100].map((e:number,i:number)=>(<MyButton key={i} style={{backgroundColor:Colors.color2,width:"48%"}}><Text style={{fontWeight:"bold",color:Colors.white}}>Under {formatToDollars(e)}</Text></MyButton>))}
</View>
<BR height={10}/>
<Text style={{textAlign:"left",padding:10,fontWeight:"bold"}}>Shop by brand</Text>
        <ScrollView horizontal  style={{padding:10}}>
    <View style={{
        gap:10,
        display:'flex',
        flexDirection:"row"
    }}>
{brands.map((e,i:number)=>{
    return <View key={i+""+Date.now()} style={{borderRadius:4,width:(width/3)-10,height:140}}>
        <View style={[{backgroundColor:"rgb(236, 221, 200)",width:"100%",padding:5,borderRadius:5,height:110},globStyle.flexItem,globStyle.flexCenter]}>
        <Image source={{uri:e?.image||""}} style={{width:70,height:80,borderRadius:10}}/>
</View>
        <Text style={{textAlign:"center",color:Colors.gray}}>{e.name}</Text>
        </View>
})}
</View>
</ScrollView>



<BR height={10}/>
<View style={[{padding:10,gap:5},globStyle.flexItem,globStyle.alignCenter]}>
<FilterCategoryList  name="Price" style={{borderRadius:5,borderWidth:2,borderColor:Colors.lightGray,color:Colors.yellow}} text_style={{color:Colors.yellow}} dropdownList={[
    {
        name:"$100",
        click:()=>{
            console.log("....$100")
        }
    },
    {
        name:"$200",
        click:()=>{
            console.log("....$200")
        }
    },
    {
        name:"$300",
        click:()=>{
            console.log("....$300")
        }
    },
]}/>
<CategoryButton text_style={{
    color:Colors.yellow
}}  style={{borderRadius:5,borderWidth:2,borderColor:Colors.lightGray,color:Colors.yellow}} click={()=>{
    console.log("show details")
}} name='Deals'/>
</View>
<BR height={10}/>


{AdsVideosList?.[0] && <AdsWithVideo VideoAds={AdsVideosList[0]}/>}

       <View style={{padding:10}}> <SponsoredText  productId="" text='Bloomzon Influencer' /></View>


<BR height={10}/>
        {loading ? <View style={[globStyle.flexItem,globStyle.justifyCenter,{padding:30}]}><Spinner size={35}/></View>:<View style={[globStyle.flexItem,globStyle.flexAround,{padding:5,gap:5,flexWrap:'wrap'}]}>
        {products.slice(0,4).map((e,i)=>{
return <Product product={e as any} key={i+Date.now()}/>
        })}
</View>}


<ShareGiftIdeasCard/>



{ (products||[]).slice(4,products.length).length>0 && <View style={[globStyle.flexItem,globStyle.flexAround,{padding:5,gap:5,flexWrap:'wrap'}]}>
        {products.slice(4,products.length).map((e,i:number)=>{
return <Product product={e as any} key={i+""+Date.now()}/>
        })}
</View>}


      </View>
      <BR height={100}/>
</ScrollView>
</View>
      </>
    
  )
}

export default KidGiftGuides