import React from 'react'
import { FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native'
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
<FlatList
  horizontal
  data={[1, 2, 3, 4, 5]}
  keyExtractor={(item, index) => index.toString()}
  showsHorizontalScrollIndicator={false}
  contentContainerStyle={{
    paddingBottom: 10,
    flexDirection: 'row',
    gap: 10, // works if your RN version supports gap, else use marginRight in item
  }}
  renderItem={() => <ProductVItemSkeleton />}
/>


        </View>
  )
}

export default ProductListVSkeleton