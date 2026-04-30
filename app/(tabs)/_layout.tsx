import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform, View } from 'react-native';

const COLORS = {
  dark: '#0f172a',
  surface: '#1e293b',
  border: '#334155',
  accent: '#3b82f6',
  accentGlow: '#60a5fa',
  textMuted: '#64748b',
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 88 : 68,
          paddingBottom: Platform.OS === 'ios' ? 28 : 10,
          paddingTop: 10,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: COLORS.accentGlow,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          letterSpacing: 0.5,
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, focused }) => (
            <View style={focused ? {
              backgroundColor: 'rgba(59,130,246,0.15)',
              borderRadius: 12,
              padding: 6,
            } : { padding: 6 }}>
              <Ionicons name={focused ? 'person' : 'person-outline'} size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="education"
        options={{
          title: 'Pendidikan',
          tabBarIcon: ({ color, focused }) => (
            <View style={focused ? {
              backgroundColor: 'rgba(59,130,246,0.15)',
              borderRadius: 12,
              padding: 6,
            } : { padding: 6 }}>
              <Ionicons name={focused ? 'school' : 'school-outline'} size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="projects"
        options={{
          title: 'Proyek',
          tabBarIcon: ({ color, focused }) => (
            <View style={focused ? {
              backgroundColor: 'rgba(59,130,246,0.15)',
              borderRadius: 12,
              padding: 6,
            } : { padding: 6 }}>
              <Ionicons name={focused ? 'briefcase' : 'briefcase-outline'} size={22} color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}