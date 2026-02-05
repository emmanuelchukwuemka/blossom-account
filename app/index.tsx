import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../Redux/store";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type IndexScreenNavigationProp = NativeStackNavigationProp<any>;

const IndexScreen = () => {
    const navigation = useNavigation<IndexScreenNavigationProp>();
    const isLoggedIn = useSelector((state: RootState) => state.userSlice.isLoggedIn);

    useEffect(() => {
        if (isLoggedIn) {
            navigation.replace("home");
        } else {
            navigation.replace("login");
        }
    }, [isLoggedIn, navigation]);

    return null; // This screen doesn't render anything, just redirects
};

export default IndexScreen;