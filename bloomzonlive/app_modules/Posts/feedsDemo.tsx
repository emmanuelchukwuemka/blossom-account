// ListingFeed.tsx
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { listings } from './demodata';

const ListingFeed: React.FC = () => {
  const handleAction = () => {
    Alert.alert('Coming Soon!',"This feature is still under development");
  };

  return (
    <View style={styles.container}>
      {listings.map((item) => (
        <View key={item.id} style={styles.card}>
          {/* Header */}
          <View style={styles.header}>
            <Image source={{ uri: item.userImage }} style={styles.userImage} />
            <View style={{ flex: 1 }}>
              <Text style={styles.userLine}>
                <Text style={styles.userName}>{item.user}</Text>
                <Text style={styles.sharedText}>
                  {' '}
                  shared their listings from their closet
                </Text>
              </Text>
              <Text style={styles.timeText}>Just now</Text>
            </View>
          </View>

          {/* Product Image */}
          <Image
            source={{ uri: item.productImage }}
            style={styles.productImage}
            resizeMode="cover"
          />

          {/* Product Details */}
          <View style={styles.details}>
            <Text style={styles.title}>{item.title}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>${item.price}</Text>
              <Text style={styles.size}>Size: {item.size}</Text>
            </View>
            <View style={styles.statsRow}>
              <View style={styles.likes}>
                <Text style={styles.icon}>❤️</Text>
                <Text style={styles.statText}>{item.likes}</Text>
              </View>
              <Text style={styles.statText}>{item.comments} Comments</Text>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionButton} onPress={handleAction}>
              <Text style={styles.actionText}>🤍 Like</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleAction}>
              <Text style={styles.actionText}>💬 Comment</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleAction}>
              <Text style={styles.actionText}>🔄 Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
};

export default ListingFeed;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
  },
  userImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  userLine: {
    fontSize: 14,
  },
  userName: {
    fontWeight: '600',
    color: '#000',
  },
  sharedText: {
    color: '#666',
    fontWeight: '400',
  },
  timeText: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  productImage: {
    width: '100%',
    height: 500,
    backgroundColor: '#f0f0f0',
  },
  details: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginRight: 12,
  },
  size: {
    fontSize: 14,
    color: '#ff8c00',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likes: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 16,
    marginRight: 4,
  },
  statText: {
    fontSize: 14,
    color: '#666',
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  actionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
});
