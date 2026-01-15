import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import globStyle from '../../../glob/style';
import useShippingCompanies from '../../bloomzontalent/hooks/useShippingCompanies';
import { BR } from '../../../utils/height';
import { formatToDollars } from '../../../logics/format';
import { useDispatch, useSelector } from 'react-redux';
import { bloomzonTalentState, setSelectedShippingCompany} from '../../../redux/slices/bloomzonTalentSlice'; // Assume this action is in your slice
import Spinner from 'util/custom/Spinner';
import { Colors } from '../../../constants/Colors';
import { setBottomSheet } from '../../../redux/slices/blozomSearchSlice';

const SelectShipping = () => {
  const { data, loading, error } = useShippingCompanies('12');
  const { selectedShippingCompanies } = useSelector(
    (root: { bloomzonTalent: bloomzonTalentState }) => root.bloomzonTalent
  );
  const dispatch = useDispatch();
  const [filter, setFilter] = useState(''); // State to store the search filter

  return (
    <View>
      {loading && data?.length == 0 ? (
        <Text style={{ textAlign: 'center' }}>working <Spinner size={10} /></Text>
      ) : error ? (
        <Text style={{ color: 'red' }}>Error loading Shipping Companies</Text>
      ) : (
        <>
          <View style={[globStyle.flexAround, globStyle.flexGap10, globStyle.flexItem]}>
            <TextInput
              style={styles.input}
              placeholder="Filter Aa.."
              value={filter}
              onChangeText={(text) => setFilter(text)} // Update filter state
            />
            <TouchableOpacity
              style={[globStyle.flexCenter, styles.closeButton, globStyle.flexItem]}
              onPress={() => {
dispatch(setBottomSheet(false))
            }}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
          <BR height={5} />

<ScrollView>


          <View style={styles.container}>
            {data
              .filter((e) => e.name.toLowerCase().includes(filter.toLowerCase())) // Filter based on user input
              .map((e, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.card,
                    selectedShippingCompanies?.id === e.id && styles.selectedCard, // Highlight selected card
                  ]}
                  onPress={() =>{
  dispatch(setSelectedShippingCompany(e));
  dispatch(setBottomSheet(false));
                  }} // Dispatch selected company
                >
                  <Text style={styles.title}>
                    {e.name} 
                  </Text>
                  <Text style={styles.detail}>
                    Fee: <Text style={styles.highlight}>{formatToDollars(e.shippingFee)}</Text> (
                    <Text style={styles.highlight}>{e.deliveryInDays} days</Text>) <Text style={styles.description}>{e.text}</Text>
                  </Text>
                  
                </TouchableOpacity>
              ))}
          </View>
              <BR height={60}/>
</ScrollView>
        </>
      )}
    </View>
  );
};




const styles=StyleSheet.create({
  closeButton: {
    backgroundColor: '#eee',
    width:40,
    height:40,
    borderRadius: 20,
    // position:"absolute",
    right:0,
    top:0
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    borderColor: Colors.lightGray,
    borderBottomWidth: 1,
    padding: 10,
    borderRadius: 5,
    width: '85%',
  },




  container: {
    padding: 10,
    backgroundColor: "#f9f9f9",
  },
  card: {
    backgroundColor: "#fff",
    marginBottom: 5,
    borderRadius: 10,
    padding: 15,
    // Shadows for iOS
  
 
  },
  selectedCard:{
    borderColor:Colors.color2,
    borderWidth:2,

shadowColor: "#000",
shadowOffset: { width: 0, height: 2 },

shadowOpacity: 0.2,
shadowRadius: 4,
   // Shadows for Android
   elevation: 3,
  },
  

  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  highlight: {
    color:Colors.color2,
    fontWeight: "600",
  },
  detail: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
})

export default SelectShipping
