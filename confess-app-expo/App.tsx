import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Modal } from 'react-native';

// Mock data for your Figma UI
const mockConfessions = [
  {
    id: '1',
    text: 'I secretly love pineapple on pizza, even though my friends judge me.',
    createdAt: new Date().toISOString(),
    category: 'Food',
    votes: { up: 10, down: 2 },
    hasVoted: null,
  },
  {
    id: '2', 
    text: 'I once pretended to be sick to skip a family gathering and went to a rave instead.',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    category: 'Raves & Concerts',
    votes: { up: 25, down: 1 },
    hasVoted: null,
  },
  {
    id: '3',
    text: 'I still sleep with a teddy bear, and I\'m 28.',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    category: 'Random',
    votes: { up: 15, down: 0 },
    hasVoted: null,
  }
];

const categories = ['All', 'Food', 'Raves & Concerts', 'Random', 'Work', 'Relationships'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [venueScope, setVenueScope] = useState('inside');
  const [isComposeModalVisible, setIsComposeModalVisible] = useState(false);
  const [confessions, setConfessions] = useState(mockConfessions);
  const [newConfession, setNewConfession] = useState('');

  const handleVote = (id: string, direction: 'up' | 'down') => {
    setConfessions(prev => 
      prev.map(confession => {
        if (confession.id === id) {
          let { up, down } = confession.votes;
          let hasVoted = direction;

          if (confession.hasVoted === direction) {
            if (direction === 'up') up--; else down--;
            hasVoted = null;
          } else if (confession.hasVoted && confession.hasVoted !== direction) {
            if (confession.hasVoted === 'up') up--; else down--;
            if (direction === 'up') up++; else down++;
          } else {
            if (direction === 'up') up++; else down++;
          }

          return { ...confession, votes: { up, down }, hasVoted };
        }
        return confession;
      })
    );
  };

  const handleSubmitConfession = () => {
    if (newConfession.trim()) {
      const confession = {
        id: Date.now().toString(),
        text: newConfession.trim(),
        createdAt: new Date().toISOString(),
        category: 'Random',
        votes: { up: 0, down: 0 },
        hasVoted: null,
      };
      setConfessions(prev => [confession, ...prev]);
      setNewConfession('');
      setIsComposeModalVisible(false);
    }
  };

  const filteredConfessions = confessions.filter(confession => {
    if (selectedCategory !== 'All' && confession.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>confess</Text>
        <View style={styles.headerIcons}>
          <Pressable style={styles.headerIcon}>
            <Text style={styles.iconText}>📅</Text>
          </Pressable>
          <Pressable style={styles.headerIcon}>
            <Text style={styles.iconText}>🔍</Text>
          </Pressable>
          <Pressable style={styles.headerIcon}>
            <Text style={styles.iconText}>⚙️</Text>
          </Pressable>
          <Pressable style={styles.headerIcon}>
            <Text style={styles.iconText}>👤</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Category Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
          {categories.map((category) => (
            <Pressable
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipSelected
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextSelected
              ]}>
                {category}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Venue Scope Toggle */}
        <View style={styles.venueToggle}>
          <Pressable
            style={[
              styles.venueToggleButton,
              venueScope === 'inside' && styles.venueToggleButtonSelected
            ]}
            onPress={() => setVenueScope('inside')}
          >
            <Text style={[
              styles.venueToggleText,
              venueScope === 'inside' && styles.venueToggleTextSelected
            ]}>
              Inside the Venue
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.venueToggleButton,
              venueScope === 'outside' && styles.venueToggleButtonSelected
            ]}
            onPress={() => setVenueScope('outside')}
          >
            <Text style={[
              styles.venueToggleText,
              venueScope === 'outside' && styles.venueToggleTextSelected
            ]}>
              Outside the Venue
            </Text>
          </Pressable>
        </View>

        {/* Confession Cards */}
        {filteredConfessions.map((confession) => (
          <View key={confession.id} style={styles.confessionCard}>
            <View style={styles.cardHeader}>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{confession.category}</Text>
              </View>
              <Pressable style={styles.reportButton}>
                <Text style={styles.reportIcon}>🚩</Text>
              </Pressable>
            </View>
            
            <Text style={styles.confessionText}>{confession.text}</Text>
            
            <View style={styles.voteButtons}>
              <Pressable 
                style={styles.voteButton}
                onPress={() => handleVote(confession.id, 'up')}
              >
                <Text style={styles.voteIcon}>❤️</Text>
                <Text style={styles.voteCount}>{confession.votes.up}</Text>
              </Pressable>
              <Pressable 
                style={styles.voteButton}
                onPress={() => handleVote(confession.id, 'down')}
              >
                <Text style={styles.voteIcon}>💔</Text>
                <Text style={styles.voteCount}>{confession.votes.down}</Text>
              </Pressable>
            </View>
          </View>
        ))}

        {/* Daily Banner */}
        <View style={styles.dailyBanner}>
          <View style={styles.bannerHeader}>
            <Text style={styles.bannerTitle}>Today's Confession</Text>
            <View style={styles.streakPill}>
              <Text style={styles.streakIcon}>🔥</Text>
              <Text style={styles.streakText}>5</Text>
            </View>
          </View>
          <Text style={styles.bannerPrompt}>What's on your mind today?</Text>
          <Text style={styles.bannerCredits}>You have 2 posts remaining today.</Text>
          <Pressable 
            style={styles.bannerButton}
            onPress={() => setIsComposeModalVisible(true)}
          >
            <Text style={styles.bannerButtonText}>Confess Now</Text>
          </Pressable>
        </View>

        {/* Demon Banner */}
        <View style={styles.demonBanner}>
          <Text style={styles.demonTitle}>Demon Hours 🕯️</Text>
          <Text style={styles.demonText}>Demon Hours return at 3 a.m. local time.</Text>
          <Pressable style={styles.demonButton}>
            <Text style={styles.demonButtonText}>Wait for Demon Hours</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Compose FAB */}
      <Pressable
        style={styles.fab}
        onPress={() => setIsComposeModalVisible(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      {/* Compose Modal */}
      <Modal
        visible={isComposeModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsComposeModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Confession</Text>
              <Pressable onPress={() => setIsComposeModalVisible(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </Pressable>
            </View>
            
            <TextInput
              style={styles.textInput}
              placeholder="What's on your mind?"
              value={newConfession}
              onChangeText={setNewConfession}
              multiline
              numberOfLines={4}
            />
            
            <View style={styles.modalButtons}>
              <Pressable 
                style={styles.voiceButton}
                onPress={() => console.log('Voice recording')}
              >
                <Text style={styles.voiceButtonText}>🎤 Hold to Record</Text>
              </Pressable>
              
              <Pressable 
                style={styles.submitButton}
                onPress={handleSubmitConfession}
              >
                <Text style={styles.submitButtonText}>Post</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingTop: 60,
    backgroundColor: '#FAFAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  headerIcon: {
    padding: 8,
    marginLeft: 8,
  },
  iconText: {
    fontSize: 20,
  },
  scrollView: {
    flex: 1,
  },
  categoryContainer: {
    paddingVertical: 12,
    paddingLeft: 16,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  categoryChipSelected: {
    backgroundColor: '#6D28D9',
    borderColor: '#6D28D9',
  },
  categoryText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  categoryTextSelected: {
    color: '#FFFFFF',
  },
  venueToggle: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
    padding: 2,
  },
  venueToggleButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 18,
  },
  venueToggleButtonSelected: {
    backgroundColor: '#6D28D9',
  },
  venueToggleText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  venueToggleTextSelected: {
    color: '#FFFFFF',
  },
  confessionCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    backgroundColor: '#6D28D9',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  reportButton: {
    padding: 4,
  },
  reportIcon: {
    fontSize: 16,
  },
  confessionText: {
    fontSize: 16,
    color: '#111827',
    lineHeight: 24,
    marginBottom: 16,
  },
  voteButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  voteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  voteIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  voteCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  dailyBanner: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  bannerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  streakIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  streakText: {
    fontSize: 14,
    color: '#92400E',
    fontWeight: '600',
  },
  bannerPrompt: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  bannerCredits: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 16,
  },
  bannerButton: {
    backgroundColor: '#6D28D9',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  bannerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  demonBanner: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  demonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6D28D9',
    marginBottom: 8,
  },
  demonText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  demonButton: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  demonButtonText: {
    color: '#9CA3AF',
    fontSize: 16,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#6D28D9',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  modalClose: {
    fontSize: 24,
    color: '#6B7280',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#111827',
    textAlignVertical: 'top',
    marginBottom: 20,
    minHeight: 120,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  voiceButton: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  voiceButtonText: {
    fontSize: 16,
    color: '#6B7280',
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#6D28D9',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});