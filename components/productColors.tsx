import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet,Image,Platform,Dimensions } from 'react-native';
import { M } from '../components/Styles/style';
import { useSelector } from 'react-redux';
import API from '../constants/BackendAPI';
import convert from 'color-convert';
import { W } from '../components/Styles/style';
import { convertFromUSD } from '../components/CurrencyConverter';
import { NumberFormatter } from '../components/NumberFormerter';

type ProductColor = {
  id: number;
  color: string;
  // add other fields if needed
};

type ShowProductColorXProps = {
  color: ProductColor[];
  productID: string | number;
  price: number;
  images: { imgUrl: string }[];
};

const ShowProductColorX: React.FC<ShowProductColorXProps> = ({color,productID,price,images}) => {
  const [selectedItems, setSelectedItems] = useState<number[]>([]); // Array of selected item IDs
  const userID = useSelector((data:any)=>data.appState.userID)
  const windowWidth = Dimensions.get('window').width;
  const userCurrency = useSelector((data:any)=>data.appState.userCurrency)
  const userCurrencySymbol = useSelector((data:any)=>data.appState.userCurrencySymbol)

  
  const addToCartColor = async (data:any) => { 
  
    try{
       const requestOptions = {
       method: 'POST',
       Accept:'application/json',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({"productID":`${productID}`,"userID":`${userID}`,"colorID":`${data.id}`,"color":`${data.color}`,"action":`INSERT`})
   };
     const response = await fetch(`${API.BASE_URL}/addToColorCart`,requestOptions)
   }catch (error){
     alert(error)
   }

   } 
   const removeFromColorCart = async (data:any) => { 
       console.log("Pressed")
    try{
       const requestOptions = {
       method: 'POST',
       Accept:'application/json',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({"productID":`${productID}`,"userID":`${userID}`,"colorID":`${data.id}`,"color":`${data.color}`,"action":`DELETE`})
   };
     const response = await fetch(`${API.BASE_URL}/removeFromCartColor`,requestOptions)
   }catch (error){
     alert(error)
   }

   }
  

  const toggleSelection = (itemId:any) => {
    setSelectedItems((prevSelectedItems) => {
      if (prevSelectedItems.includes(itemId)) {
        // Unselect if already selected
        const d = color.filter((data)=>data.id===itemId)
        removeFromColorCart(d[0])
       //dispatch(removeFromSizeCart(d))
        return prevSelectedItems.filter((id) => id !== itemId);
      } else {
        // Add to selected items
        const d = color.filter((data)=>data.id===itemId)
        //dispatch(addToSizeCart(d[0]))
        addToCartColor(d[0])
        return [...prevSelectedItems, itemId];
      }
    });

  };

  const isSelected = (itemId:any) => selectedItems.includes(itemId);
  console.log(images)
  return (
   <View style={{backgroundColor:"white"}}>
    <Text style={styles.ColorHeadText}>Product Color</Text>
    <FlatList
      data={color}
        keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => toggleSelection(item.id)}
          style={[
            styles.item,
            isSelected(item.id) && styles.selectedItem,
          ]}
        >   

<Image
                  source={{uri:`${images[item.id-1].imgUrl}`}}
                  
                   style = {{
                     width:"93%", 
                     height: Platform.OS === 'ios'?windowWidth * 0.35:windowWidth * 0.35,
                     marginTop:Platform.OS === 'ios'?windowWidth * 0.01:windowWidth * 0.01,
        
                  }}
                />
          
         
         <Text style={isSelected(item.id) ? styles.selectedText : styles.text}>
             {convert.hex.keyword(item.color)}
          </Text>
          <Text style={isSelected(item.id) ? styles.selectedPrice : styles.price}>

          {userCurrencySymbol}{NumberFormatter(convertFromUSD(price,userCurrency))}

          </Text>
          <Text style={{color:"green", marginLeft:W(0.01),fontSize:W(0.04)}}>in-stock</Text>
        </TouchableOpacity>
      )}
      horizontal={true}
    />
        

    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    display:"flex",
    marginVertical: 5,
    borderWidth: 2,
    borderColor: '#ccc',
    borderRadius: 5,
    margin:5,
    alignItems:"center",
    width:M(0.26),
    height:M(0.55)
  },
  selectedItem: {
    backgroundColor: 'white',
    borderColor: '#F67F00',
  },
  text: {
    color: '#000',
    textTransform:"capitalize",
    fontSize:W(0.033),
  },
  selectedText: {
    color: 'black',
    fontSize:W(0.033),
    textTransform:"capitalize",

    },
    price: {
      color: '#000',
      textTransform:"capitalize",
      fontSize:W(0.035),
    },
    selectedPrice: {
      color: 'black',
      fontSize:W(0.035),
      textTransform:"capitalize",

      },ColorHeadText:{
        color:"#707070",
        marginTop:10,
        marginLeft:M(0.02),
        fontSize:M(0.04)
     }
});

export default ShowProductColorX;


/*

 <Image
                  source={{uri:`${images[item.id].imgUrl}`}}
                  
                   style = {{
                     width:"93%", 
                     height: Platform.OS === 'ios'?windowWidth * 0.35:windowWidth * 0.35,
                     marginTop:Platform.OS === 'ios'?windowWidth * 0.01:windowWidth * 0.01,
        
                  }}
                />
*/