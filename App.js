import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import RingkasanScreen from './screens/RingkasanScreen';
import DaftarPertemuanScreen from './screens/DaftarPertemuanScreen';
import JadwalHariScreen from './screens/JadwalHariScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#3B82F6' },
          headerTitleStyle: { fontWeight: 'bold', color: '#FFFFFF' },
          tabBarActiveTintColor: '#3B82F6',
          tabBarInactiveTintColor: '#93C5FD',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#DBEAFE',
            borderTopWidth: 1,
          },
        }}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanScreen}
          options={{
            headerTitle: 'Ringkasan Mata Kuliah',
            tabBarLabel: 'Ringkasan',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 18, color }}>📚</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={DaftarPertemuanScreen}
          options={{
            headerTitle: 'Daftar Pertemuan',
            tabBarLabel: 'Pertemuan',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 18, color }}>📋</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Jadwal"
          component={JadwalHariScreen}
          options={{
            headerTitle: 'Jadwal Mingguan',
            tabBarLabel: 'Jadwal',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 18, color }}>📅</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}