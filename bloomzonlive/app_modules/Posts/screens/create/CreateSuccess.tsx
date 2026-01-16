import { View, Text, Image, TouchableOpacity, Linking } from 'react-native'
import React from 'react'
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors'
import useNavHeight from 'bloomzonlive/hooks/useNavHeight';
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault';
import { Colors } from 'bloomzonlive/constants/Colors';
import globStyle from 'bloomzonlive/glob/style';
import { useLocalSearchParams, useRouter } from 'expo-router';

const CreateSuccess = () => {
    const height = useNavHeight();
    const { file } = useLocalSearchParams() as any;
    const router = useRouter();

    const handleCommunityGuidelines = () => {
        Linking.openURL('https://bloomzon.com/terms');
    };

    const handleClose = () => {
        router.push("/(tabs)/home");
    };

    const handleGoToProfile = () => {
        // Navigate to profile page
        router.push('/posts/profile'); // Adjust this path according to your routing structure
    };

    console.log({file})
    return (
        <View style={{ flex: 1, backgroundColor: GENERAL }}>
            <View style={{ height }} />
            <SearchInputDefault allowBack />
            <View style={{ height: 20 }} />
            <View style={{ flex: 1, backgroundColor: Colors.white }}>
                <View style={{ height: 30 }} />
                
                {/* Image Section */}
                <View style={[globStyle.justifyCenter, globStyle.flexItem, { height: 200 }]}>
                    <Image
                        source={{ uri: file }}
                        style={{ width: "90%", height: "100%", borderRadius: 10 }}
                        resizeMode="cover"
                    />
                </View>

                <View style={{ height: 30 }} />

                {/* Success Message */}
                <Text style={{ 
                    fontSize: 24, 
                    fontWeight: 'bold', 
                    textAlign: 'center',
                    paddingHorizontal: 20 
                }}>
                    Post submitted successfully
                </Text>

                <View style={{ height: 15 }} />

                {/* Description with link */}
                <View style={{ paddingHorizontal: 40 }}>
                    <Text style={{ 
                        textAlign: 'center', 
                        fontSize: 14, 
                        color: '#666',
                        lineHeight: 20 
                    }}>
                        We'll review your post and publish it if it aligns with our{' '}
                        <Text 
                            onPress={handleCommunityGuidelines}
                            style={{ color: '#00BCD4', textDecorationLine: 'underline' }}
                        >
                            Community Guidelines
                        </Text>
                        . You can view all your created posts from the private section of your profile page.
                    </Text>
                </View>

                <View style={{ flex: 1 }} />

                {/* Buttons */}
                <View style={{ paddingHorizontal: 20, paddingBottom: 30 }}>
                    <TouchableOpacity
                        onPress={handleClose}
                        style={{
                            backgroundColor: '#FF9800',
                            paddingVertical: 15,
                            borderRadius: 8,
                            marginBottom: 15
                        }}
                    >
                        <Text style={{ 
                            color: Colors.white, 
                            textAlign: 'center', 
                            fontSize: 16,
                            fontWeight: '600'
                        }}>
                            Close
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleGoToProfile}
                        style={{
                            backgroundColor: Colors.white,
                            paddingVertical: 15,
                            borderRadius: 8,
                            borderWidth: 2,
                            borderColor: '#FF9800'
                        }}
                    >
                        <Text style={{ 
                            color: '#FF9800', 
                            textAlign: 'center', 
                            fontSize: 16,
                            fontWeight: '600'
                        }}>
                            Go to your profile
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default CreateSuccess