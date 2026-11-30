import React, { useState, useContext } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { Text, Button, Searchbar } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { SettingsContext, EventsContext } from '../App';

const CATEGORIES = ['All', 'Today', 'Fitness', 'Athletics', 'Music', 'Social', 'Outdoors', 'Family'];

export default function HomeScreen({ navigation }) {
  const { isDarkMode, fontScale } = useContext(SettingsContext);
  const { events, loading, error, fetchEvents, registeredIds } = useContext(EventsContext);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Show today's events by default on Home
  const todaysEvents = events.filter((ev) => ev.tags.includes('Today'));

  const filteredEvents = todaysEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || event.tags.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const cardBg = isDarkMode ? '#1E293B' : '#FFFFFF';
  const titleColor = isDarkMode ? '#F8FAFC' : '#1E293B';
  const subTextColor = isDarkMode ? '#94A3B8' : '#64748B';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDarkMode ? '#0F172A' : '#2374AB' }]}
      contentContainerStyle={styles.contentContainer}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchEvents} tintColor="#FFFFFF" />}
    >
      {/* Welcome Card */}
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Text style={[styles.welcomeTitle, { color: titleColor, fontSize: 22 * fontScale }]}>Welcome</Text>
        <Text style={[styles.welcomeSubtitle, { color: subTextColor, fontSize: 14 * fontScale }]}>
          Find and register for Community Events
        </Text>
        <Button
          mode="contained"
          style={styles.primaryButton}
          buttonColor={isDarkMode ? '#38BDF8' : '#2374AB'}
          textColor={isDarkMode ? '#0F172A' : '#FFFFFF'}
          onPress={() => navigation.navigate('Events')}
        >
          View All Events
        </Button>
      </View>

      {/* Search Bar & Category Chips */}
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Searchbar
          placeholder="Search Today's Events..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={[styles.searchBar, { backgroundColor: isDarkMode ? '#334155' : '#F1F5F9' }]}
          inputStyle={{ color: titleColor }}
          placeholderTextColor={subTextColor}
          iconColor={subTextColor}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {CATEGORIES.map((chip) => {
            const isSelected = selectedCategory === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[
                  styles.chip,
                  { backgroundColor: isDarkMode ? '#334155' : '#E2E8F0' },
                  isSelected && { backgroundColor: isDarkMode ? '#38BDF8' : '#2374AB' },
                ]}
                onPress={() => setSelectedCategory(chip)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: isDarkMode ? '#E2E8F0' : '#334155', fontSize: 13 * fontScale },
                    isSelected && { color: isDarkMode ? '#0F172A' : '#FFFFFF' },
                  ]}
                >
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Error Banner with Retry */}
      {error && (
        <View style={[styles.card, { backgroundColor: cardBg, alignItems: 'center' }]}>
          <Text style={{ color: '#EF4444', marginBottom: 8, textAlign: 'center' }}>{error}</Text>
          <Button mode="contained" buttonColor="#2374AB" onPress={fetchEvents}>
            Retry
          </Button>
        </View>
      )}

      {/* Dynamic Section Header */}
      <Text style={[styles.sectionHeader, { fontSize: 16 * fontScale }]}>
        Showing: {selectedCategory} - {filteredEvents.length} result{filteredEvents.length === 1 ? '' : 's'}
      </Text>

      {/* Loading Indicator or Event List */}
      {loading ? (
        <View style={[styles.emptyCard, { backgroundColor: cardBg }]}>
          <ActivityIndicator size="large" color={isDarkMode ? '#38BDF8' : '#2374AB'} />
          <Text style={{ color: subTextColor, marginTop: 12, fontSize: 14 * fontScale }}>
            Loading today's events...
          </Text>
        </View>
      ) : filteredEvents.length > 0 ? (
        filteredEvents.map((event) => {
          const isRegistered = registeredIds.includes(event.id);
          return (
            <TouchableOpacity
              key={event.id}
              style={[styles.eventCard, { backgroundColor: cardBg }]}
              onPress={() => navigation.navigate('EventDetails', { eventId: event.id })}
            >
              <View style={styles.eventRow}>
                <Text style={[styles.eventTitle, { color: titleColor, fontSize: 17 * fontScale }]}>
                  {event.title}
                </Text>
                <View style={styles.timeBadge}>
                  <Ionicons name="time-outline" size={14} color={subTextColor} />
                  <Text style={[styles.timeText, { color: subTextColor, fontSize: 12 * fontScale }]}>
                    {' '}{event.time}
                  </Text>
                </View>
              </View>
              <Text style={[styles.locationText, { color: subTextColor, fontSize: 13 * fontScale }]}>
                {event.location} • Spots remaining: {event.spots}
              </Text>
              <View style={styles.tagRow}>
                {event.tags.map((tag, i) => (
                  <View key={i} style={[styles.tag, { backgroundColor: isDarkMode ? '#0284C7' : '#E0F2FE' }]}>
                    <Text style={[styles.tagText, { color: isDarkMode ? '#FFFFFF' : '#0369A1', fontSize: 11 * fontScale }]}>
                      {tag}
                    </Text>
                  </View>
                ))}
                {isRegistered && (
                  <View style={[styles.tag, { backgroundColor: '#DCFCE7' }]}>
                    <Text style={[styles.tagText, { color: '#15803D', fontSize: 11 * fontScale }]}>
                      ✓ Registered
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })
      ) : (
        <View style={[styles.emptyCard, { backgroundColor: cardBg }]}>
          <Ionicons name="search" size={40} color={subTextColor} style={{ marginBottom: 8 }} />
          <Text style={[styles.emptyTitle, { color: titleColor, fontSize: 16 * fontScale }]}>
            No events match "{selectedCategory}"
          </Text>
          <Button
            mode="contained"
            buttonColor={isDarkMode ? '#38BDF8' : '#2374AB'}
            textColor={isDarkMode ? '#0F172A' : '#FFFFFF'}
            style={{ marginTop: 12, borderRadius: 8 }}
            onPress={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
          >
            Clear filters
          </Button>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { padding: 16, paddingBottom: 30 },
  card: { padding: 16, borderRadius: 12, marginBottom: 16 },
  welcomeTitle: { fontWeight: 'bold', marginBottom: 4 },
  welcomeSubtitle: { marginBottom: 12 },
  primaryButton: { borderRadius: 8, marginTop: 4, minHeight: 44, justifyContent: 'center' },
  searchBar: { elevation: 0, marginBottom: 12 },
  chipRow: { flexDirection: 'row', marginBottom: 4 },
  chip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16, marginRight: 8, minHeight: 44, justifyContent: 'center' },
  chipText: { fontWeight: '600' },
  sectionHeader: { color: '#FFFFFF', fontWeight: 'bold', marginBottom: 12, marginTop: 4 },
  eventCard: { padding: 16, borderRadius: 12, marginBottom: 12 },
  eventRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  eventTitle: { fontWeight: 'bold' },
  timeBadge: { flexDirection: 'row', alignItems: 'center' },
  timeText: {},
  locationText: { marginBottom: 10 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap' },
  tag: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginRight: 6, marginBottom: 4 },
  tagText: { fontWeight: 'bold' },
  emptyCard: { padding: 28, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontWeight: 'bold', textAlign: 'center' },
});