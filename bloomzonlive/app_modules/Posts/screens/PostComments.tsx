import { View, Text, Platform, ToastAndroid, Alert, FlatList } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useLocalSearchParams } from 'expo-router'
import { getErrorMessage, parse } from 'bloomzonlive/logics/date';
import { Post } from '../types/post.types';
import { router } from 'expo-router';
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors';
import { StatusBar } from 'react-native';
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault';
import useNavHeight from 'bloomzonlive/hooks/useNavHeight';
import PostItem from '../components/postItem';
import Header from 'bloomzonlive/app_modules/bloomzon-trueview/components/Header';
import { TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import globStyle from 'bloomzonlive/glob/style';
import { Colors } from 'bloomzonlive/constants/Colors';
import { ReelsComments } from 'bloomzonlive/app_modules/bloomzon-reels/types/reels.types';
import { bloomzonSellerAppApi } from 'bloomzonlive/configs/sellerAppApi';
import useUser from 'bloomzonlive/hooks/useUser';
import { bloomzonlive_api } from 'bloomzonlive/configs/api';
import { avater } from 'bloomzonlive/app_modules/bloomzon-reels/screens/BloomzonReels';
import { BloomzonTvAppState, CommonUser, setReplyComment } from 'bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice';
import useLiveComments from 'bloomzonlive/app_modules/bloomzon-live/hooks/useLiveComments';
import CommentList from 'bloomzonlive/app_modules/bloomzon-reels/components/comments/CommentList';
import CommentInput from 'bloomzonlive/app_modules/bloomzon-reels/components/comments/CommentInput';
import { AlphaToNumerics } from 'util/func/AlphaToNumerics';
import { useDispatch, useSelector } from 'react-redux';
import PostServices from './profile/posts.services';
import Spinner from 'util/custom/Spinner';

const PostComments:React.FC= () => {
    const {post:postData}=useLocalSearchParams();
    const [post,setPost]=useState<Post|null>(null);
    const {user,token}=useUser();
    const [comments,setComments]=useState<ReelsComments[]>([]);
    const [loadingComments,setLoadingComments]=useState<boolean>(false);

  const { replyComment } = useSelector(
    (root: { bloomzontv: BloomzonTvAppState }) => root.bloomzontv
  );
 const loadComments=async (noCommentsLoading?:boolean)=>{
        try{
            if(!noCommentsLoading)setLoadingComments(true);
          const res=await bloomzonlive_api.get("/comments/"+AlphaToNumerics(post?.uid));
           setComments(res.data.comments.reverse());
          if(post && post.comments !== res.data.comments.length) PostServices.updatePost(post.id.toString(),{comments:res.data.comments.length})
        }
        catch(err:any){
          console.log('get comments err',err.response.data);
        }
        finally{
            setLoadingComments(false);
        }
    }
    const dispatch=useDispatch();
      const handleCommentSubmit=async (text:string)=>{
          try{
        const data={
            userId: user?.id?.toString(),
          parentId: AlphaToNumerics(post.uid),///default
          profilePicture: (user as CommonUser).picture|| avater,
          username: ((user as any)?.name|| (user as CommonUser).first_name+" "+(user as CommonUser).last_name) || "unknown",
          content:text,
          isStreamer:false,
          ...replyComment ? {replyId:replyComment.id.toString()}:{},
          likes: [],
        }
       if(replyComment){
        dispatch(setReplyComment(null));
       }
        const res=await bloomzonlive_api.post("/comments/",{
          ...data
        },{
          headers:{
            "Authorization":"Bearer "+token
          }
        })
// console.log(res.data);
       loadComments(true);
        
        if(Platform.OS==="android")ToastAndroid.show("Comment posted successfully",ToastAndroid.SHORT);
        else{
           Alert.alert("Success",'Comment posted successfully.');
        
        }
          }
          catch(err:any){
            console.log(err.response.data);
        Alert.alert("Error",getErrorMessage(err));
          }
          finally{
        
          }
        }
    
 
    

    useEffect(()=>{
        if(postData){
            setPost(parse(postData))
        }
        else{
            router.back();
        }
    },[postData]);
useEffect(()=>{
if(post){
    loadComments();
}
},[post])
   


const h=useNavHeight();
  return (
     <View style={{flex:1,backgroundColor:GENERAL}}>
       <StatusBar backgroundColor={GENERAL} barStyle="light-content" />
       <View style={{height:h}}/>
         <View style={{padding:10}}>
         <View style={[globStyle.flexItem,globStyle.flexBetween,{
            padding:10
         }]}>
            <TouchableOpacity onPress={()=>router.back()}>
                <FontAwesome5 name="arrow-left" size={16} color="black"/>
            </TouchableOpacity>
            <Text style={{
    fontWeight:"bold",
    fontSize:20
}}>Comments</Text>
<View/>
         </View>
 </View>

{/* header end */}
<FlatList
data={[1]}
renderItem={()=>{

return <>
<View style={{backgroundColor:Colors.white}}> 

{post && <PostItem  item={post}/>}

{loadingComments ? <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
    <Text style={{fontSize:14,textAlign:"center",color:Colors.darkGray}}> <Spinner size={20}/></Text>
    </View>:


      <CommentList comments={comments} />}
      <View style={{height:50}}/>


          <CommentInput allowModal onSend={(text)=>{
            console.log(text)
            handleCommentSubmit(text);
          }} />

      <View style={{height:150}}/>

</View>
</>
}}
/>
    </View>
  )
}

export default PostComments