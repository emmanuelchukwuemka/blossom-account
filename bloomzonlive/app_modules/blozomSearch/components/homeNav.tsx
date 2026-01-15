import React, { useState } from 'react'
import { StyleSheet, TouchableHighlight } from 'react-native';
import globStyle from '../../../glob/style';
import { Colors } from '../../../constants/Colors';
import { router } from 'expo-router';
import { View } from 'react-native';
import { Text } from 'react-native';
export interface navProps{
    name:string,
    click:()=>void,
    id:number,
    active:boolean
}
const HomeNav = () => {
    const [navList,setNavList]=useState<navProps[]>([
        {
            name:"Rental/Wholesale",
            active:false,
            id:1,
            click:function(){
                setNavList(navList.map((e)=>{
                    if(e.id===1)e.active=true
                    else e.active=false
                    return e;
                }))
                router.push("/(tabs)/home" as  never)
                console.log('clicked rental')
            }
        },
        {
            name:"Manufacturers",
            active:false,
            id:2,
            click:function(){
                setNavList(navList.map((e)=>{
                    if(e.id===2)e.active=true
                    else e.active=false
                    return e;
                }))
                router.push("/(tabs)/home" as  never)

            }
        },
        {
            name:"Source By Region",
            active:true,
            id:3,
            click:function(){
                setNavList(navList.map((e)=>{
                    if(e.id===3)e.active=true
                    else e.active=false
                    return e;
                }))
            }
        },
        
    ])
  return (
    <View style={[style.nav,globStyle.flexItem,globStyle.flexStart,globStyle.flexGap10,{padding:10}]} >
     
     {navList.map((navItem:navProps,i:number)=>{
     return <TouchableHighlight onPress={navItem.click} key={i}>
        <Text style={{borderBottomColor:Colors.yellow,borderBottomWidth:navItem.active ? 2:undefined,color:navItem.active? Colors.yellow:undefined,fontWeight:"bold"}}>{navItem.name}</Text>
     </TouchableHighlight>
})} 
     
    </View>
  )
}


const style=StyleSheet.create({
nav:{
padding:10,
width:'100%',
backgroundColor:Colors.color,

},
navText:{
color:'white'
}
})
export default HomeNav;