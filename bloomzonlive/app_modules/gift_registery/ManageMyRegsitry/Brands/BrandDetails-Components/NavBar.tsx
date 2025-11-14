import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import globStyle from '../../../../../glob/style'
import CategoryButton from '../../../../bloomzontalent/store/filters/categoryButton'
import { AntDesign, Feather, FontAwesome, FontAwesome5, Ionicons } from '@expo/vector-icons'
import { Colors } from '../../../../../constants/Colors'
import { router } from 'expo-router'

interface props{
    onMenuClick:()=>void
}
const NavBar:React.FC<props> = ({onMenuClick}) => {
  return (
    <View style={[globStyle.alignCenter,globStyle.flexItem,globStyle.flexBetween,{
        padding:5,
        borderBottomColor:Colors.lightGray,
        borderBottomWidth:2
    }]}>
<TouchableOpacity onPress={onMenuClick} style={[{
    alignSelf: "flex-start",
        padding: 5,
        paddingLeft:12,
        paddingRight:12,
        borderColor: Colors.lightGray,
        borderWidth: 2,
        borderRadius:5
},globStyle.alignCenter,globStyle.flexItem,globStyle.flexGap10]}>
    <Ionicons size={20} name="menu-outline"/><Text>Menu</Text>
</TouchableOpacity>



<View style={[{
    alignSelf: "flex-start",
        padding: 5,
        paddingLeft:12,
        paddingRight:12,
        // borderColor: Colors.lightGray,
        // borderWidth: 2,
        borderRadius:5
},globStyle.alignCenter,globStyle.flexItem,globStyle.flexGap10]}>
    

    <TouchableOpacity onPress={()=>{
        // navigation.navigate("SearchBrandProduct" as never);
        // console.log("if possible focus search or open new screen for search only")
        router.push("/talent-catch-screens/search-brand-product" as never);
    }}>
    <AntDesign size={20} name="search1"/>
    </TouchableOpacity>

    <TouchableOpacity onPress={()=>{
// navigation.navigate("FilterSettings" as never);
router.push("/registry-screens/filter-settings" as never)
}}>
    <Feather name="filter" size={20}/>
</TouchableOpacity>
<TouchableOpacity onPress={()=>{
router.push("/registry-screens/filter-settings" as never)

}}>

    <FontAwesome5 name="exchange-alt"/>
    </TouchableOpacity>
</View>

    </View>
  )
}

export default NavBar