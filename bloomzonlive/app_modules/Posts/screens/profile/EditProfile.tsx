import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault'
import useNavHeight from 'bloomzonlive/hooks/useNavHeight'
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors'
import { Colors } from 'bloomzonlive/constants/Colors'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { PostProfile } from '../../types/post.types'
import { parse } from 'bloomzonlive/logics/date'
import PostProfileServices from './profile.services'
import Spinner from 'util/custom/Spinner'




const EditProfile: React.FC = () => {
  const height = useNavHeight();
  const router = useRouter();

  const {profile:data}=useLocalSearchParams();
  const [profile,setProfile]=useState<PostProfile>(parse(data as any))


  useEffect(()=>{
if(data && !profile){
  setProfile(parse(data));
}
  },[data]);

  const [formData, setFormData] = useState({
    publicName: profile.publicName,
    publicInfo: profile?.publicInfo||"",
    occupation: profile.occupation,
    location: profile.location,
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const [saving,setSaving]=useState<boolean>(false);

  const handleSave = async () => {
    try{
    setSaving(true);
    // Prepare data to submit to endpoint
    const profileData: Partial<PostProfile> = {
      location: formData.location,
      occupation: formData.occupation,
      publicInfo:formData?.publicInfo,
      publicName: formData.publicName,

    }
    const res=await PostProfileServices.updateProfile(profile?.uid,profileData);
    if(res){
      Alert.alert("Success","Profile details updated successfully",[
        {
          text:"Finished",
          isPreferred:true,
          onPress:()=>{
            router.replace("/posts/profile")
          }
        },{
          text:"Keep editing",
          onPress:()=>{
            
          }
        }
      ]);
    }
else{

}
    }
    catch{
      Alert.alert("Failed to save changes","Unabled to save your profile changes",[
        {
          text:"Try again",
          onPress:()=>{
            handleSave();
          }
        },
        {
          text:"later",
          onPress:()=>{
            
          }
        }
      ]);
    }
    finally{
      setSaving(false)
    }

  };

  const handlePrivacySettings = () => {
    // Navigate to privacy settings
    router.push("/(view)/Terms")
  };

  return (
    <View style={{ flex: 1, backgroundColor: GENERAL }}>
      <View style={{ height }} />
      <SearchInputDefault allowBack />
      <View style={{ height: 20 }} />
      <View style={{ backgroundColor: Colors.white, flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Edit your profile</Text>
          <TouchableOpacity onPress={handlePrivacySettings}>
            <Text style={styles.privacyLink}>Privacy Settings</Text>
          </TouchableOpacity>
        </View>

        <ScrollView 
          style={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* Public Name */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Your public name</Text>
            <TextInput
              style={styles.input}
              value={formData.publicName}
              onChangeText={(value) => handleChange('publicName', value)}
              placeholder="Imobighe Vanzekin"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Public Information */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Your public information</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.publicInfo}
              onChangeText={(value) => handleChange('publicInfo', value)}
              placeholder="Tell us about yourself"
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Occupation */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Occupation</Text>
            <TextInput
              style={styles.input}
              value={formData.occupation}
              onChangeText={(value) => handleChange('occupation', value)}
              placeholder="Bloomzon Shopping Association"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Location */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Location</Text>
            <TextInput
              style={styles.input}
              value={formData.location}
              onChangeText={(value) => handleChange('location', value)}
              placeholder="Tell us about your location"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Privacy Notice */}
          <View style={styles.noticeContainer}>
            <Text style={styles.noticeText}>
              Your public profile page will display your public information. We ensure that your browsing or purchase
              history on Bloomzon remains private. It's important to note that Bloomzon will never request your account
              login, password, billing details, or any other account information through your Public Profile Page.
            </Text>
          </View>

          {/* Save Button */}
          <TouchableOpacity 
            style={[styles.saveButton,{
              opacity:saving?  0.5:1
            }]}
            onPress={handleSave}
          >
            {saving ? <Text>{"Saving..."}<Spinner size={20}/></Text>:<Text style={styles.saveButtonText}>Save</Text>}

          </TouchableOpacity>

          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  privacyLink: {
    fontSize: 14,
    color: '#00BCD4',
    fontWeight: '600',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  fieldContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#000',
    backgroundColor: Colors.white,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  noticeContainer: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 24,
  },
  noticeText: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
  },
  saveButton: {
    backgroundColor: '#FF9800',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EditProfile;