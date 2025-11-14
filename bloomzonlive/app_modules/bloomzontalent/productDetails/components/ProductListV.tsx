import React from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import globStyle, { screenPadding } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { Product } from '../../../app.interface'
import { WinnersProduct } from '../interface'
import ProductVItem from './productVItem'

interface props{
    heading:string,
    seeMore:boolean | string,
    onSeeMorePress:()=>void,
    products:WinnersProduct[]
}
const ProductListV:React.FC<props> = ({seeMore,heading,onSeeMorePress,products}) => {
  return (
    <View style={{padding:screenPadding,backgroundColor:Colors.white}}>
<View style={[globStyle.flexBetween,globStyle.alignCenter,globStyle.flexItem,globStyle.flexGap5,{width:"100%"}]}>
    <Text style={{fontWeight:"800",}} >
{heading}
    </Text>

    <TouchableOpacity onPress={()=>{

    }}>
    <Text style={{color:Colors.yellow}}>
{typeof seeMore=="string" ? seeMore:"See More"}
</Text>
    </TouchableOpacity>
</View>

<ScrollView horizontal>
<View style={[globStyle.flexItem,globStyle.flexGap10,{paddingBottom:10}]}>
{products.map((e,i:number)=><ProductVItem product={e} key={i+Date.now()}/>)}
</View><View style={{width:70}}></View>
</ScrollView>

        </View>
  )
}

export default ProductListV