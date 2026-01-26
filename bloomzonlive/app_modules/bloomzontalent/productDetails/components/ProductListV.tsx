import React from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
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
        <Text style={{fontWeight:"800"}} >
          {heading}
        </Text>

        <TouchableOpacity onPress={onSeeMorePress}>
          <Text style={{color:Colors.yellow}}>
            {typeof seeMore=="string" ? seeMore:"See More"}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        data={products}
        keyExtractor={(item, index) => `${item.id || index}-${Date.now()}`}
        renderItem={({item}) => <ProductVItem product={item} />}
        contentContainerStyle={[globStyle.flexGap10, {paddingBottom:10}]}
        ListFooterComponent={<View style={{width:70}} />}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  )
}

export default ProductListV