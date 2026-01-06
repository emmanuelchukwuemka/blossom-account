import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { screenPadding } from '../../../../glob/style';
import { Colors } from '../../../../constants/Colors';
import MyButton from '../../../../utils/button';

interface Props {
  data: Record<string, string>; // Specifies that `data` is an object with string keys and string values
}

const ProductInformationDisplay: React.FC<Props> = ({ data }) => {
  const [showAll, setShowAll] = useState(false); // State to toggle between showing limited and all items

  const renderItems = () => {
    const entries = Object.entries(data); // Convert the object into an array of key-value pairs
    const limitedEntries = showAll ? entries : entries.slice(0, 4); // Show all or limit to 4 items

    return limitedEntries.map(([key, value], index) => (
      <View key={index+Date.now()} style={styles.item}>
        <View style={{
    padding: 14,
    backgroundColor:Colors.lighterGray,
    width:"30%"
        }}><Text style={[styles.itemKey,{
            
            
        }]}>{key}</Text></View>
        <Text style={styles.itemValue}>{value}</Text>
      </View>
    ));
  };

  return (
    <View style={{ width: '100%', padding: screenPadding ,backgroundColor:"white"}}>
      {renderItems()}
      {Object.keys(data)?.length > 4 && ( // Show "Show More" button only if there are more than 4 items
        <MyButton
          style={{backgroundColor:Colors.white,...styles.showMoreButton}}
          textStyle={{ color: Colors.yellow }}
          onPress={() => setShowAll((prev) => !prev)} // Toggle `showAll` state
        >
          <Text style={{ fontWeight: 'bold', color: Colors.yellow }}>
            {showAll ? 'Show Less' : 'Show More'}
          </Text>
        </MyButton>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    borderColor: Colors.lightGray,
    borderWidth: 1,
    borderRadius: 5,
    alignItems:"center",
    marginBottom: 10,
    display:"flex",
    flexDirection:"row",
    gap:10

  },
  itemKey: {
    fontWeight: 'bold',
    color: Colors.darkGray,
  },
  itemValue: {
    color: Colors.black,
  },
  showMoreButton: {
    borderColor: Colors.yellow,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ProductInformationDisplay;
