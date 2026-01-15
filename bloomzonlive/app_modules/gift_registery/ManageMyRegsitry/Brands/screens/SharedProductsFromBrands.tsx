import React from 'react'
import { FlatList, View } from 'react-native'
import SharedProductsFromBrandsNav from '../BrandDetails-Components/SharedProductsFromBrandsNav'
import useProducts from '../../../../blozomSearch/Hooks/useProducts'
import Spinner from 'util/custom/Spinner';
import globStyle from '../../../../../glob/style'
import Product from '../../product'
import { Colors } from '../../../../../constants/Colors'
import { BR } from '../../../../../utils/height'

const SharedProductsFromBrands:React.FC = () => {
  const {loading,products}=useProducts()

  return (
    <View style={{backgroundColor:Colors.white}}>
<SharedProductsFromBrandsNav/>

      {loading && products.length==0? <View style={[globStyle.flexItem, globStyle.justifyCenter, { padding: 30 }]}>
        <Spinner size={35} />
      </View>:<FlatList
      keyboardShouldPersistTaps={'handled'}
      data={products}
      numColumns={2} // Display 2 items per row
      keyExtractor={(item, index) => item.id?.toString() + index.toString() + Date.now().toString()}
      contentContainerStyle={{ padding: 10 }} // Padding around the entire list
      columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }} // Gap between rows
    ListFooterComponent={()=><BR height={60}/>}
      renderItem={({ item }) => <Product product={item as any} />}
    />}
  
        </View>
  )
}

export default SharedProductsFromBrands