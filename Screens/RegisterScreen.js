import React, { useState, useContext } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { SettingsContext, EventsContext } from '../App';

export default function RegisterScreen({ route, navigation }) {
  const { isDarkMode, fontScale, soundEnabled } = useContext(SettingsContext);
  const { events, registerForEvent } = useContext(EventsContext);

  const eventId = route?.params?.eventId;
  const selectedEvent = events.find((e) => e.id === eventId) || events[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleRegister = () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Missing Fields', 'Please enter your Full Name and Email to register.');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (selectedEvent) {
      registerForEvent(selectedEvent.id);
    }

    const soundNote = soundEnabled ? ' 🔔' : '';
    Alert.alert(
      `Registration Success!${soundNote}`,
      `You have registered for ${selectedEvent?.title}. Spots remaining updated!`,
      [{ text: 'OK', onPress: () => navigation.navigate('MainTabs') }]
    );
  };

  const cardBg = isDarkMode ? '#1E293B' : '#FFFFFF';
  const titleColor = isDarkMode ? '#F8FAFC' : '#1E293B';
  const subTextColor = isDarkMode ? '#94A3B8' : '#64748B';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDarkMode ? '#0F172A' : '#2374AB' }]}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Text style={[styles.sectionLabel, { color: subTextColor, fontSize: 12 * fontScale }]}>
          SELECTED EVENT
        </Text>
        <View
          style={[
            styles.eventSelector,
            {
              backgroundColor: isDarkMode ? '#334155' : '#F8FAFC',
              borderColor: isDarkMode ? '#475569' : '#CBD5E1',
            },
          ]}
        >
          <Text style={[styles.selectedEventText, { color: titleColor, fontSize: 15 * fontScale }]}>
            📅 {selectedEvent?.title} ({selectedEvent?.spots} spots left)
          </Text>
        </View>

        <TextInput
          label="Full name *"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={[styles.input, { backgroundColor: cardBg }]}
          textColor={titleColor}
          right={<TextInput.Icon icon="close" onPress={() => setName('')} />}
        />

        <TextInput
          label="Email *"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
          style={[styles.input, { backgroundColor: cardBg }]}
          textColor={titleColor}
          right={<TextInput.Icon icon="close" onPress={() => setEmail('')} />}
        />

        <TextInput
          label="Phone (optional)"
          value={phone}
          onChangeText={setPhone}
          mode="outlined"
          keyboardType="phone-pad"
          style={[styles.input, { backgroundColor: cardBg }]}
          textColor={titleColor}
          right={<TextInput.Icon icon="close" onPress={() => setPhone('')} />}
        />

        <Button
          mode="contained"
          buttonColor={isDarkMode ? '#38BDF8' : '#2374AB'}
          textColor={isDarkMode ? '#0F172A' : '#FFFFFF'}
          style={styles.submitButton}
          onPress={handleRegister}
        >
          Submit Registration
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { padding: 16 },
  card: { padding: 20, borderRadius: 12 },
  sectionLabel: { marginBottom: 6, fontWeight: 'bold' },
  eventSelector: { borderWidth: 1, borderRadius: 8, padding: 14, marginBottom: 16 },
  selectedEventText: { fontWeight: '600' },
  input: { marginBottom: 12 },
  submitButton: { borderRadius: 8, marginTop: 8, minHeight: 44, justifyContent: 'center' },
});