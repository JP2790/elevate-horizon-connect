import React, { createContext, useContext, useState } from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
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

// Create Global Settings Context
export const SettingsContext = createContext();

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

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
        tabBarStyle: { height: 65, paddingBottom: 8, paddingTop: 8, backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF' },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = route.name === 'Home'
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
  const [textSize, setTextSize] = useState('Medium'); // 'Small', 'Medium', 'Large'
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <SettingsContext.Provider value={{ textSize, setTextSize, isDarkMode, setIsDarkMode, soundEnabled, setSoundEnabled }}>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={({ route }) => ({
              headerStyle: { backgroundColor: isDarkMode ? '#0F172A' : '#2374AB' },
              headerTintColor: '#FFFFFF',
              headerTitleStyle: { fontWeight: 'bold' },
            })}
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
    </SettingsContext.Provider>
  );
}