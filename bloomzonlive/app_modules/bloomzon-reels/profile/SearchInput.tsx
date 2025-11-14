import { View, Text, TextInput } from 'react-native'
import React from 'react'
import globStyle from '../../../glob/style'
import { Feather } from '@expo/vector-icons'
import { Colors } from '../../../constants/Colors'

const SearchInput:React.FC<{placeholder:string,
    value:string,setValue:(text:string)=>void
}> = ({placeholder,value,setValue}) => {
  return (
    <View style={{padding:10}}>

    <View style={[
        globStyle.flexItem,
        globStyle.alignCenter,
        {
            padding:10,
            borderRadius:3,
            borderColor:Colors.lightGray,
            borderWidth:1,
            gap:10
        }
    ]}>
     <Feather name="search" size={20} color={`gray`}/>
     <TextInput value={value} onChangeText={setValue} placeholder={placeholder}/>
    </View>
    </View>

  )
}

export default SearchInput