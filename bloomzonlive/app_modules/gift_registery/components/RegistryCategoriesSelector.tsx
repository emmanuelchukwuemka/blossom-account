import React from 'react'
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice'
import { useDispatch, useSelector } from 'react-redux'
import { Colors } from '../../../constants/Colors'
import { ScrollView, StyleSheet, View } from 'react-native'
import BottomNavHeading from '../../../utils/bottomNavHeading'
import RegistryCategoriesList from './ListCategories'
import { height } from '../../../glob/style'
import { setBottomSheet } from '../../../redux/slices/blozomSearchSlice'
import { giftCategoryProps } from '../registery.interface'

const RegistryCategoriesSelector:React.FC = () => {
    const {currentRegistryCategory}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
const dispatch=useDispatch();
  return (
    <View>
<BottomNavHeading text="Pick a gift category"/>
<ScrollView style={{height:height-(height/5)}}>
<RegistryCategoriesList categoryClickParent={(category: giftCategoryProps)=>{
  dispatch(setBottomSheet(false))
}}/>
</ScrollView>
    </View>
  )
}

export default RegistryCategoriesSelector
