import { View, Text } from 'react-native'
import React from 'react'
import ProfileHeader from '../components/ProfileHeader'
import ProfileListItem from '../components/ProfileListItem'
import Ionicons from '@expo/vector-icons/Ionicons';

export default function ProfileScreen() {
  return (
    <View className='h-full' style={{ backgroundColor: '#e5e5e8' }}>
      <ProfileHeader />
      <View className='pt-9'>
        <ProfileListItem nameitem='calendar-clear-outline' text="Tarix" />
        <ProfileListItem nameitem='card-outline' text="Ödəniş üsulu" />
        <ProfileListItem nameitem='location-outline' text="Mənim ünvanım" />
        <ProfileListItem nameitem='heart-outline' text="Sevimlilərim" />
        <View className='flex-row justify-start pl-5 items-center gap-2'>
          <Ionicons name='exit-outline' size={36} color={'red'} />
          <Text className='text-2xl'>Çıxış</Text>
        </View>
      </View>
    </View>
  )
}