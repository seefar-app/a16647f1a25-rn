import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { MessageSkeleton } from '@/components/ui/Skeleton';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { formatDistanceToNow } from 'date-fns';

export default function MessagesScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { matches, conversations } = useStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'messages' | 'matches'>('messages');

  const newMatches = matches.filter(m => m.status === 'matched');
  const activeConversations = conversations.filter(c => c.messages.length > 0);

  const filteredConversations = activeConversations.filter(c =>
    c.match.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderNewMatch = ({ item, index }: { item: typeof matches[0]; index: number }) => (
    <Animated.View entering={FadeInRight.delay(100 * index).duration(400)}>
      <Pressable
        style={styles.newMatchItem}
        onPress={() => router.push(`/chat/${item.id}`)}
      >
        <Avatar
          source={item.user.avatar}
          name={item.user.name}
          size="lg"
          showBorder={item.superLiked}
          online
        />
        <Text style={[styles.newMatchName, { color: theme.text }]} numberOfLines={1}>
          {item.user.name}
        </Text>
        {item.superLiked && (
          <Badge label="⭐" variant="gradient" size="sm" />
        )}
      </Pressable>
    </Animated.View>
  );

  const renderConversation = ({ item, index }: { item: typeof conversations[0]; index: number }) => (
    <Animated.View entering={FadeInDown.delay(50 * index).duration(400)}>
      <Pressable
        style={[styles.conversationItem, { backgroundColor: theme.card }]}
        onPress={() => router.push(`/chat/${item.match.id}`)}
      >
        <View style={styles.avatarContainer}>
          <Avatar
            source={item.match.user.avatar}
            name={item.match.user.name}
            size="lg"
          />
          <View style={styles.statusDot}>
            <StatusIndicator status="online" size={14} />
          </View>
        </View>
        
        <View style={styles.conversationContent}>
          <View style={styles.conversationHeader}>
            <Text style={[styles.conversationName, { color: theme.text }]}>
              {item.match.user.name}
            </Text>
            {item.lastMessage && (
              <Text style={[styles.timestamp, { color: theme.textMuted }]}>
                {formatDistanceToNow(item.lastMessage.timestamp, { addSuffix: false })}
              </Text>
            )}
          </View>
          
          <View style={styles.conversationPreview}>
            {item.typing ? (
              <View style={styles.typingIndicator}>
                <Text style={styles.typingText}>typing</Text>
                <View style={styles.typingDots}>
                  {[0, 1, 2].map((i) => (
                    <Animated.View
                      key={i}
                      entering={FadeInDown.delay(i * 200).duration(400)}
                      style={[styles.typingDot, { backgroundColor: '#f97316' }]}
                    />
                  ))}
                </View>
              </View>
            ) : item.lastMessage ? (
              <Text
                style={[
                  styles.previewText,
                  { color: item.unreadCount > 0 ? theme.text : theme.textSecondary },
                  item.unreadCount > 0 && { fontWeight: '600' },
                ]}
                numberOfLines={1}
              >
                {item.lastMessage.senderId === 'current' ? 'You: ' : ''}
                {item.lastMessage.text}
              </Text>
            ) : (
              <Text style={[styles.previewText, { color: theme.textMuted }]}>
                Say hi to start chatting! 👋
              </Text>
            )}
            
            {item.unreadCount > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unreadCount}</Text>
              </View>
            )}
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={['#f97316', '#ef4444']}
        style={[styles.header, { paddingTop: insets.top + 8 }]}
      >
        <Text style={styles.headerTitle}>Messages</Text>
        <Pressable style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={24} color="#ffffff" />
        </Pressable>
      </LinearGradient>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: theme.backgroundSecondary }]}>
          <Ionicons name="search" size={20} color={theme.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search conversations..."
            placeholderTextColor={theme.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* New Matches */}
      {newMatches.length > 0 && (
        <Animated.View entering={FadeInDown.duration(400)}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              New Matches
            </Text>
            <Badge label={`${newMatches.length} new`} variant="gradient" size="sm" />
          </View>
          <FlatList
            horizontal
            data={newMatches}
            keyExtractor={(item) => item.id}
            renderItem={renderNewMatch}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.newMatchesList}
          />
        </Animated.View>
      )}

      {/* Conversations */}
      <View style={styles.conversationsContainer}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Messages
          </Text>
        </View>
        
        <FlatList
          data={filteredConversations}
          keyExtractor={(item) => item.match.id}
          renderItem={renderConversation}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.conversationsList}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="chatbubbles-outline" size={64} color={theme.textMuted} />
              <Text style={[styles.emptyTitle, { color: theme.text }]}>
                No messages yet
              </Text>
              <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
                Start swiping to find your match and begin chatting!
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  newMatchesList: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 16,
  },
  newMatchItem: {
    alignItems: 'center',
    width: 80,
  },
  newMatchName: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
  conversationsContainer: {
    flex: 1,
  },
  conversationsList: {
    paddingHorizontal: 20,
    gap: 12,
    paddingBottom: 20,
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    gap: 12,
  },
  avatarContainer: {
    position: 'relative',
  },
  statusDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  conversationName: {
    fontSize: 16,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 12,
  },
  conversationPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  previewText: {
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  typingText: {
    fontSize: 14,
    color: '#f97316',
    fontStyle: 'italic',
  },
  typingDots: {
    flexDirection: 'row',
    gap: 2,
  },
  typingDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  unreadBadge: {
    backgroundColor: '#f97316',
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
});