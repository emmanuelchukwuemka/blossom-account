import React, { useCallback, useState } from 'react'
import { FlatList, Text, View } from 'react-native'
import { BR } from '../../../utils/height'
import useEndpointData from '../../blozomSearch/Hooks/useEndpointData'
import { screenPadding } from '../../../glob/style'
import RenderError from '../../../utils/renderError'
import RegisteryListCard, { RegisteryListCardSkeleton } from './registeryListCard'
import useUser from '../../blozomSearch/Hooks/useUser'
import { router, useFocusEffect } from 'expo-router'

const RegistryList = () => {
  const {user}=useUser();
  const {loading,data,error,fetchData}=useEndpointData(`/registry/?userId=${user?.id||null}`)
  // console.log(data?.[0]);
  // console.log(data.length)

  useFocusEffect(useCallback(()=>{
  
if(!loading)fetchData();
  },[]))
  return (<>
  <BR height={5}/>
    <View style={{padding:0}}>
        
        {error && <RenderError retryButton={fetchData}  text={error||""} title="Something went wrong"/>}
        {!error && !loading && data.length === 0 && (
  <RenderError 
    more_styles={{ backgroundColor: "rgba(204, 206, 216, 0.34)" }} 
    retryButtonText="Create registry" 
    retryButton={() => {
      router.push("/registry-screens/collect-create-registry-steps-data" as never)
    }} 
    text="Create and share a wishlist on Bloomzon for special occasions, making it easy for friends and family to gift you." 
    title="No registry created yet"
  />
)}

        <FlatList
      data={loading ? Array(12).fill(null) : data} // Show 6 skeletons if loading
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item }) =>
        loading ? <RegisteryListCardSkeleton /> : <RegisteryListCard data={item} />
      }
      showsVerticalScrollIndicator={false}
    />

        </View>
        </>
  )
}

export default RegistryList