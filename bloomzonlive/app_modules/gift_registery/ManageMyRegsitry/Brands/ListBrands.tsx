import React from 'react'
import { FlatList, Text, View } from 'react-native'
import { screenPadding } from '../../../../glob/style'
import useEndpointData from '../../../blozomSearch/Hooks/useEndpointData'
import RenderError from '../../../../utils/renderError'
import { BR } from '../../../../utils/height'
import BrandListCard from './BrandListCard'
import { Colors } from '../../../../constants/Colors'

const ListBrands:React.FC = () => {
  const {data,loading,error,fetchData}=useEndpointData("/registry-app/Brands/all/");
  return (
    <View style={{padding:screenPadding,backgroundColor:Colors.white,flex:1}}>
         
        {error && data?.length  && <RenderError title='Something went wrong' text={error} retryButton={fetchData}/>}
        {(data?.length==0||!data) &&!loading && <RenderError more_styles={{backgroundColor:'rgba(192, 209, 208, 0.46)'}} title='No data found' text={"No Brand found in this list please come back later"} retryButton={fetchData}/>}
     <BR/>
        <FlatList
        data={loading ? [1,2,3,4,5,6,7,8,9,0]:data}
        renderItem={({ item }) => <BrandListCard loading ={loading} brand={item} />}
        keyExtractor={(item,index) => Date.now().toString()+index}
        numColumns={2} // Display 2 items per row
        columnWrapperStyle={{
          justifyContent: 'space-between', // Ensure space between items
        }}
        ListFooterComponent={(
          <View style={{height:50,width:"100%"}}>
           
          </View>
        )}
      />
    </View>
  )
}



export default ListBrands
