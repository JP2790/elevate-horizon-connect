import React, { useState, useContext } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { Text, Searchbar, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { SettingsContext, EventsContext } from '../App';

export default function EventsScreen({ navigation }) {
  const { isDarkMode, fontScale } = useContext(SettingsContext);
  const { events, loading, fetchEvents, registeredIds } = useContext(EventsContext);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedFilter === 'All' || event.tags.includes(selectedFilter);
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
      {/* Search and Filters Card */}
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Searchbar
          placeholder="Search Events..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={[styles.searchBar, { backgroundColor: isDarkMode ? '#334155' : '#F1F5F9' }]}
          inputStyle={{ color: titleColor }}
          placeholderTextColor={subTextColor}
          iconColor={subTextColor}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {['All', 'Today', 'Fitness', 'Social', 'Outdoors', 'Family', 'Music', 'Athletics'].map((filter) => {
            const isSelected = selectedFilter === filter;
            return (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.chip,
                  { backgroundColor: isDarkMode ? '#334155' : '#E2E8F0' },
                  isSelected && { backgroundColor: isDarkMode ? '#38BDF8' : '#2374AB' },
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: isDarkMode ? '#E2E8F0' : '#334155', fontSize: 13 * fontScale },
                    isSelected && { color: isDarkMode ? '#0F172A' : '#FFFFFF' },
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={[styles.filterFooter, { borderTopColor: isDarkMode ? '#334155' : '#F1F5F9' }]}>
          <Text style={[styles.dateText, { color: subTextColor, fontSize: 12 * fontScale }]}>
            📅 Pull down to refresh live events
          </Text>
          <TouchableOpacity
            onPress={() => {
              setSearchQuery('');
              setSelectedFilter('All');
            }}
            style={{ minHeight: 36, justifyContent: 'center' }}
          >
            <Text style={[styles.clearText, { color: isDarkMode ? '#38BDF8' : '#2374AB', fontSize: 12 * fontScale }]}>
              Clear filters
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={[styles.sectionHeader, { fontSize: 16 * fontScale }]}>
        Showing: {selectedFilter} - {filteredEvents.length} result(s)
      </Text>

      {loading ? (
        <View style={[styles.emptyCard, { backgroundColor: cardBg }]}>
          <ActivityIndicator size="large" color={isDarkMode ? '#38BDF8' : '#2374AB'} />
          <Text style={{ color: subTextColor, marginTop: 12, fontSize: 14 * fontScale }}>
            Fetching community events...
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
          <Ionicons name="search" size={48} color={subTextColor} style={{ marginBottom: 12 }} />
          <Text style={[styles.emptyTitle, { color: titleColor, fontSize: 16 * fontScale }]}>
            No events match these filters
          </Text>
          <Button
            mode="contained"
            buttonColor={isDarkMode ? '#38BDF8' : '#2374AB'}
            textColor={isDarkMode ? '#0F172A' : '#FFFFFF'}
            style={{ marginTop: 12 }}
            onPress={() => {
              setSearchQuery('');
              setSelectedFilter('All');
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
  searchBar: { elevation: 0, marginBottom: 12 },
  chipRow: { flexDirection: 'row', marginBottom: 12 },
  chip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16, marginRight: 8, minHeight: 44, justifyContent: 'center' },
  chipText: { fontWeight: '600' },
  filterFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, borderTopWidth: 1 },
  dateText: { fontWeight: '500' },
  clearText: { fontWeight: 'bold' },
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
  emptyCard: { padding: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  emptyTitle: { fontWeight: 'bold', textAlign: 'center' },
});