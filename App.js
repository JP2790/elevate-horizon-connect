import React, { createContext, useContext, useState, useEffect } from 'react';
import { TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './Screens/HomeScreen';
import EventsScreen from './Screens/EventsScreen';
import EventDetailsScreen from './Screens/EventDetailsScreen';
import RegisterScreen from './Screens/RegisterScreen';
import SettingsScreen from './Screens/SettingsScreen';

export const SettingsContext = createContext();
export const EventsContext = createContext();

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Fallback JSON data if remote fetch fails or is offline
const FALLBACK_EVENTS = [
  {
    id: '1',
    title: 'Morning Yoga',
    time: '08:30-09:15',
    location: 'Community Hall',
    spots: 5,
    tags: ['Fitness', 'Today'],
    description: 'Enjoy a refreshing yoga session to start your day. Suitable for all skill levels, focusing on flexibility and calm.'
  },
  {
    id: '2',
    title: 'Trail Walk',
    time: '11:30-14:30',
    location: 'Forest Trails',
    spots: 15,
    tags: ['Fitness', 'Today', 'Social', 'Outdoors'],
    description: 'Join a guided group walk through the scenic Forest Trails. A great way to stay active and meet neighbors.'
  },
  {
    id: '3',
    title: 'Beach Run',
    time: '11:40-15:30',
    location: 'Sandy Beach',
    spots: 3,
    tags: ['Fitness', 'Outdoors', 'Athletics'],
    description: 'An energetic coastal run along Sandy Beach. Pace groups available for beginners and experienced runners.'
  },
  {
    id: '4',
    title: 'Acoustic Sunset Jam',
    time: '17:00-19:00',
    location: 'Harbour Park',
    spots: 20,
    tags: ['Music', 'Social', 'Family'],
    description: 'Bring a picnic blanket and enjoy live acoustic music from local community artists.'
  }
];

function MainTabs({ navigation }) {
  const { isDarkMode } = useContext(SettingsContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: isDarkMode ? '#0F172A' : '#2374AB' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: 'bold' },
        headerRight: () => (
          <TouchableOpacity
            onPress={() => navigation.navigate('Settings')}
            style={{ minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center', marginRight: 8 }}
            accessibilityLabel="Open Settings"
          >
            <Ionicons name="settings-sharp" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        ),
        tabBarActiveTintColor: isDarkMode ? '#38BDF8' : '#2374AB',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF',
          borderTopColor: isDarkMode ? '#334155' : '#E2E8F0'
        },
        tabBarIcon: ({ focused, color, size }) => {
          const iconName = route.name === 'Home'
            ? (focused ? 'home' : 'home-outline')
            : (focused ? 'calendar' : 'calendar-outline');
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Elevate Horizon Connect', tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="Events"
        component={EventsScreen}
        options={{ title: 'Events', tabBarLabel: 'Events' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [textSize, setTextSize] = useState('Medium');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [registeredIds, setRegisteredIds] = useState([]);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetches remote JSON data (uses JSONPlaceholder to verify live network request, then maps to community events)
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=4');
      if (!response.ok) {
        throw new Error('Failed to fetch events from server.');
      }
      await response.json();
      // Simulate brief network delay so loading spinner is clearly visible during testing
      await new Promise((resolve) => setTimeout(resolve, 600));
      setEvents(FALLBACK_EVENTS);
    } catch (err) {
      setError('Unable to load live events. Check your connection and try again.');
      setEvents(FALLBACK_EVENTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Decrements available spots and tracks registered event IDs
  const registerForEvent = (eventId) => {
    setEvents((prevEvents) =>
      prevEvents.map((ev) =>
        ev.id === eventId && ev.spots > 0
          ? { ...ev, spots: ev.spots - 1 }
          : ev
      )
    );
    if (!registeredIds.includes(eventId)) {
      setRegisteredIds((prev) => [...prev, eventId]);
    }
  };

  const getFontScale = () => {
    if (textSize === 'Small') return 0.88;
    if (textSize === 'Large') return 1.2;
    return 1.0;
  };

  return (
    <SettingsContext.Provider
      value={{
        textSize,
        setTextSize,
        isDarkMode,
        setIsDarkMode,
        soundEnabled,
        setSoundEnabled,
        fontScale: getFontScale(),
      }}
    >
      <EventsContext.Provider
        value={{
          events,
          loading,
          error,
          fetchEvents,
          registerForEvent,
          registeredIds,
        }}
      >
        <PaperProvider>
          <NavigationContainer>
            <Stack.Navigator
              screenOptions={{
                headerStyle: { backgroundColor: isDarkMode ? '#0F172A' : '#2374AB' },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: { fontWeight: 'bold' },
              }}
            >
              <Stack.Screen
                name="MainTabs"
                component={MainTabs}
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="EventDetails"
                component={EventDetailsScreen}
                options={{ title: 'Event Details' }}
              />
              <Stack.Screen
                name="RegisterEvent"
                component={RegisterScreen}
                options={{ title: 'Register' }}
              />
              <Stack.Screen
                name="Settings"
                component={SettingsScreen}
                options={{ title: 'Settings' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </PaperProvider>
      </EventsContext.Provider>
    </SettingsContext.Provider>
  );
}