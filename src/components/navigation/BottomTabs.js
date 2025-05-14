import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import Homescreen from '../screens/Homescreen';
import TaskScreen from '../screens/TaskScreen';
import TaskDetailsScreen from '../screens/Reminderscreeen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: '#A88EF0',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#fff',
          height: 60,
        },
        tabBarIcon: ({color}) => {
          let icon;
          if (route.name === 'Home') icon = 'home-outline';
          else if (route.name === 'Tasks') icon = 'list-outline';
          else if (route.name === 'Reminder') icon = 'alarm-outline';
          else if (route.name === 'Profile') icon = 'person-outline';
          return <Icon name={icon} size={24} color={color} />;
        },
      })}>
      <Tab.Screen name="Home" component={Homescreen} />
      <Tab.Screen name="Tasks" component={TaskScreen} />
      <Tab.Screen name="Reminder" component={TaskDetailsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
