import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, Dimensions, ImageBackground, Alert, ActivityIndicator, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault'
import useNavHeight from 'bloomzonlive/hooks/useNavHeight'
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors'
import { Colors } from 'bloomzonlive/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import Spinner from 'util/custom/Spinner'
import globStyle from 'bloomzonlive/glob/style'
import { getErrorMessage } from 'bloomzonlive/logics/date'
import PostProfileServices from './profile.services'
import useUser from 'bloomzonlive/hooks/useUser'
import { Post, PostProfile  as PostProfileProps} from '../../types/post.types'
import MyButton from 'bloomzonlive/utils/button'
import { CommonUser } from 'bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice'
import handleSelectPhoto from 'util/func/selectPhoto'
import { uploadImage } from 'bloomzonlive/logics/uploadImage'
import PostServices from './posts.services'
import ProfilePostCardItem from './profilePostCardItem'
const { width } = Dimensions.get('window');


const PostProfile: React.FC = () => {
  const height = useNavHeight();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('posts');
  const [loading,setLoading]=useState<boolean>(true);
  const [error,setError]=useState<string>("");
  const [profile,setProfile]=useState<PostProfileProps>();
  const {user}=useUser();
  const [updatingCover,setUpdatingCover]=useState<boolean>(false);
  const [selectedCoverPhoto,setSelectedCoverPhoto]=useState<string>("");
  const [selectedProfilePicture,setSelectedProfilePicture]=useState<string>("");
  const [loadingPosts,setLoadingPosts]=useState<boolean>(true);
  const [posts,setPosts]=useState<Post[]>([]);
  const [likes,setLikes]=useState<number>(0);

  const [loadingPostsError,setLoadingPostsError]=useState<string>("");
const fetchPosts=async (userId:string)=>{
  try{
    setLoadingPosts(true);
setLoadingPostsError("");
const data=await PostServices.getPostByUserId(userId);
setPosts(data);
if(Array.isArray(data)){
  data.map((p)=>{
    setLikes((oldLike)=>oldLike+(p.likes||0))
  })
}
  }
  catch(err:any){
setLoadingPostsError(getErrorMessage(err));
  }
  finally{
setLoadingPosts(false);
  }
}
  const fetchProfileDetails=async (userId:string)=>{
    try{
      setError("");
      setLoading(true);
      const data=await PostProfileServices.getProfileByUserId(userId,user as CommonUser);
      if(data)setProfile(data);
      else {
      setError("Profile data not found please try again")
      }
    }
    catch(err:any){
setError(getErrorMessage(err));
    }
    finally{
      setLoading(false);
    }
  }
  const handleEditProfile = () => {
    router.push({pathname:'/posts/edit-profile',
      params:{profile:JSON.stringify(profile)}
    }); // Adjust path as needed
  };


useEffect(()=>{
  if(user){
    fetchProfileDetails(user?.id.toString());
    fetchPosts(user.id.toString());
  }
},[user]);

//sync uploaad
useEffect(()=>{
if(selectedCoverPhoto && profile){
  (async ()=>{
try{
setUpdatingCover(true);
const {url}=await uploadImage(selectedCoverPhoto);
const updatedProfile=await PostProfileServices.updateProfile(profile?.uid,{
  profileCover:url
});
if(updatedProfile){
  setProfile(updatedProfile);
  setSelectedCoverPhoto("")
}
}
catch(err:any){

}
finally{
  setUpdatingCover(false);
}
  })()
}
},[selectedCoverPhoto,profile]);
const [updatingProfilePic,setUpdatingProfilePic]=useState<boolean>(false);
useEffect(()=>{
if(selectedProfilePicture && profile){
  (async ()=>{
try{

setUpdatingProfilePic(true);
const {url}=await uploadImage(selectedProfilePicture);
const updatedProfile=await PostProfileServices.updateProfile(profile?.uid,{
  profilePic:url
});
if(updatedProfile){
  setProfile(updatedProfile);
  setSelectedProfilePicture("")
}
}
catch(err:any){
Alert.alert("Something went wrong","Failed to update profile photo for your post profile please try again!")
}
finally{
setUpdatingProfilePic(false);
}
  })()
}
},[selectedProfilePicture,profile]);





  return (
    <View style={{ flex: 1, backgroundColor: GENERAL }}>
      <View style={{ height }} />
      <SearchInputDefault allowBack />
      <View style={{ height: 20 }} />
      <View style={{ backgroundColor: Colors.white, flex: 1 }}>
        {loading ?<View style={[{flex:1},globStyle.flexItem,globStyle.flexCenter]}>
          
          <Spinner size={30}/>
          </View>:error? <View style={[
{flex:1,backgroundColor:Colors.white},
  globStyle.flexItem,
  globStyle.alignCenter,
  globStyle.flexCenter
]}>
<View>
  <Text style={{
    padding:10
  }}>
    {error}
  </Text>
  <MyButton onPress={()=>{
   if(user) fetchProfileDetails(user?.id.toString() as string);
  }} style={{backgroundColor:Colors.yellow,borderRadius:10}}><Text style={{color:"white"}}>Retry</Text></MyButton>
</View>
</View>:<FlatList showsVerticalScrollIndicator={false}  data={[1]}
renderItem={()=>{
  return <>
  
 
          {/* Cover Photo */}
          <View style={styles.coverContainer}>
            <ImageBackground source={{uri:selectedCoverPhoto||profile?.profileCover}} style={[styles.coverPhoto,{
            
            }]}>
              <TouchableOpacity onPress={()=>{
                if(updatingCover)return
                handleSelectPhoto(setSelectedCoverPhoto,[2,1]);
              }} style={styles.coverCameraButton}>
                {updatingCover ? <Spinner color='white' size={24}/>:<Ionicons name="camera" size={24} color="white" />}

              </TouchableOpacity>
            </ImageBackground>

            {/* Profile Picture */}
            <View style={styles.profilePicContainer}>
              <Image
                source={{ uri: selectedProfilePicture||profile.profilePic }}
                style={styles.profilePic}
              />
              <TouchableOpacity onPress={()=>{
                if(updatingProfilePic)return
                handleSelectPhoto(setSelectedProfilePicture);
              }} style={styles.profileCameraButton}>
                {updatingProfilePic ? <ActivityIndicator size={20} color={"white"}/>:<Ionicons name="camera" size={20} color="white" />}
              </TouchableOpacity>
            </View>
          </View>

          {/* Profile Info */}
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{profile.publicName}</Text>
            <Text style={styles.occupation}>{profile.occupation}</Text>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              {/* <TouchableOpacity style={styles.createReviewButton}>
                <Text style={styles.createReviewText}>Create review</Text>
              </TouchableOpacity> */}
              <TouchableOpacity 
                style={styles.editProfileButton}
                onPress={handleEditProfile}
              >
                <Text style={styles.editProfileText}>Edit your profile</Text>
              </TouchableOpacity>
            </View>

            {/* Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{likes}</Text>
                <Text style={styles.statLabel}>Likes</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{profile?.followers?.length}</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{profile.following.length}</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>
            </View>
          </View>

          {/* Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'posts' && styles.activeTab]}
              onPress={() => setActiveTab('posts')}
            >
              <Text style={[styles.tabText, activeTab === 'posts' && styles.activeTabText]}>
                Posts
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'reviews' && styles.activeTab]}
              onPress={() => setActiveTab('reviews')}
            >
              <Text style={[styles.tabText, activeTab === 'reviews' && styles.activeTabText]}>
                Reviews
              </Text>
            </TouchableOpacity>
          </View>

          {/* Posts Grid */}
          {activeTab === 'posts' && (
            <>
            {loadingPostsError && <View>
              <Text style={[{fontStyle:"italic",textAlign:"center",padding:14}]}>{loadingPostsError}</Text>
              </View>}
              {loadingPosts && <View style={[globStyle.padding10,globStyle.flexItem,globStyle.flexCenter]}>
                <ActivityIndicator/></View>}
       
           <FlatList
  data={posts}
  keyExtractor={(item, index) => index.toString()}
  numColumns={2}
  showsVerticalScrollIndicator={false}
  columnWrapperStyle={{
    justifyContent: "space-between", // spacing between the two items
  }}
  renderItem={({ item }) => (
    <ProfilePostCardItem post={item} />
  )}
/>
            </>
          )}

          {activeTab === 'reviews' && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No reviews yet</Text>
            </View>
          )}
        </>}}/>}
        
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  coverContainer: {
    position: 'relative',
    marginBottom: 60,
  },
  coverPhoto: {
    height: 120,
    backgroundColor: '#E5E7EB',
  },
  coverCameraButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 8,
    borderRadius: 20,
  },
  profilePicContainer: {
    position: 'absolute',
    bottom: -50,
    left: 20,
  },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: Colors.white,
  },
  profileCameraButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#666',
    padding: 8,
    borderRadius: 20,
  },
  profileInfo: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  occupation: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  createReviewButton: {
    flex: 1,
    backgroundColor: '#FF9800',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  createReviewText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
  editProfileButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  editProfileText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginTop: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#FF9800',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#FF9800',
  },
  postsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  postItem: {
    width: (width - 32) / 2,
    margin: 8,
    position: 'relative',
  },
  postImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
  },
  moreButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: Colors.white,
    padding: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  postTitle: {
    color: Colors.white,
    fontSize: 12,
  },
  likesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  likesText: {
    color: Colors.white,
    fontSize: 12,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#666',
    fontSize: 14,
  },
});

export default PostProfile;

export const postProfileStyle=styles;