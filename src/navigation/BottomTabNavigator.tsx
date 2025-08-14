import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { FC } from 'react';
import { Ionicons } from '@expo/vector-icons';

import { AppStackScreenProps, BottomTabParamList } from '../variable-types/types';

import SearchScreen from '../screens/SearchScreen';
import MyProfileScreen from '../screens/MyProfileScreen';
import HomeScreen from '../screens/HomeScreen';

type BottomTabNavigatorProps = AppStackScreenProps;

// Placeholder screens
const ExploreScreen = () => null;

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigator: FC<BottomTabNavigatorProps> = ({ onLogout }) => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007537',
        tabBarInactiveTintColor: 'gray'
      }}
    >
      <Tab.Screen
        name='Home'
        component={HomeScreen}
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='home' color={color} size={size} />
          )
        }}
      />
      <Tab.Screen
        name='Explore'
        component={ExploreScreen}
        options={{
          title: 'Khám phá',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='compass' color={color} size={size} />
          )
        }}
      />
      <Tab.Screen
        name='Search'
        component={SearchScreen}
        options={{
          title: 'Tìm kiếm',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='search' color={color} size={size} />
          )
        }}
      />
      <Tab.Screen
        name='Me'
        options={{
          title: 'Hồ sơ',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='person' color={color} size={size} />
          )
        }}>
          {(props) => <MyProfileScreen {...props} onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;