import React from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import globStyle, { screenPadding } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { Product } from '../../../app.interface'
import { WinnersProduct } from '../interface'
import ProductVItem from './productVItem'
import ProductVItemSkeleton from '../../store/components/product.skeleton'
import { BR } from '../../../../utils/height'

interface props{
    heading:string,
    seeMore:boolean | string,

}
const ProductListVSkeleton:React.FC<props> = ({seeMore,heading}) => {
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
<BR height={10}/>
<ScrollView horizontal>
<View style={[globStyle.flexItem,globStyle.flexGap10,{paddingBottom:10}]}>
{[1,2,3,4,5].map((e,i:number)=><ProductVItemSkeleton key={i+Date.now()}/>)}
</View>
</ScrollView>

        </View>
  )
}

export default ProductListVSkeleton