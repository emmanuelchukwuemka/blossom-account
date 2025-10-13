import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import MessageHeader from "../../components/MessageHeader";
import { useSelector } from "react-redux";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { M } from "../../components/Styles/style";

const Messages = () => {
  const [data, setData] = useState([]);
  const userID = useSelector((data:any) => data.appState.userID);

  const MessageList = ({ data }: { data: any[] }) => {
    const FilteredData = data.filter((data) => data.name != " ");

    if (FilteredData.length === 0) {
      return (
        <View style={style.emptyContainer}>
          <View style={style.iconContainer}>
            <MaterialCommunityIcons 
              name="message-text-outline" 
              size={60} 
              color="#D1D5DB" 
              style={style.icon}
            />
          </View>
          <Text style={style.emptyText}>No messages yet</Text>
          <Text style={style.emptySubText}>Start a conversation with a seller</Text>
        </View>
      )
    }

 
  };

  const FetchMessages = async () => {

  };

  useEffect(() => {
    FetchMessages();
  }, []);

  return (
    <View style={style.container}>
      <MessageHeader />
        <MessageList data={data} />
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: M(0.08),
    paddingBottom: M(0.04),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#ADE5E3',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  iconContainer: {
    backgroundColor: '#F3F4F6',
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    opacity: 0.8,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
})

export default Messages;
