import { View, Text } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';

export default function AddToCard() {
  return (
    <View className="flex-row w-full h-10 bg-[#20726d] items-end mt-5">
      
      <View className="flex-1 rounded-br-3xl  bg-white h-full justify-center items-center">
        
      </View>

      
      <View className="flex-[9] rounded-s-3xl flex-row bg-[#20726d] mb-5 h-full justify-center items-center">
        <Ionicons className='mt-2' name='basket' size={32} color={'white'} />
        <Text className='text-white text-lg mt-3 '>Səbətə Göndər</Text>
      </View>

      
      <View className="flex-1  rounded-bl-3xl bg-white h-full justify-center items-center">
        
      </View>
    </View>
  )
}
