import { StyleSheet } from "react-native";
import { Colors } from "../../../constants/Colors";

export const talentCatchStyles=StyleSheet.create({
    badge:{
        padding:5,
        backgroundColor:Colors.lightGray,
        borderRadius:5,
        // width:50,
        alignSelf:"flex-start",
        textAlign:"center",
        display:"flex",
        alignItems:"center",
        justifyContent:"center"
    }
});