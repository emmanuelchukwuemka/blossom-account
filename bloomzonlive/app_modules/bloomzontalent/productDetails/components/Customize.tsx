import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { api } from '../../../../configs/api';
import { bloomzon_seller_store, productColors, ProductPiecesPrices, ShippingCompanies, WinnersProduct } from '../interface';
import { Alert, Image, ImageBackground, Platform, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native';
import { formatSellerStoreData, getNumOfDatesFromNow } from '../../logicFuncs';
import globStyle, { screenPadding, width } from '../../../../glob/style';
import { Feather } from '@expo/vector-icons';
import { formatToDollars } from '../../../../logics/format';
import { Colors } from '../../../../constants/Colors';
import { selectColor } from './colorProduct';
import GroupButton from '../../store/filters/groupButtons';
import Height, { BR } from '../../../../utils/height';
import CategoryButton from '../../store/filters/categoryButton';
import AddReduceNum from '../../../../utils/AddReduceNum';
import { useDispatch, useSelector } from 'react-redux';
import { blozomSearchState, setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice';
import useUser from '../../../blozomSearch/Hooks/useUser';
import GroupButton2 from '../../store/filters/groupButtons2';
import CustomizedItemWithLogo, { CustomizedItemWithChange } from './customized-sub-component/CustomizeditemWithLogo';
import MyButton from '../../../../utils/button';
import { bloomzonTalentState, setMaterialType } from '../../../../redux/slices/bloomzonTalentSlice';
import FilterCategoryList from '../../store/filters/FilterCategoryListPaper';
import useProductPieces from '../../hooks/useProductPieces';
import { truncateString } from '../../../../logics/date';
import SheetIos from '../../../blozomSearch/CountryProductsView/SheetIos';
import MaterialsList from './customized-sub-component/MaterialsList';
import CustomizationMaterialsList from './CustomizationMaterialsList';
import { router, useFocusEffect } from 'expo-router';
import { ScrollView } from 'react-native';
import Spinner from 'util/custom/Spinner';
import { Divider } from 'react-native-elements';

export interface materialsProps{
percentage:number,
name:string
}

export interface Customization{
  productId:string | number,
  productSize:{
    name: string,
    left: number,
  } | null,
  style:"Singular" | "Slim" | "OverSized",
  materials:materialsProps[],
  title:string,
  id:number,
  productColor:productColors | null
}


const Customize:React.FC= ({

}) => {
  const dispatch=useDispatch();
      const [product,setProduct]=useState<WinnersProduct>();
        const [store, setStore] = useState<bloomzon_seller_store>();
        const stateProps=useSelector((root:{bloomzonTalent:bloomzonTalentState})=>root.bloomzonTalent  )
        const {selectedShippingCompanies,productQuantity,materialType}=stateProps
        const [currentMaterial,setCurrentMaterial]=useState<materialsProps>({
          name:"None",
          percentage:10
        })
        const [currentMaterialEditIndex,setCurrentMaterialEditIndex]=useState<number|boolean>(false);
    const [loading,setLoading]=useState<boolean>(true);
    const [CurrentCustomization,setCurrentCustomization]=useState<Customization>({
      title:"",
      productId:product?.id||"",
      productSize:{
        name: "",
        left: 0,
      },
      style:"Singular",
      materials:[],
      id:Date.now(),
      productColor:null
    });
    const [customizations,setCustomizations]=useState<Customization[]>([])
useEffect(()=>{
if(materialType)setCurrentMaterial({...currentMaterial,name:materialType})
},[materialType]);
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
        Alert.alert("Error","can't find product you are looking for",undefined,{
          onDismiss:()=>router.back()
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
      } catch (err: any) {
        console.log(err.response);
        Alert.alert(err.message);
      } finally {
        console.log("finished getting products")
        setLoading(false);
      }
    },[])

      const [availability, setAvailability] = useState<
        { name: string; left: number }[]
      >([]);
  useEffect(()=>{
    setAvailability([
  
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
    ])
  },[product])
  

     const [isFocused, setIsFocused] = useState<boolean>(false);
      useFocusEffect(
        useCallback(() => {
          // Runs when the screen is focused
          fetchProductAndStore();
          setIsFocused(true);
    
          return () => {
            setIsFocused(false);
          };
        }, [])
      );
    //   useEffect(() => {
    //     if (isFocused) {
    //     }
    //     // console.log({isFocused});
    //   }, [isFocused]);
    
    

const sizes=useMemo(()=>["Singular","Slim","OverSized"],[])
const [productStyle,setProductStyle]=useState<"Singular"|"Slim"|"OverSized">("Singular");

const {user}=useUser();
const { deliverTo } = useSelector(
  (root: { blozomSearch: blozomSearchState }) => root.blozomSearch
);
const productPieces=useProductPieces(product?.id?.toString()||"");
const [selectedColor,setSelectedColor]=useState<productColors>();
const [isEditing,setIsEditing]=useState<boolean>(false);
useEffect(() => {
 if(product?.productColors)setSelectedColor(product?.productColors[0])
  if(product?.title)setCurrentCustomization({...CurrentCustomization,title:product.title})
}, [product]);
useEffect(() => {
  setCurrentCustomization({...CurrentCustomization,style:productStyle})
}, [productStyle]);
useEffect(() => {
 if(selectedColor) setCurrentCustomization({...CurrentCustomization,productColor:selectedColor})
}, [selectedColor]);
// console.log(CurrentCustomization,productPieces.data);
let total=0;
customizations.forEach((e)=>{
  total+=(e?.productColor?.price||0)
})

const getTotalFromPieces=(productPieces:ProductPiecesPrices[])=>{
let productPrice=0;
let index=0;
const q=productQuantity||0
while(productPieces?.[index] && q>= Number(productPieces?.[index].name.split(" ")[0]||0) ){
productPrice=productPieces?.[index].price;
  index++
}

let total=0;
for(let i =0;i<=q;i++){
  total+=productPrice
}
console.log(total)
return total
}

const [submitStatus,setSubmitStatus]=useState<"Submitted" | boolean>(false)
const submit=async ()=>{
  setSubmitStatus(true)
  setTimeout(()=>{
    setCurrentCustomization({
      title:product?.title||"",
      productId:product?.id||"",
      productSize:{
        name: "",
        left: 0,
      },
      style:"Singular",
      materials:[],
      // materialType:"Cartons",
      id:Date.now(),
      productColor:null
    })
    setCustomizations([]);
    setSubmitStatus("Submitted")
  })
}


// useEffect(()=>{
// console.log({currentMaterialEditIndex})
// },[currentMaterialEditIndex])
if(!total && selectedColor)total=selectedColor.price
if(!product ||  !store || loading)return <View style={[globStyle.flexCenter,globStyle.flexItem,{flex:1,backgroundColor:Colors.white}]}><Spinner size={"28px"} color={Colors.color2}/></View>
  return (<>
<ScrollView style={[{padding:screenPadding,backgroundColor:Colors.white}]}>

<View style={[globStyle.flexItem,globStyle.flexStart,globStyle.flexGap10,globStyle.alignCenter]}>
    <ImageBackground style={styles.image} source={{uri:selectedColor?.imageUrl}} imageStyle={[styles.image,{borderRadius:stateProps.productStyle=='rounded'?25: 10}]}>
<View style={[globStyle.imageCircle30,styles.imgButton]}>
    <Feather color={Colors.white} size={14} name="zoom-in"/>
</View>
        </ImageBackground>
        <View style={{width:"80%"}}>
          <Text style={{fontWeight:"500",fontSize:18,paddingBottom:10,paddingLeft:12}}>{product?.title||"no product found"}</Text>
<ScrollView style={{width:"100%"}} horizontal>
{productPieces.data.map((e:ProductPiecesPrices,i:number)=>(<View key={i+Date.now()} style={{marginLeft:10}}>
    <Text style={[styles.piecesTextBig]}>${e.price}</Text>
    <Text style={[styles.piecesTextSmall]}>{truncateString(e.name,16)} </Text>
</View>))}
</ScrollView>
</View>

</View>
<BR height={10}/>
{/* display colors */}
<View >
<BR height={10}/>

    <Text  style={[globStyle.textBold]}>Colors ({product?.productColors?.length})</Text>
    <BR height={10}/>
    <ScrollView horizontal>

    <View  style={[globStyle.flexItem,globStyle.flexStart,globStyle.flexGap10]}>
        
        {product?.productColors.map((e,i)=>(<TouchableOpacity onPress={()=>{
          setSelectedColor(e);
        }} key={i} style={{
backgroundColor:selectedColor?.color==e.color ? selectColor: Colors.white,
borderRadius:stateProps.productStyle=="rounded"?30: 4,
borderColor:Colors.lightGray,
borderWidth:1
        }}>
<ImageBackground style={[styles.image,{borderRadius:stateProps.productStyle=="rounded"?30: 4, borderBottomLeftRadius:0,borderBottomRightRadius:0}]} source={{uri:e.imageUrl}} imageStyle={[styles.image,{borderRadius:10},styles.imageSelected,{borderRadius:stateProps.productStyle=="rounded"?30: 4,borderBottomLeftRadius:0,borderBottomRightRadius:0}]}>
<View style={[globStyle.imageCircle30,styles.imgButton]}>
    <Feather color={Colors.white} size={14} name="zoom-in"/>
</View>
        </ImageBackground>
        <Text style={{padding:16}}>{e.colorName}</Text>
        </TouchableOpacity>))}


    </View>
    </ScrollView>

<BR height={10}/>

</View>




<Height height={15}/>




<BR height={15}/>
        <Text  style={[globStyle.textBold]}>Styles (3)</Text>
        <BR height={5}/>

        <View style={[{ gap: 10, alignItems: "center" }, globStyle.flexItem]}>
          {sizes.map((e:string,i:number)=><CategoryButton key={i+Date.now()}
            style={[
                 CurrentCustomization.style ===e
                ? { borderColor: Colors.red, borderWidth: 1, color: Colors.red,backgroundColor:selectColor }
                : {},
              { borderRadius: stateProps.productStyle=='rounded'? 30:8, padding: 10 },
            ]}
            name={e}
            click={() => {
            setProductStyle(e as "Slim");
            }}
          />)}

        </View>

<BR height={15}/>

<Text  style={[globStyle.textBold]}>Size ({Object.values(availability)?.length})</Text>
<BR height={5}/>
<ScrollView style={{ width: "100%" }} horizontal>
          <View style={[globStyle.flexItem, globStyle.flexGap5]}>
            {availability.map((e:any, i) => {
              e.selected=CurrentCustomization.productSize?.left==e.left && CurrentCustomization.productSize?.left==e.left;
              return (
                <View key={i} style={{ width: 100 }}>
                  <GroupButton2
                  buttonStyle={e.selected?{
                    borderColor:Colors.yellow,
                    borderWidth:1,
                    backgroundColor:selectedColor
                  }:{}}
                    buttons={[
                      {
                        name: e.name,
                        selected: true,
                        click: () => {

                          setCurrentCustomization({...CurrentCustomization,productSize:e});
                        },
                      },
                      {
                        name: e.left + " Left",
                        click: () => {
                          setCurrentCustomization({...CurrentCustomization,productSize:e});
                        },
                      },
                    ]}
                  />
                </View>
              );
            })}
          </View>
        </ScrollView>

        <BR height={15}/>
       
<CustomizationMaterialsList
// materials={CurrentCustomization.materials}
{...{ 
   
  setCurrentMaterialEditIndex, 
  setCurrentMaterial, 
  setCurrentCustomization, 
  CurrentCustomization, 
  stateProps,
  currentMaterial,
  currentMaterialEditIndex,
  product,
  setCustomizations,
  isEditing,
  setIsEditing
}}
/>
        <Divider/>

        <BR height={20}/>
        <View style={[globStyle.flexItem,globStyle.flexBetween]}>
          <Text style={[globStyle.textBold]}>Customization</Text>
          
          {customizations?.length > 0 && <TouchableOpacity  onPress={()=>{
            setCustomizations([])
          }} style={{backgroundColor:Colors.lighterGray,padding:8,borderRadius:5}}><Text style={{fontWeight:"800",color:Colors.red}}>Remove All</Text></TouchableOpacity>}
</View>
<BR height={10}/>

<BR height={10}/>
        <Text>Customization prices will be negotiated with the supplier offer when you submit your order</Text>
        <BR height={10}/>

{customizations.map((e:Customization,i:number)=>{
  return (<>
  <CustomizedItemWithLogo onDelete={()=>{
setCustomizations((prev)=>prev.filter((_,index)=>i!==index))
  }} onEdit={()=>{
    setIsEditing(true)
    setCurrentCustomization(e);
  }} key={i} name={e.title} subName={`${e.style} | (${e.materials.map((e)=>e.name+" ")}) | (size:${e.productSize?.name}) ${formatToDollars(e.productColor?.price||0)}`} onChecked={(check)=>{
  console.log(check)
}}/><BR height={10}/></>)
})}
<BR height={15}/>

        
        <View style={[globStyle.flexItem,{gap:10}]}>
          <Feather size={18} name="map-pin" />
          <Text style={{color:Colors.black,fontWeight:"bold",maxWidth:"90%"}}>
            Deliver to {user?.first_name || ""} - {deliverTo?.country?.name}{" "}
          <TouchableHighlight  onPress={()=>{
            console.log("should open deliver selection")
dispatch(setBottomSheetComponent("deliver-to"))
dispatch(setBottomSheet(true));
          }}><Text style={{textDecorationLine:"underline"}}> {deliverTo?.zipCode||"00000"}</Text></TouchableHighlight>
          </Text>
        </View>
        <BR height={20}/>
       {selectedShippingCompanies ?  <CustomizedItemWithChange onChangeClick={()=>{
        dispatch(setBottomSheetComponent("select-shipping"));
        dispatch(setBottomSheet(true));
        }} name={selectedShippingCompanies?.name||""} subName={`Shipping delivery fee :${formatToDollars(selectedShippingCompanies?.shippingFee||0)} for 1 piece \n Estimate delivery date : ${getNumOfDatesFromNow(selectedShippingCompanies?.deliveryInDays||0)}`}/>: <CustomizedItemWithChange onChangeClick={()=>{
        dispatch(setBottomSheetComponent("select-shipping"));
        dispatch(setBottomSheet(true));
        }} name={"Select Shipping Company"} buttonText="Choose" subName={`Please select shipping company`}/>}

        <BR height={20}/>
        <View style={[globStyle.flexItem,globStyle.flexBetween]}>
          <Text>Sub total</Text>

          <Text style={{fontWeight:"bold"}}>{formatToDollars(productPieces?.data.length>0?(getTotalFromPieces(productPieces.data)||total):total)}</Text>
        </View>
        <BR height={10}/>
        <BR height={20}/>
        <BR height={20}/>
       
        <BR height={50}/>

</ScrollView>

<View style={{
  width:"100%",
  position:"absolute",
  left:0,
  bottom:0,
  padding:10
}}>
<MyButton onPress={submit} style={{backgroundColor:submitStatus=="Submitted"? Colors.color2:Colors.yellow,width:"100%",
    borderRadius:stateProps.productStyle=='rounded' ? 40:10

        }}>{submitStatus==true ? <><Spinner size={"10px"} color="white"/></>:
        submitStatus=='Submitted' ? <Text style={{color:'white',fontWeight:"bold"}}>Order Submitted <Feather name="check-circle"/></Text>
        :
         <Text style={{color:'white',fontWeight:"bold"}}>Start Order</Text>
        }</MyButton>
        <BR height={10}/>
        </View>
{Platform.OS=='ios' && <SheetIos/>} 

</>
  )
}

export default Customize


const styles=StyleSheet.create({

    image:{
        width:80,
        height:80,
        borderRadius:5,
        position:"relative",
    },
    piecesTextBig:{
        fontWeight:"bold",
        textAlign:"center",
        fontSize:18
    },
    piecesTextSmall:{
        // fontWeight:"bold",
        textAlign:"center",
        fontSize:11
    },
    textSelected:{
        color:Colors.yellow,
        fontWeight:"condensedBold"
    },
    imgButton:{
        borderRadius:30,
        backgroundColor:"rgba(49, 43, 43, 0.68)",
width:25,
height:25,
display:'flex',
alignItems:"center",
justifyContent:"center",
right:0,
position:'absolute',
margin:5
    },
    imageSelected:{
        borderColor:Colors.color2,
        borderWidth:1,
        backgroundColor:selectColor
    }
})