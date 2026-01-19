import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";
import React, { useMemo, useState } from "react";
import useNavHeight from "bloomzonlive/hooks/useNavHeight";
import { Colors } from "bloomzonlive/constants/Colors";
import SearchInputDefault from "bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault";
import { useLocalSearchParams } from "expo-router";
import { parse, safeParseObjectProps } from "bloomzonlive/logics/date";
import { TrueViewLiveSession } from "../types/trueview.types";
import { bloomzonlive_api } from "bloomzonlive/configs/api";
import useUser from "bloomzonlive/hooks/useUser";
import { GENERAL } from "../constant/colors";

const ReportTrueview:React.FC = () => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
const {data}=useLocalSearchParams() as any;
const trueview=useMemo(()=>parse(data),[data]) as TrueViewLiveSession;

const {user,token}=useUser();


const updateTrueView = async (moreOptions: object) => {
  try {
    if (!user?.id) {
      return Alert.alert("Error", "You must login to perform this action");
    }

    await bloomzonlive_api.put(
      `/trueview/${trueview?.id}`,
      {
        moreOptions: {
          ...safeParseObjectProps(moreOptions),
        },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch (err: any) {
    console.log(err);
    throw err;
  }
};


  const nav = useNavHeight();
const submitReport = async () => {
  if (!message.trim()) {
    return Alert.alert("Error", "Please enter your message");
  }

  if (!trueview) return;

  try {
    setLoading(true);

    const updatedMoreOptions = {
      ...trueview.moreOptions,
      reports: [
        ...(trueview.moreOptions?.reports || []),
        {
          reason: message,
          userId: user?.id.toString(),
          createdAt: new Date().toISOString(),
        },
      ],
    };

    await updateTrueView(updatedMoreOptions);

    Alert.alert("Success", "Your report has been submitted successfully");
    setMessage("");
  } catch (err) {
    console.log(err);
    Alert.alert("Error", "Something went wrong, please try again");
  } finally {
    setLoading(false);
  }
};

  return (

    <View style={{flex:1, backgroundColor:GENERAL}}>
      <View style={{height:nav,backgroundColor:Colors.color}}/>
      <View style={{padding:10}}>

      <SearchInputDefault allowBack/> 
      </View>
      <ScrollView
        contentContainerStyle={{ padding: 16 ,backgroundColor:Colors.white,flex:1}}
        keyboardShouldPersistTaps="handled"
      >
        {/* Report / Question Input */}
        <View style={styles.card}>
          <Text style={styles.title}> Report an Issue</Text>

          <TextInput
            style={styles.input}
            placeholder="Write your message here..."
            multiline
            value={message}
            onChangeText={setMessage}
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={[
              styles.button,
              { opacity: loading || !message.trim() ? 0.6 : 1 },
            ]}
            disabled={loading || !message.trim()}
            onPress={submitReport}
          >
            <Text style={styles.buttonText}>
              {loading ? "Submitting..." : "Submit"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default ReportTrueview;


const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  input: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: "#333",
    marginBottom: 12,
  },
  button: {
    backgroundColor: Colors.color,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});
