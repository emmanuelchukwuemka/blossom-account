import React, { useMemo } from 'react'
import { ScrollView, Text, View } from 'react-native'
import globStyle, { screenPadding } from '../../../glob/style'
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
import { Product  as ProductProps} from '../../app.interface'

const ShopByAge:React.FC = () => {
    const {currentRegistryData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);

    const {loading,products}=useProducts()
    const categories=useMemo(()=>{
return ["0 - 2","3 - 4","5 - 6","7 - 8","9 - 10"].map((e,i:number)=> (
    {
        name:e + ' Years',
        id:i,
        click:()=>{
console.log("fetch",e);
        }
    }
));
    },[])
  return (<>
    <View style={{flex:1,backgroundColor:Colors.white}}>
<View style={[globStyle.flexItem,globStyle.flexBetween,{
    padding:screenPadding,
    flex:1,
    backgroundColor:Colors.white
}]}>
    <Text style={{fontWeight:"800",color:Colors.color2}}>Registry & Gifting</Text>
   <RegistryMenu/>
</View>
<ScrollView keyboardShouldPersistTaps='handled'>
{/* <TopPresenterAbleToChangeBackground bg={currentRegistryData?.backgroundImageUrl}/> */}
<View style={{backgroundColor:Colors.lighterGray}}>
{/* <BR height={15}/> */}

<UserNameAndAddressTop address={parse(currentRegistryData?.deliveryAddress).fullAddress||""} username={currentRegistryData?.firstAndLastName||""}/>
<DisplayTitleAndDate/>
<ShareMoreDetails/>
<BR height={5}/>
</View>
{/* <BR height={10}/> */}



<View style={{backgroundColor:Colors.white}}>

<BR height={10}/>
<Text style={{textAlign:"center",fontWeight:"bold",fontSize:16}}>Shop  by age</Text>
<ScrollView
        style={{
         width:"100%"
        }}
horizontal
      >
        <View style={[globStyle.alignCenter,globStyle.flexGap10,globStyle.flexItem,{
         padding:screenPadding
        }]}>
        {categories.map((e, i: number) => {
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
        <BR height={10}/>

        {loading ? <View style={[globStyle.flexItem,globStyle.justifyCenter,{padding:30}]}><Spinner size={35}/></View>:<View style={[globStyle.flexItem,globStyle.flexAround,{padding:5,gap:5,flexWrap:'wrap'}]}>
        {products.map((e,i:number)=>{
return <Product key={i} product={e as any}/>
        })}
</View>}
      </View>
      <BR height={100}/>
</ScrollView>
</View>
      </>
    
  )
}

export default ShopByAge