import React from 'react'
import { View } from 'react-native'
import { screenPadding } from '../../../glob/style'
import BottomNavHeading from '../../../utils/bottomNavHeading'
import { Divider } from 'react-native-elements'

const RegistryProductsFilter:React.FC = () => {
  return (
    <View style={{padding:screenPadding}}>
<BottomNavHeading text="Filter"/>
<Divider/>
    </View>
  )
}

export default RegistryProductsFilter
