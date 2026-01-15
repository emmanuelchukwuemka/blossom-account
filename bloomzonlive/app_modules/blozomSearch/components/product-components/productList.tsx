import React, { memo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import ProductItem from './productItem';
import { Product } from '../../staticData/products.interface';
import globStyle from '../../../../glob/style';
import ProductItemSkeleton from './productItemSkeleton';
import { useSelector } from 'react-redux';
import { blozomSearchState } from '../../../../redux/slices/blozomSearchSlice';
import NotFound from './notFound';
import List from 'Home/Explore/List';
import { SwapSearchProductsToRetailType } from '../../funcs/SwapSearchProductsToRetailType';
import { View } from 'react-native';
import Spinner from 'util/custom/Spinner';
import { Text } from 'react-native';
interface Props {
  products: Product[];
  error?: string | null;
  loading?: boolean;
  searching?: boolean;
}

const ProductList: React.FC<Props> = ({ products, error, loading, searching }) => {
  const searchKeywords = useSelector(
    (root: { blozomSearch: blozomSearchState }) => root.blozomSearch.searchKeywords
  );

  // Render Product or Skeleton
  const renderItem = ({ item }: { item: Product | number }) =>(<ProductItemSkeleton />);
  return (
    <>
      {searching && (
        <View style={styles.searchingContainer}>
          <Spinner size={16} />
          <Text style={styles.searchingText}>Searching: {searchKeywords}</Text>
        </View>
      )}

      {!loading && !searching && products?.length === 0 && <NotFound />}

      {loading ? <FlatList
        data={loading ? Array.from({ length: 6 }, (_, i) => i) : []}
        keyExtractor={(item, index) => (loading ? `skeleton-${index}` : `product-${index}`)}
        renderItem={renderItem}
        numColumns={2}
        scrollEnabled={false}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.contentContainer}
        ListEmptyComponent={null}
      />:<>

<List data={products.map((e:Product)=>SwapSearchProductsToRetailType(e))}/>
      </>}
    </>
  );
};

export default memo(ProductList);

const styles = StyleSheet.create({
  searchingContainer: {
    padding: 16,
    alignItems: 'center',
  },
  searchingText: {
    textAlign: 'center',
    marginTop: 8,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    gap: 5,
  },
  contentContainer: {
    padding: 5,
  },
});
