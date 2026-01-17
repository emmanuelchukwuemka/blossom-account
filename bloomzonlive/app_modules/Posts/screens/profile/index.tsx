import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, Dimensions } from 'react-native'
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
import { PostProfile  as PostProfileProps} from '../../types/post.types'
import MyButton from 'bloomzonlive/utils/button'
import { CommonUser } from 'bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice'

const { width } = Dimensions.get('window');

// Mock data
const mockProfile = {
  id: 1,
  uid: 'user_12345',
  user: 'Imobighe',
  profilePic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
  profileCover: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&h=200&fit=crop',
  followers: [],
  following: Array(15).fill('user_'),
  reviews: [],
  location: '',
  occupation: 'Bloomzon Shopping Association',
  publicName: 'Imobighe',
};

const mockPosts = [
  {
    id: 1,
    uid: 'user_12345',
    user: 'Imobighe',
    userImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    productImage: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
    productId: 101,
    extraVideoUrl: '',
    extraPostUrl: '',
    title: 'Null',
    price: 0,
    size: '',
    likes: 319,
    comments: 0,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  }
];

const PostProfile: React.FC = () => {
  const height = useNavHeight();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('posts');
  const [loading,setLoading]=useState<boolean>(true);
  const [error,setError]=useState<string>("");
  const [profile,setProfile]=useState<PostProfileProps>();
  const {user}=useUser();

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
    router.push('/posts/edit-profile'); // Adjust path as needed
  };


useEffect(()=>{
  if(user){
    fetchProfileDetails(user?.id.toString());
  }
},[user]);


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
</View>:<ScrollView showsVerticalScrollIndicator={false}>
          {/* Cover Photo */}
          <View style={styles.coverContainer}>
            <View style={styles.coverPhoto}>
              <TouchableOpacity style={styles.coverCameraButton}>
                <Ionicons name="camera" size={24} color="white" />
              </TouchableOpacity>
            </View>

            {/* Profile Picture */}
            <View style={styles.profilePicContainer}>
              <Image
                source={{ uri: mockProfile.profilePic }}
                style={styles.profilePic}
              />
              <TouchableOpacity style={styles.profileCameraButton}>
                <Ionicons name="camera" size={20} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Profile Info */}
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{mockProfile.user}</Text>
            <Text style={styles.occupation}>{mockProfile.occupation}</Text>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.createReviewButton}>
                <Text style={styles.createReviewText}>Create review</Text>
              </TouchableOpacity>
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
                <Text style={styles.statNumber}>0</Text>
                <Text style={styles.statLabel}>Likes</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>0</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{mockProfile.following.length}</Text>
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
            <View style={styles.postsGrid}>
              {mockPosts.map((post) => (
                <View key={post.id} style={styles.postItem}>
                  <Image
                    source={{ uri: post.productImage }}
                    style={styles.postImage}
                  />
                  <TouchableOpacity style={styles.moreButton}>
                    <Ionicons name="ellipsis-vertical" size={20} color="#666" />
                  </TouchableOpacity>
                  <View style={styles.postOverlay}>
                    <Text style={styles.postTitle}>{post.title}</Text>
                    <View style={styles.likesContainer}>
                      <Ionicons name="heart" size={16} color="white" />
                      <Text style={styles.likesText}>{post.likes}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}

          {activeTab === 'reviews' && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No reviews yet</Text>
            </View>
          )}
        </ScrollView>}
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