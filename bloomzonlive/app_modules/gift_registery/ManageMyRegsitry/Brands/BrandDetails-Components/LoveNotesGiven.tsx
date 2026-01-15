import React from 'react'
import { FlatList, Image, Text, TouchableHighlight, View } from 'react-native'
import globStyle, { height, screenPadding } from '../../../../../glob/style'
import useEndpointData from '../../../../blozomSearch/Hooks/useEndpointData'
import Spinner from 'util/custom/Spinner';
import RenderError from '../../../../../utils/renderError'
import CardLoveNotes from './Card.LoveNotes'
import { LoveNotes } from '../brands.interface'
import { BR } from '../../../../../utils/height'

const LoveNotesGiven = () => {
  const {error,data,loading,fetchData}=useEndpointData("/registry-app/LoveNotes/all/")
  if(loading)return <View style={[{flex:1,minHeight:height/2},globStyle.flexItem,globStyle.alignCenter,globStyle.flexCenter]}>
    <Spinner size={30} />
  </View>
  return (
  <View style={{padding:screenPadding}}>
{error && <RenderError title='Fail to fetch Notes' text={error||""} retryButton={fetchData}/>}



<FlatList
      data={data.slice(0,8)}
      numColumns={1} // Display 2 items per row
      keyExtractor={(item, index) => item.id?.toString() + index.toString() + Date.now().toString()}
      contentContainerStyle={{ padding: 10 }} // Padding around the entire list
      // columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }} // Gap between rows
    ListFooterComponent={()=><BR height={60}/>}
      renderItem={({ item }) => <CardLoveNotes data={item}/>}
    />
    <TouchableHighlight style={{padding:1}}><Text style={{textAlign:"right",fontWeight:"bold"}}>See all love notes</Text></TouchableHighlight>
  

    </View>
  )
}

export default LoveNotesGiven
