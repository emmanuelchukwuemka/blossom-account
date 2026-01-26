import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import React, { useState, useEffect } from 'react';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { TrueViewStream } from '../types/trueview.types';
import { formatNumberToReadable } from '../../../logics/lib';
import { router } from 'expo-router';

const Skeleton = ({ style }: { style: any }) => {
  return <View style={[{ backgroundColor: "#f0f3f7ff" }, style]} />;
};

const HastoFollowCard: React.FC<{ 
  item: TrueViewStream; 
  large?: boolean;
  onLayout?: (height: number) => void;
}> = ({ item, large, onLayout }) => {
  const showVideo = async (item: TrueViewStream) => {
    router.push({
      pathname: "/(tabs)/bloomzon-trueview-replay",
      params: { item: JSON.stringify(item) }
    });
  };

  return (
    <View 
      style={[styles.cardWrapper, large && styles.largeCardWrapper]}
      onLayout={(e) => onLayout?.(e.nativeEvent.layout.height)}
    >
      <TouchableOpacity
        onPress={() => { showVideo(item) }}
        activeOpacity={0.9}
      >
        <Image
          source={{ uri: item?.coverUrl }}
          style={[styles.cardImage, large && styles.largeCardImage]}
        />
        <View style={styles.videoTag}>
          <Ionicons name="play" size={10} color="#fff" />
          <Text style={styles.videoTagText}>{item.duration || "00:00"}</Text>
        </View>
      </TouchableOpacity>
      
      <View style={styles.cardContent}>
        <Text style={styles.descriptionText} numberOfLines={2}>
          {item?.description}
        </Text>
        
        <View style={styles.userRow}>
          <View style={styles.userInfo}>
            <Image
              source={{ uri: item?.profile?.profilePicture }}
              style={styles.avatar}
            />
            <Text style={styles.username} numberOfLines={1}>
              {item?.profile?.pageName || item?.profile?.fullName}
            </Text>
          </View>
          
          <View style={styles.likes}>
            <FontAwesome name="thumbs-o-up" size={13} color="#666" />
            <Text style={styles.likeCount}>{formatNumberToReadable(item?.likesCount)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export const JustForYouCardSkeleton: React.FC<{ large?: boolean }> = ({ large }) => {
  return (
    <View style={[styles.cardWrapper, large && styles.largeCardWrapper]}>
      <Skeleton style={[styles.cardImage, large && styles.largeCardImage]} />
      <View style={styles.cardContent}>
        <Skeleton style={{ width: '100%', height: 12, borderRadius: 4, marginBottom: 8 }} />
        <Skeleton style={{ width: '80%', height: 12, borderRadius: 4, marginBottom: 12 }} />
        <View style={styles.userRow}>
          <View style={styles.userInfo}>
            <Skeleton style={styles.avatar} />
            <Skeleton style={{ width: 80, height: 12, borderRadius: 4 }} />
          </View>
          <Skeleton style={{ width: 40, height: 12, borderRadius: 4 }} />
        </View>
      </View>
    </View>
  );
};

// True Masonry Layout - items flow to shortest column
export const MasonryVideoLayout: React.FC<{ 
  data: TrueViewStream[], 
  loading?: boolean 
}> = ({ data, loading }) => {
  const [leftColumn, setLeftColumn] = useState<TrueViewStream[]>([]);
  const [rightColumn, setRightColumn] = useState<TrueViewStream[]>([]);
  const [leftHeight, setLeftHeight] = useState(0);
  const [rightHeight, setRightHeight] = useState(0);

  useEffect(() => {
    // Reset and distribute items based on height
    const left: TrueViewStream[] = [];
    const right: TrueViewStream[] = [];
    let leftH = 0;
    let rightH = 0;

    data.forEach((item, index) => {
      // Estimate heights (adjust these values based on your content)
      const estimatedHeight = index % 3 === 0 ? 420 : 320; // Large vs small card estimate
      
      // Add to shorter column
      if (leftH <= rightH) {
        left.push(item);
        leftH += estimatedHeight;
      } else {
        right.push(item);
        rightH += estimatedHeight;
      }
    });

    setLeftColumn(left);
    setRightColumn(right);
    setLeftHeight(leftH);
    setRightHeight(rightH);
  }, [data]);

  if (loading) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.masonryContainer}>
          <View style={styles.column}>
            <JustForYouCardSkeleton large />
            <JustForYouCardSkeleton />
          </View>
          <View style={styles.column}>
            <JustForYouCardSkeleton />
            <JustForYouCardSkeleton large />
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.masonryContainer}>
        {/* Left Column */}
        <View style={styles.column}>
          {leftColumn.map((item, index) => {
            // Alternate large/small in each column for variety
            const isLarge = index % 2 === 0;
            return (
              <HastoFollowCard 
                key={`left-${index}`} 
                item={item} 
                large={isLarge}
                onLayout={(height) => {
                  // Optional: track actual heights for better distribution
                }}
              />
            );
          })}
        </View>
        
        {/* Right Column */}
        <View style={styles.column}>
          {rightColumn.map((item, index) => {
            // Offset pattern for right column
            const isLarge = index % 2 === 1;
            return (
              <HastoFollowCard 
                key={`right-${index}`} 
                item={item} 
                large={isLarge}
              />
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};

export default HastoFollowCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginLeft:-5,
    backgroundColor: '#fff',
  },
  masonryContainer: {
    flexDirection: 'row',
    padding: 5,
    gap: 5,
  },
  column: {
    flex: 1,
    gap: 10,
  },
  cardWrapper: {
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
  },
  largeCardWrapper: {
    // Larger cards
  },
  cardImage: {
    width: '100%',
    height: 220,
    backgroundColor: '#f0f0f0',
  },
  largeCardImage: {
    height: 320,
  },
  videoTag: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  videoTagText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  cardContent: {
    padding: 8,
  },
  descriptionText: {
    fontSize: 13,
    color: '#000',
    lineHeight: 18,
    marginBottom: 8,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e0e0e0',
    marginRight: 6,
  },
  username: {
    fontSize: 13,
    color: '#000',
    fontWeight: '500',
    flex: 1,
  },
  likes: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  likeCount: {
    fontSize: 12,
    color: '#666',
  },
});