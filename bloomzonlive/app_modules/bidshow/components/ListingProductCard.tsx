import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Octicons } from '@expo/vector-icons';
import { Product } from '../../types/product.interface';
import { formatToDollars } from '../../../logics/format';

interface Props {
  product: Product;
  loved:boolean,
  onLovePress:()=>void
}

const ListingProductCard: React.FC<Props> = ({ product,loved ,onLovePress}) => {

  return (
    <View
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        gap: 10,
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
      }}
    >
      <Image
        source={{ uri: (product.images as any)?.split(',')?.[0] }}
        style={{
          width: 80,
          height: 80,
          backgroundColor: '#eee',
          borderRadius: 5,
        }}
      />
      <View style={{ width: '40%' }}>
        <Text>{product.title}</Text>
        <Text>Size : {product.size}</Text>
      </View>

      <View>
        <Text>{formatToDollars(product.price)}</Text>

        <TouchableOpacity
          onPress={onLovePress}
          style={{
            padding: 10,
            borderRadius: 5,
            marginTop: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {loved? <Octicons
            name="heart-fill"
            size={24}
            color={'red'}
          />: <Octicons
            name="heart"
            size={24}
            color={'black'}
          />}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ListingProductCard;
