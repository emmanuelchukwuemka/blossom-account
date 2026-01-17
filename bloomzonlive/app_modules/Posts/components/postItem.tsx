import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Post } from '../types/post.types'
import { StyleSheet } from 'react-native'
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors'
import { formatToDollars } from 'bloomzonlive/logics/format'
import { AntDesign, FontAwesome, FontAwesome5 } from '@expo/vector-icons'
import { formatToNaira, getTimeAgoString } from 'bloomzonlive/logics/lib'
import MyButton from 'bloomzonlive/utils/button'
import globStyle from 'bloomzonlive/glob/style'
import { Colors } from 'bloomzonlive/constants/Colors'
import { opacity } from 'react-native-reanimated/lib/typescript/Colors'

const PostItem:React.FC<{item:Post,onAddToCart:(item:Post)=>void,isAddedToCart:boolean,isAddingToCart:boolean}> = ({item,onAddToCart,isAddedToCart,isAddingToCart}) => {

    const handleLike=async ()=>{
        try{

        }
        catch(err:any){

        }
    }
    const handleComment=async ()=>{
        try{

        }
        catch(err:any){

        }
    }

    const handleShare=async ()=>{
        try{

        }
        catch(err:any){

        }
    }
  return (
    <View key={item.id} style={styles.card}>
             {/* Header */}
             <View style={styles.header}>
               <Image source={{ uri: item.userImage }} style={styles.userImage} />
               <View style={{ flex: 1 }}>
                 <Text style={styles.userLine}>
                   <Text style={styles.userName}>{item.userName || item?.user}</Text>
                   <Text style={styles.sharedText}>
                     {' '}
                     shared their listings from their closet
                   </Text>
                 </Text>
                 <Text style={styles.timeText}>{getTimeAgoString(item.createdAt)}</Text>
               </View>
             </View>
   
             {/* Product Image */}
             <Image
               source={{ uri: item?.extraPostUrl||item.productImage }}
               style={styles.productImage}
               resizeMode="cover"
             />
   
             {/* Product Details */}
             <View style={styles.details}>
               <Text style={styles.title}>{item.title}</Text>
               <View style={styles.priceRow}>
                 <Text style={styles.price}>{item?.productCurrency.toUpperCase()=="NGN" ? formatToNaira(item.price,true):item?.productCurrency.toUpperCase()=="USD" ? formatToDollars(item.price):formatToNaira(item.price,false)}</Text>
                 <Text style={styles.size}>Size: {item.size}</Text>
               </View>


               <View style={[globStyle.flexItem,globStyle.alignCenter,{gap:10},globStyle.flexBetween]}>

               <View style={styles.statsRow}>
                  {item.likes &&<View style={styles.likes}>
                   <Text style={styles.icon}><FontAwesome5 name="heart" size={20}/></Text>
                   <Text style={styles.statText}>{item.likes||""}</Text>
                 </View>}
                 <Text style={styles.statText}>{item.comments? item?.comments+" Comments":"Be the first to comment"}</Text>
               </View>

<MyButton onPress={()=>{
  !isAddedToCart && onAddToCart(item);
}} style={{backgroundColor:Colors.primary,opacity:isAddedToCart || isAddingToCart?0.5:1}}><Text style={{color:"white"}}>{isAddingToCart ? "Adding...":isAddedToCart?"Added to cart":"Add to cart"}</Text></MyButton>
               </View>


             </View>
   
             {/* Actions */}
             <View style={styles.actions}>
               <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
                 <Text style={styles.actionText}>
                  <FontAwesome5 name="heart" fill size={20}/> Like</Text>
               </TouchableOpacity>
               <TouchableOpacity style={styles.actionButton} onPress={handleComment}>
                 <Text style={styles.actionText}><FontAwesome size={20} name="commenting-o"/> Comment</Text>
               </TouchableOpacity>
               <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                 <Text style={styles.actionText}><AntDesign size={20} name="share-alt"/> Share</Text>
               </TouchableOpacity>
             </View>
           </View>
        
  )
}

export default PostItem



const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    backgroundColor:GENERAL,
    borderWidth:3,
    borderColor:"#d5d9dcff",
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
