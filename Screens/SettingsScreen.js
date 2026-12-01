import React, { useContext } from 'react';
import { View, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { SettingsContext } from '../App';

export default function SettingsScreen() {
  const { textSize, setTextSize, isDarkMode, setIsDarkMode, soundEnabled, setSoundEnabled, fontScale } = useContext(SettingsContext);

  const scale = fontScale || 1.0;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDarkMode ? '#0F172A' : '#2374AB' }]}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Text Size Card */}
      <View style={[styles.card, { backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF' }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="text-outline" size={22} color={isDarkMode ? '#38BDF8' : '#2374AB'} />
          <Text
            accessibilityRole="header"
            style={[styles.cardTitle, { color: isDarkMode ? '#F8FAFC' : '#1E293B', fontSize: 16 * scale }]}
          >
            Text Size
          </Text>
        </View>
        <Text style={[styles.cardSubtitle, { color: isDarkMode ? '#94A3B8' : '#64748B', fontSize: 13 * scale }]}>
          Adjust app-wide text scaling for readability.
        </Text>

        <View style={styles.buttonRow}>
          {['Small', 'Medium', 'Large'].map((size) => {
            const isSelected = textSize === size;
            return (
              <TouchableOpacity
                key={size}
                accessibilityRole="button"
                accessibilityLabel={`Set text size to ${size}`}
                accessibilityState={{ selected: isSelected }}
                style={[
                  styles.sizeButton,
                  isSelected && styles.activeSizeButton,
                  isSelected && isDarkMode && { backgroundColor: '#38BDF8' }
                ]}
                onPress={() => setTextSize(size)}
              >
                <Text style={[styles.sizeButtonText, isSelected && styles.activeSizeButtonText]}>
                  {size}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Dark Mode Card */}
      <View style={[styles.card, { backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF' }]}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <View style={styles.cardHeader}>
              <Ionicons name="moon-outline" size={22} color={isDarkMode ? '#38BDF8' : '#2374AB'} />
              <Text
                accessibilityRole="header"
                style={[styles.cardTitle, { color: isDarkMode ? '#F8FAFC' : '#1E293B', fontSize: 16 * scale, marginLeft: 8 }]}
              >
                Dark Mode
              </Text>
            </View>
            <Text style={[styles.cardSubtitle, { color: isDarkMode ? '#94A3B8' : '#64748B', fontSize: 13 * scale }]}>
              Switch between light and high-contrast dark themes.
            </Text>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={setIsDarkMode}
            accessibilityLabel="Toggle Dark Mode"
            accessibilityHint="Switches the app between light and dark color themes"
            trackColor={{ false: '#CBD5E1', true: '#38BDF8' }}
            thumbColor={isDarkMode ? '#0284C7' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Sound Effects Card */}
      <View style={[styles.card, { backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF' }]}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <View style={styles.cardHeader}>
              <Ionicons name="volume-high-outline" size={22} color={isDarkMode ? '#38BDF8' : '#2374AB'} />
              <Text
                accessibilityRole="header"
                style={[styles.cardTitle, { color: isDarkMode ? '#F8FAFC' : '#1E293B', fontSize: 16 * scale, marginLeft: 8 }]}
              >
                Sound Effects
              </Text>
            </View>
            <Text style={[styles.cardSubtitle, { color: isDarkMode ? '#94A3B8' : '#64748B', fontSize: 13 * scale }]}>
              Play audio cues on button taps and form submissions.
            </Text>
          </View>
          <Switch
            value={soundEnabled}
            onValueChange={setSoundEnabled}
            accessibilityLabel="Toggle Sound Effects"
            accessibilityHint="Enables or disables audio feedback for actions"
            trackColor={{ false: '#CBD5E1', true: '#38BDF8' }}
            thumbColor={soundEnabled ? '#0284C7' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Reset Defaults Button */}
      <Button
        mode="outlined"
        accessibilityLabel="Reset to Default Settings"
        accessibilityHint="Restores text size to Medium, disables Dark Mode, and enables Sound Effects"
        textColor={isDarkMode ? '#38BDF8' : '#FFFFFF'}
        style={[styles.resetButton, { borderColor: isDarkMode ? '#38BDF8' : '#FFFFFF' }]}
        onPress={() => {
          setTextSize('Medium');
          setIsDarkMode(false);
          setSoundEnabled(true);
        }}
      >
        Reset to Default Settings
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { padding: 16, paddingBottom: 30 },
  card: { padding: 16, borderRadius: 12, marginBottom: 16, elevation: 2 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  cardTitle: { fontWeight: 'bold', marginLeft: 8 },
  cardSubtitle: { marginBottom: 12 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  settingInfo: { flex: 1, marginRight: 16 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  sizeButton: { flex: 1, paddingVertical: 10, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, alignItems: 'center', marginHorizontal: 4, minHeight: 44, justifyContent: 'center' },
  activeSizeButton: { backgroundColor: '#2374AB', borderColor: '#2374AB' },
  sizeButtonText: { fontWeight: '600', color: '#334155' },
  activeSizeButtonText: { color: '#FFFFFF' },
  resetButton: { marginTop: 8, borderRadius: 8, minHeight: 44, justifyContent: 'center' }
});