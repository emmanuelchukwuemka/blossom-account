import { View, ImageBackground, StyleSheet, TouchableOpacity, Image, Alert, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import Feather from '@expo/vector-icons/Feather';
import * as ImagePicker from 'expo-image-picker';
import { ReelUserProfile } from '../../types/reels.profile';
import useUser from '../../../hooks/useUser';
import { Colors } from '../../../constants/Colors';

interface Props {
  profile: ReelUserProfile,
}

const Banner: React.FC<Props> = ({ profile }) => {
  const [coverPhoto, setCoverPhoto] = useState(profile.coverPhoto);
  const [profilePicture, setProfilePicture] = useState(profile.profilePicture);


  const [updating,setUpdating]=useState<boolean>(false);
  const [error,setError]=useState<string>("");
  const {user}=useUser();
  const token=user?.token||""
  return (
    <View style={styles.container}>
      <ImageBackground
        style={{ width: "100%", height: "100%", backgroundColor: 'black' }}
        source={coverPhoto ? { uri: coverPhoto } : undefined}
      >

        <View style={styles.avaterContainer}>
          <View style={styles.avaterInnerContainer}>
            <Image
              style={styles.avater}
              source={profilePicture ? { uri: profilePicture } : undefined}
            />
           
          </View>
        </View>
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  avaterContainer: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: "center",
    marginTop: 25,
    position: "absolute",
    bottom: 0,
    marginLeft:20
  },
  avaterInnerContainer: {
    position: 'relative',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "red",
    transform: [{ translateY: 50 }],
  },
  avater: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.white
  },
  container: {
    width: "100%",
    height: 200
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: 10,
    right: 10
  },
  profileCameraIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 10,
    right: -10
  }
})

export default Banner;
