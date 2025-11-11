import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

interface Specification {
  name: string;
  value: string;
}

interface ProductSpecificationProps {
  product: {
    metadata: {
      specifications: Specification[];
    };
  };
}

const ProductSpecification: React.FC<ProductSpecificationProps> = ({ product }) => {
  const [showAll, setShowAll] = useState(false);

  const filteredData = product.metadata.specifications.filter(
    (item) => item.name !== 'review'
  );

  const visibleData = showAll ? filteredData : filteredData.slice(0, 4);

  const renderItem = ({ item }: { item: Specification }) => (
    <View>
      <View style={styles.row}>
        <Text style={styles.label}>{item.name}</Text>
        <Text style={styles.value}>{item.value}</Text>
      </View>
      <View style={styles.divider} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product Specification</Text>

      <FlatList
        data={visibleData}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        scrollEnabled={false}
      />

      {filteredData.length > 4 && (
        <TouchableOpacity style={styles.button} onPress={() => setShowAll(!showAll)}>
          <Text style={styles.buttonText}>
            {showAll ? 'Show less' : 'Show more'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#f9f9f9',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    backgroundColor: '#edededff',
    height: 50,
    width: 159,
    textAlign: 'center',
    paddingTop: 15,
  },
  value: {
    fontSize: 16,
    color: '#666',
    flex: 2,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
  },
  button: {
    marginTop: 16,
    borderWidth: 1.5,
    borderColor: '#f80',
    borderRadius: 5,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    color: '#f80',
    fontWeight: '500',
  },
});

export default ProductSpecification;
