import { View, TextInput } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import Octicons from '@expo/vector-icons/Octicons';

export default function HeaderSerach({ showQuote = true }) {
  return (
    <View className="flex-row justify-center gap-3">
        <View className="bg-white flex-row rounded-xl items-center px-3 py-1">
            <Ionicons size={32} name='search-sharp'/>
            <TextInput style={{width:250}} placeholder='restoranimizda axtarish edin' />
        </View>

        {showQuote && (
          <View className="bg-white p-2 rounded-xl">
            <Octicons  name='quote' size={32} />
          </View>
        )}
    </View>
  )
}
  