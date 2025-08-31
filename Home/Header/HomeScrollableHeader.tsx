import * as React from 'react';
import { Text, View ,FlatList,StyleSheet,TouchableOpacity,Platform,Dimensions} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AndroidFont, iOSFont } from '../../assets/fonts/Fonts';
import { useDispatch } from 'react-redux';
import { setGroceries } from '../../Redux/Stores/appSettings';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


/*
{
  title:"Food &",
  title2:"Restaurant",
  iconName:"food-turkey",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(189, 155, 25, 1)',
  Route:"BloomzonProduct"
},
{
  title:"Bloomzon",
  title2:"Pharmacy",
  iconName:"medical-bag",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(4, 127, 114, 1)',
  Route:"BloomzonProduct"
},


{
  title:"Bloomzon     ",
  title2:"Real estate",
  iconName:"home-group-plus",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(3, 138, 255, 1)',
  Route:"realestate"
},

{
  title:"World Wide",
  title2:"Products",
  iconName:"earth",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(44, 130, 201, 1)',
  Route:"BloomzonProduct"
},

{
  title:"Request",
  title2:"items Quotes",
  iconName:"bullseye-arrow",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(210, 77, 87, 1)',
  Route:"BloomzonProduct"
},

{
  title:"Logistics",
  title2:"Services",
  iconName:"truck-cargo-container",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(13, 180, 185, 1)',
  Route:"BloomzonProduct"
},

{
  title:"Drop",
  title2:"Shipping       ",
  iconName:"cube-outline",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(90, 34, 139, 1)',
  Route:"BloomzonProduct"
},

*/

const data =[
{
  title:"Bloomzon     ",
  title2:"Real estate",
  iconName:"home-group-plus",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(3, 138, 255, 1)',
  Route:"realestate"
},
{
  title:"Food &",
  title2:"Restaurant",
  iconName:"food-turkey",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(189, 155, 25, 1)',
  Route:"food&resturant"
},
{
  title:"Groceries &",
  title2:"Beverages",
  iconName:"gift-outline",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(230, 126, 34, 1)',
  Route:"groceries&breverages"
},{
  title:"Bloomzon",
  title2:"Products",
  iconName:"archive-outline",
  iconColor:"white",
  titleColor:"white",
  bgColor:'#41CCC7',
  Route:"bloomzonproducts"
},
{
  title:"Used           ",
  title2:"Items",
  iconName:"home-outline",
  iconColor:"white",
  titleColor:"white",
  bgColor:'rgba(210, 77, 87, 1)',
  Route:"useditems"
},

{
  title:" ",
  iconName:"",
  iconColor:"white",
  titleColor:"white",
  bgColor:'powderblue',
  Route:"BloomzonProduct"
},
{
  title:"  ",
  iconName:"",
  iconColor:"white",
  titleColor:"white",
  bgColor:'powderblue',
  Route:"BloomzonProduct"
},
]


type CardProps = {
  title: string;
  title2: string;
  iconName: string;
  iconColor: string;
  titleColor: string;
  bgColor: string;
  Route: string;
};

const Card: React.FC<CardProps> = ({title, title2, iconName, iconColor, titleColor, bgColor, Route}) =>
{
    const dispatch  = useDispatch()
  const navigation = useNavigation<any>();
   return( 
       
    <TouchableOpacity
       style={{ 
        flex:1,
        display:"flex",
        flexDirection:"row",
       justifyContent:"space-between",
       alignItems:"center",
       backgroundColor:`${bgColor}`,
       height:Platform.OS === 'ios' ? windowWidth * 0.10: windowWidth * 0.10,
       margin:Platform.OS === 'ios' ? windowWidth * 0.003: windowWidth * 0.003,
       paddingLeft:Platform.OS === 'ios' ? windowWidth * 0.01: windowWidth * 0.01,
       paddingRight:Platform.OS === 'ios' ? windowWidth * 0.01: windowWidth * 0.01,
       borderRadius:Platform.OS === 'ios' ? windowWidth * 0.007: windowWidth * 0.007,
       marginRight:Platform.OS === 'ios' ? windowWidth * 0.014: windowWidth * 0.014,
       marginTop:0,
       marginBottom:0
       }}   
       onPress={() => { if(Route==="Groceries"){dispatch(setGroceries(true))}else{navigation.navigate(Route)}}}  
     >
 
            <View style = {style.titleContainer}>  
            {title2===""?
            <>
            <Text style = {{color:`${titleColor}`,fontSize:Platform.OS === 'ios' ? windowWidth * 0.038: windowWidth * 0.038,fontWeight:"500",fontFamily:Platform.OS === 'ios' ? iOSFont: AndroidFont}}>{title}</Text>

            </>:
            <>
            <Text style = {{color:`${titleColor}`,fontSize:Platform.OS === 'ios' ? windowWidth * 0.038: windowWidth * 0.038,fontWeight:"500",fontFamily:Platform.OS === 'ios' ? iOSFont: AndroidFont}}>{title}</Text>
            <Text style = {{color:`${titleColor}`,fontSize:Platform.OS === 'ios' ? windowWidth * 0.038: windowWidth * 0.038,fontWeight:"500",fontFamily:Platform.OS === 'ios' ? iOSFont: AndroidFont}}>{title2}</Text>
            </>
            }      
            
            </View>
            <View style={{marginRight:Platform.OS === 'ios' ? windowWidth * 0.02: windowWidth * 0.02}}>
            <MaterialCommunityIcons name={iconName as any} size={Platform.OS === 'ios' ? windowWidth * 0.05: windowWidth * 0.05} color={iconColor} />       
            </View>

    </TouchableOpacity>
   )
}
const HomeScrollHeader = () =>
 {

  const navigation = useNavigation();
  
    return ( 
  <View style={style.container}>         
   <FlatList 
   data={data}
   horizontal={true}
   renderItem = {({item}) =>(
     <Card
       title={item.title ?? ""}
       title2={item.title2 ?? ""}
       bgColor={item.bgColor ?? ""}
       titleColor={item.titleColor ?? ""}
       iconName={item.iconName ?? ""}
       iconColor={item.iconColor ?? ""}
       Route={item.Route ?? ""}
     />
      )}
   keyExtractor={(item, index) => index.toString()} 
   showsHorizontalScrollIndicator={false}  
 />
 </View>
     );
}
const style = StyleSheet.create({
    
    container:
    { 
      flexDirection: 'row',
      margin:0,
      marginRight:10,
      borderWidth:0.5,
      borderColor:'#ADE5E3',
      width:'120%',
      backgroundColor:"#ADE5E3",
      borderRadius:0 
    },
    card:
    { 
      flex:1,
      backgroundColor:'rgba(0, 0, 255 ,0.9)',
      justifyContent:"center",
      margin:5,
      marginRight:20,
      width:'120%',
      height:70,
      padding:20,
      borderRadius:10,
      marginTop:0,
      marginBottom:0
    },
    titleContainer:{
      marginLeft:Platform.OS === 'ios' ? windowWidth * 0.015: windowWidth * 0.015,
      marginRight:Platform.OS === 'ios' ? windowWidth * 0.020: windowWidth * 0.020,
   
    }
   
  });
 
export default HomeScrollHeader;
