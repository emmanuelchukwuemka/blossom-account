import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { M } from './Styles/style';
import { useSelector } from 'react-redux';
import API from '../constants/BackendAPI';


interface ShowProductSizeProps {
  size: Array<{ id: number; size: string }>;
  productID: string | number;
}

const ShowProductSize: React.FC<ShowProductSizeProps> = ({ size, productID }) => {
  const [selectedItems, setSelectedItems] = useState<number[]>([]); // Array of selected item IDs
  const userID = useSelector((data:any)=>data.appState.userID)

  const addToCartSize = async (data:any) => { 
  
    try{
       const requestOptions = {
       method: 'POST',
       Accept:'application/json',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({"productID":`${productID}`,"userID":`${userID}`,"sizeID":`${data.id}`,"size":`${data.size}`,"action":`INSERT`})
   };
   


     const response = await fetch(`${API.BASE_URL}/addToCartSize`,requestOptions)
     
   }catch (error){
     alert(error)
   }

   } 
   const removeFromSizeCart = async (data:any) => { 
  
    try{
       const requestOptions = {
       method: 'POST',
       Accept:'application/json',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({"productID":`${productID}`,"userID":`${userID}`,"sizeID":`${data.id}`,"size":`${data.size}`,"action":`DELETE`})
   };
   


     const response = await fetch(`${API.BASE_URL}/removeFromSizeCart`,requestOptions)
     
    //console.log("Hello")
   }catch (error){
     alert(error)
   }

   }
  
  



  const toggleSelection = (itemId:number) => {
    setSelectedItems((prevSelectedItems) => {
      if (prevSelectedItems.includes(itemId)) {
        // Unselect if already selected
        const d = size.filter((data)=>data.id===itemId)
        removeFromSizeCart(d[0])
       //dispatch(removeFromSizeCart(d))
        return prevSelectedItems.filter((id) => id !== itemId);
      } else {
        // Add to selected items
        const d = size.filter((data)=>data.id===itemId)
        //dispatch(addToSizeCart(d[0]))
        addToCartSize(d[0])
        return [...prevSelectedItems, itemId];
      }
    });
    getSizes();
  };

  const getSizes = () =>{
    //console.log(sizeCart)
  }

  interface IsSelectedFn {
    (itemId: number): boolean;
  }

  const isSelected: IsSelectedFn = (itemId) => selectedItems.includes(itemId);

  return (
   <View>
    <Text style={{fontSize:M(0.035),color:"black",margin:M(0.02),fontWeight:"500"}}>Product Size:</Text>
    <FlatList
      data={size}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => toggleSelection(item.id)}
          style={[
            styles.item,
            isSelected(item.id) && styles.selectedItem,
          ]}
        >
          <Text style={isSelected(item.id) ? styles.selectedText : styles.text}>
            {item.size}
          </Text>
        </TouchableOpacity>
      )}
      horizontal={true}
    />
        

    </View>
  );
};

const styles = StyleSheet.create({
  item: {

    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    margin:5,
    width:M(0.25),
    justifyContent:"center",
    alignItems:"center",
    height:M(0.1)
  },
  selectedItem: {
    backgroundColor: '#F67F00',
    borderColor: '#F67F00',
  },
  text: {
    color: '#000',
  },
  selectedText: {
    color: 'white',
  },
});

export default ShowProductSize;