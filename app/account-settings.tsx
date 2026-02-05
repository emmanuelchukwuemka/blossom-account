import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../Redux/store";
import { AppDispatch } from "../Redux/store";
import { setUserData } from "../Redux/slices/userSlice";
import { getData } from "../services/login/apiRequests";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type AccountSettingsNavigationProp = NativeStackNavigationProp<any>;

const AccountSettings = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation<AccountSettingsNavigationProp>();
    const userToken = useSelector((state: RootState) => state.userSlice.token);
    const userId = useSelector((state: RootState) => state.userSlice.id);
    const userData = useSelector((state: RootState) => state.userSlice.data);
    const [loading, setLoading] = useState(false);

    const handleGetUserData = async () => {
        if (userId) {
            setLoading(true);
            try {
                const response = await getData(`user/get-user/${userId}`, userToken, setLoading, false);
                if (response) {
                    dispatch(setUserData(response.data || {}));
                }
            } catch (error) {
                console.error('Error fetching user data:', error);
            } finally {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        handleGetUserData();
    }, [userId]);

    const settingsSections = [
        {
            title: "Account Management",
            items: [
                { name: "Profile", route: "Profile" },
                { name: "Security", route: "Security" },
                { name: "Privacy", route: "Privacy" }
            ]
        },
        {
            title: "Preferences",
            items: [
                { name: "Notifications", route: "Notifications" },
                { name: "Theme", route: "Theme" },
                { name: "Language", route: "Language" }
            ]
        }
    ];

    const handleLogout = () => {
        dispatch(setUserData({}));
        dispatch({ type: 'userSlice/resetUserDataState' });
        navigation.replace("Login");
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Account Settings</Text>
                {userData && userData.name && (
                    <Text style={styles.userName}>{userData.name}</Text>
                )}
            </View>

            {settingsSections.map((section, index) => (
                <View key={index} style={styles.section}>
                    <Text style={styles.sectionTitle}>{section.title}</Text>
                    {section.items.map((item, itemIndex) => (
                        <TouchableOpacity
                            key={itemIndex}
                            style={styles.settingItem}
                            onPress={() => navigation.navigate(item.route as never)}
                        >
                            <Text style={styles.settingText}>{item.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            ))}

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20
    },
    header: {
        marginBottom: 30,
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10
    },
    userName: {
        fontSize: 16,
        color: '#666'
    },
    section: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 15,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15
    },
    settingItem: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0'
    },
    settingText: {
        fontSize: 16,
        color: '#333'
    },
    logoutButton: {
        backgroundColor: '#ff4444',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20
    },
    logoutText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold'
    }
});

export default AccountSettings;