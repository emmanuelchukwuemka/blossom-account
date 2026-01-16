import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native'
import React, { useState } from 'react'
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault'
import useNavHeight from 'bloomzonlive/hooks/useNavHeight'
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors'
import { Colors } from 'bloomzonlive/constants/Colors'
import { useRouter } from 'expo-router'

// Mock profile data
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

interface PostProfile {
  id: number;
  uid: string;
  user: string;
  profilePic: string;
  profileCover: string;
  followers: string[];
  following: string[];
  reviews: { user: string; text: string; createdAt: string; updatedAt: string }[];
  location: string;
  occupation: string;
  publicName: string;
}

const EditProfile: React.FC = () => {
  const height = useNavHeight();
  const router = useRouter();

  const [formData, setFormData] = useState({
    publicName: mockProfile.publicName,
    publicInfo: '',
    occupation: mockProfile.occupation,
    location: mockProfile.location,
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    // Prepare data to submit to endpoint
    const profileData: PostProfile = {
      id: mockProfile.id,
      uid: mockProfile.uid,
      user: mockProfile.user,
      profilePic: mockProfile.profilePic,
      profileCover: mockProfile.profileCover,
      followers: mockProfile.followers,
      following: mockProfile.following,
      reviews: mockProfile.reviews,
      location: formData.location,
      occupation: formData.occupation,
      publicName: formData.publicName,
    };

    // Log data for debugging
    console.log('Profile data to submit:', JSON.stringify(profileData, null, 2));

    // TODO: Replace with actual API call
    // try {
    //   const response = await fetch('YOUR_ENDPOINT_URL', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(profileData),
    //   });
    //   const result = await response.json();
    //   if (response.ok) {
    //     Alert.alert('Success', 'Profile updated successfully!');
    //     router.back();
    //   }
    // } catch (error) {
    //   Alert.alert('Error', 'Failed to update profile');
    // }

    // For now, show alert with data
    Alert.alert(
      'Profile Data Ready',
      JSON.stringify(profileData, null, 2),
      [
        { text: 'OK', onPress: () => router.back() }
      ]
    );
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
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>Save</Text>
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