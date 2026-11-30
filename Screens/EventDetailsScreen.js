import React, { useContext } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { SettingsContext, EventsContext } from '../App';

export default function EventDetailsScreen({ route, navigation }) {
  const { isDarkMode, fontScale } = useContext(SettingsContext);
  const { events, registeredIds } = useContext(EventsContext);

  const eventId = route?.params?.eventId;
  const event = events.find((e) => e.id === eventId) || route?.params?.event || events[0];
  const isRegistered = event ? registeredIds.includes(event.id) : false;

  if (!event) return null;

  const cardBg = isDarkMode ? '#1E293B' : '#FFFFFF';
  const titleColor = isDarkMode ? '#F8FAFC' : '#1E293B';
  const bodyColor = isDarkMode ? '#CBD5E1' : '#334155';
  const subTextColor = isDarkMode ? '#94A3B8' : '#64748B';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDarkMode ? '#0F172A' : '#2374AB' }]}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Text style={[styles.title, { color: titleColor, fontSize: 22 * fontScale }]}>{event.title}</Text>
        <Text style={[styles.description, { color: bodyColor, fontSize: 15 * fontScale }]}>
          {event.description}
        </Text>

        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={18} color={subTextColor} />
          <Text style={[styles.metaText, { color: subTextColor, fontSize: 14 * fontScale }]}> {event.time}</Text>
        </View>

        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={18} color={subTextColor} />
          <Text style={[styles.metaText, { color: subTextColor, fontSize: 14 * fontScale }]}> {event.location}</Text>
        </View>

        <View style={styles.metaRow}>
          <Ionicons name="people-outline" size={18} color={subTextColor} />
          <Text style={[styles.metaText, { color: subTextColor, fontSize: 14 * fontScale }]}>
            {' '}Spots remaining: {event.spots}
          </Text>
        </View>

        <View style={styles.tagRow}>
          {event.tags?.map((tag, i) => (
            <View key={i} style={[styles.tag, { backgroundColor: isDarkMode ? '#0284C7' : '#E0F2FE' }]}>
              <Text style={[styles.tagText, { color: isDarkMode ? '#FFFFFF' : '#0369A1', fontSize: 12 * fontScale }]}>
                {tag}
              </Text>
            </View>
          ))}
        </View>

        <Button
          mode="contained"
          buttonColor={isRegistered ? '#16A34A' : isDarkMode ? '#38BDF8' : '#2374AB'}
          textColor={isRegistered ? '#FFFFFF' : isDarkMode ? '#0F172A' : '#FFFFFF'}
          style={styles.registerButton}
          disabled={event.spots === 0 && !isRegistered}
          onPress={() => navigation.navigate('RegisterEvent', { eventId: event.id })}
        >
          {isRegistered ? '✓ Already Registered (Register Another)' : event.spots === 0 ? 'Event Full' : 'Register'}
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { padding: 16 },
  card: { padding: 20, borderRadius: 12 },
  title: { fontWeight: 'bold', marginBottom: 12 },
  description: { lineHeight: 22, marginBottom: 16 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  metaText: {},
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, marginBottom: 20 },
  tag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginRight: 6, marginBottom: 4 },
  tagText: { fontWeight: 'bold' },
  registerButton: { borderRadius: 8, marginTop: 8, minHeight: 44, justifyContent: 'center' },
});