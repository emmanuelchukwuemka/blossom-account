import { View, Text, TouchableOpacity, Image, Alert, ActivityIndicator, Share } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { Post } from '../types/post.types'
import { StyleSheet } from 'react-native'
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors'
import { formatToDollars } from 'bloomzonlive/logics/format'
import { AntDesign, Entypo, FontAwesome, FontAwesome5 } from '@expo/vector-icons'
import { formatToNaira, getTimeAgoString } from 'bloomzonlive/logics/lib'
import MyButton from 'bloomzonlive/utils/button'
import globStyle from 'bloomzonlive/glob/style'
import { Colors } from 'bloomzonlive/constants/Colors'
import { opacity } from 'react-native-reanimated/lib/typescript/Colors'
import { ReelsComments } from 'bloomzonlive/app_modules/bloomzon-reels/types/reels.types'
import { bloomzonSellerAppApi } from 'bloomzonlive/configs/sellerAppApi'
import { CommonUser, User } from 'bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice'
import useUser from 'bloomzonlive/hooks/useUser'
import { getErrorMessage } from 'bloomzonlive/logics/date'
import PostServices from '../screens/profile/posts.services'
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system";
import { router } from 'expo-router'

const PostItem:React.FC<{onShowComments?:(item:Post)=>void,item:Post,onAddToCart?:(item:Post)=>void,isAddedToCart?:boolean,isAddingToCart?:boolean}> = ({item,onAddToCart,isAddedToCart,isAddingToCart,onShowComments}) => {
const {user,token}=useUser();


const [liked,setLiked]=useState<boolean>(false);
const [likedIncluded,setLikedIncluded]=useState<boolean>(false);

const [likeLoading,setLikeLoading]=useState<boolean>(false);




const checkIfLiked=useCallback(async ()=>{
  try{
const res=await bloomzonSellerAppApi.post("/api/v1/reels/check-like/"+item.id,{
  reelId:item.id,
  userId:user?.id.toString()
},{
  headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}` 
  }
})
setLiked(res?.data?.isLiked ? true:false);
setLikedIncluded(true);
// console.log(res.data.isLiked);
  }
  catch(err:any){
    // console.log(err)
  }
},[user])
 

  const toggleLike=useCallback(async ()=>{
    try{
      setLikeLoading(true);
      if(liked){//unliking
  const res=await bloomzonSellerAppApi.post("/api/v1/reels/unlike/"+item.id,{
    reelId:item.uid,
    userId:user?.id.toString()||""
  },{
    headers:{
      "Content-Type":"application/json",
      "Authorization":`Bearer ${token}` 
    }
  });
  //if success
  setLikedIncluded(false);
  setLiked(false);
  if(item.likes>0)item.likes-=1;
      PostServices.updatePost(item.uid,{likes:item.likes})
      }
      else{//liking
        const res=await bloomzonSellerAppApi.post("/api/v1/reels/like/"+item.id,{
    reelId:item.uid,
    userId:user?.id.toString()||""
  },{
          headers:{
            "Content-Type":"application/json",
            "Authorization":`Bearer ${token}` 
          }
        });
  item.likes+=1;
        setLiked(true);
        setLikedIncluded(true);
      PostServices.updatePost(item.uid,{likes:item.likes})
      }
    }
    catch(err:any){
      console.error('like reel error',err.response.data)
      setLiked(!liked);

    }
    finally{
      setLikeLoading(false);
    }
  },[user,liked]);
  
    
    const handleComment=async ()=>{
        try{
          router.push({
            pathname:"/posts/comments",
            params:{post:JSON.stringify(item)}
          })
        }
        catch(err:any){

        }
        finally{
          //do nothing...
        }
    }

const handleShare = async () => {
  try {
    const postUrl = `https://bloomzon.com/posts/${item.uid}`;
    const message = `${item.title}\n\nView post on Bloomzon:\n${postUrl}`;
// console.log()
    // If image exists → download & share image
    if (item.productImage || item.extraPostUrl) {
      // const imageUrl = item.extraPostUrl || item.productImage;

      // const fileUri = (FileSystem as any).cacheDirectory + "post-share.jpg";

      // await (FileSystem as any).downloadAsync(imageUrl, fileUri);

      // // Share image file
      // await Sharing.shareAsync(fileUri, {
      //   dialogTitle: item.title,
      // });

      // Then share text + link
      await Share.share({
        message,
        url: postUrl,
      });
    } else {
      // Text-only fallback
      await Share.share({
        message,
        url: postUrl,
      });
    }
  } catch (err: any) {
    Alert.alert("Error", err.message || "Unable to share post");
  }
};


    useEffect(()=>{
checkIfLiked();
    },[])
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

{onAddToCart && <MyButton onPress={()=>{
  !isAddedToCart && onAddToCart(item);
}} style={{backgroundColor:Colors.primary,opacity:isAddedToCart || isAddingToCart?0.5:1}}><Text style={{color:"white"}}>{isAddingToCart ? "Adding...":isAddedToCart?"Added to cart":"Add to cart"}</Text></MyButton>
}
               </View>


             </View>
   
             {/* Actions */}
             <View style={styles.actions}>
               <TouchableOpacity style={styles.actionButton} onPress={toggleLike}>
                 <Text style={styles.actionText}>
                  {likeLoading ? <ActivityIndicator/>:liked ?<FontAwesome name={"heart"}  color={"#ff0000"} size={24} />: <FontAwesome name="heart-o" size={24}/>} Like</Text>
               </TouchableOpacity>
               {onShowComments && <TouchableOpacity style={styles.actionButton} onPress={handleComment}>
                 <Text style={styles.actionText}><FontAwesome size={20} name="commenting-o"/> Comment</Text>
               </TouchableOpacity>}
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
    height: 400,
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
