import React from 'react';
import ConfirmBookingScreen from "../screens/ConfirmBookingScreen";
import GuideListScreen from "../screens/GuideListScreen";

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import TrekDetailsScreen from '../screens/TrekDetailsScreen';
import SavedScreen from '../screens/SavedScreen';
import BookingsScreen from '../screens/BookingsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="TrekDetails" component={TrekDetailsScreen} />
            <Stack.Screen name="GuideList" component={GuideListScreen} />
            <Stack.Screen name="ConfirmBooking" component={ConfirmBookingScreen} />
        </Stack.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen name="Explore" component={HomeStack} />
            <Tab.Screen name="Saved" component={SavedScreen} />
            <Tab.Screen name="Bookings" component={BookingsScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}
