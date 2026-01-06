import React from 'react'
import useEndpointData from '../../../../blozomSearch/Hooks/useEndpointData';
import { FlatList, Text, View } from 'react-native';
import { screenPadding } from '../../../../../glob/style';
import { Colors } from '../../../../../constants/Colors';
import RenderError from '../../../../../utils/renderError';
import { BR } from '../../../../../utils/height';
import BrandListCard from '../BrandListCard';

const BrandsIFollow = () => {
    const {data,loading,error,fetchData}=useEndpointData("/registry-app/Brands/all/");
    return (
      <View style={{padding:screenPadding,backgroundColor:Colors.white}}>
               <Text style={{
                   fontSize: 18,
                   fontWeight: 'bold',
                   marginBottom: 10,
               }}>
                      Brands I Follow
                       </Text>
                       <BR height={16}/>
          {error && <RenderError title='Something went wrong' text={error} retryButton={fetchData}/>}
          {(data?.length==0||!data) &&!loading && <RenderError more_styles={{backgroundColor:'rgba(192, 209, 208, 0.46)'}} title='No data found' text={"No Brand found in this list please come back later"} retryButton={fetchData}/>}
       <BR/>
          <FlatList
          data={loading ? [1,2,3,4,5,6]:data.slice(0,6)}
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

export default BrandsIFollow