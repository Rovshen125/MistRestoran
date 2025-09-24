import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen, InfoScreen, ProfileScreen, ChatScreen, BasketScreen, Category } from '../screens';
import CustomBar from './components/CustomBar';


const Tab = createBottomTabNavigator()
export default function BottomNav() {
  return (
    <Tab.Navigator
      screenOptions={() => ({
        headerShown: false,

      })}
      tabBar={(props) => < CustomBar {...props} />}
    >
      <Tab.Screen name='home' component={HomeScreen} />
      <Tab.Screen name='basket' component={BasketScreen} />
      <Tab.Screen name='chat' component={ChatScreen} />
      <Tab.Screen name='profile' component={ProfileScreen}/>
      <Tab.Screen name='cat' component={Category} options={{ tabBarButton: () => null }}  />

      
    </Tab.Navigator>
  )
}