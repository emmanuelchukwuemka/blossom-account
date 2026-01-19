// ListingFeed.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  FlatList,
} from 'react-native';
import { listings } from '../demodata';
import { Post } from '../types/post.types';
import PostServices from './profile/posts.services';
import PostItem from '../components/postItem';
import { useCartActions } from 'global-hooks/useCartsProductsActions';
import useUser from 'bloomzonlive/hooks/useUser';
import ProductService from 'services/products/productServices';
import { ReelsComments } from '../../bloomzon-reels/types/reels.types';
import { getErrorMessage } from 'bloomzonlive/logics/date';
import globStyle from 'bloomzonlive/glob/style';
import Spinner from 'util/custom/Spinner';

const PostFeeds: React.FC = () => {
  const {user}=useUser();
  const {addProduct:AddProductToCert,productIdsInCart,cart}=useCartActions(Number(user?.id));
const [currentPost,setCurrentPost]=useState<Post | null>(null);
const [showComments,setShowComments]=useState<boolean>(false);


  
  
  const [posts,setPosts]=useState<Post[]>([]);
  const [error,setError]=useState<string>("");
  const [loadingPosts,setLoadingPosts]=useState<boolean>(false);
  const fetchPosts=async ()=>{
    try{
      setLoadingPosts(true);
const posts=await PostServices.getAll();
setPosts(posts);
    }
    catch(err:any){
setError(getErrorMessage(err))
    }
    finally{
      setLoadingPosts(false);
    }
  }
  
  useEffect(()=>{
    fetchPosts();
  },[]);

  const [addingToCardIndex,setAddingToCartIndex]=useState<number | undefined>(-1);

  const handleAddToCart=async (item:Post)=>{
try{

  const {data:product}=await ProductService.getRetailerProductById(item?.productId) as any
  if(product){
    //bcs is id is important
 await  AddProductToCert(Array.isArray(product) ? product[0]:product)
}
  else{
    Alert.alert("Something went wrong","Product not found, posibly it most have been deleted by the seller");

  }
}
catch(err:any){
Alert.alert("Something went wrong","Fail to add to cart, please try again")
}
finally{
setAddingToCartIndex(undefined)
}
    }
  return (
    <View style={styles.container}>


{loadingPosts && <View style={[{padding:30}]}><Text style={[globStyle.textItalic,{textAlign:"center"}]}><Spinner size={20}/></Text></View>}

{error && <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexCenter]}><Text style={[globStyle.textItalic,{textAlign:"center"}]}>{error}</Text></View>}

      <FlatList
  data={posts}
  keyExtractor={(item, index) => item.id?.toString() || index.toString()}
  showsVerticalScrollIndicator={false}
  renderItem={({ item,index }) => (
    <PostItem 
    onShowComments={(item)=>{
      setCurrentPost(item)
      setShowComments(true)
    }}
    isAddingToCart={index===addingToCardIndex}
    onAddToCart={()=>{
      handleAddToCart(item);
      setAddingToCartIndex(index)
    }}
    isAddedToCart={productIdsInCart.includes(item.productId)}
    item={item} />
  )}
/>

    </View>
  );
};

export default PostFeeds;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight:400,
    backgroundColor: '#f5f5f5',
  },
  card: {
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
  },
  userImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  userLine: {
    fontSize: 14,
  },
  userName: {
    fontWeight: '600',
    color: '#000',
  },
  sharedText: {
    color: '#666',
    fontWeight: '400',
  },
  timeText: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  productImage: {
    width: '100%',
    height: 500,
    backgroundColor: '#f0f0f0',
  },
  details: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginRight: 12,
  },
  size: {
    fontSize: 14,
    color: '#ff8c00',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likes: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 16,
    marginRight: 4,
  },
  statText: {
    fontSize: 14,
    color: '#666',
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  actionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
});
