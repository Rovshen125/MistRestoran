import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import AddToCard from './AddToCard'
import { useNavigation } from '@react-navigation/native'

export default function Card({ item }) {
  const navigation = useNavigation()
  return (
    <View className='w-[47%] items-center justify-between h-72 mb-4 mx-1 rounded-3xl bg-white'>
      <TouchableOpacity onPress={() => navigation.navigate('detail', { item: item[0] })}>

        <Image className='w-44 h-28 rounded-3xl' resizeMode='contain' source={{ uri: item[0].shekil }} />
      </TouchableOpacity>
      <View>
        <Text className='text-2xl text-center'>{item[0].ad}</Text>
        <Text className='text-2xl text-center text-red-400'>{item[0].qiymet} </Text>
      </View>
      <View>
        <AddToCard />
      </View>

    </View>

  )
}