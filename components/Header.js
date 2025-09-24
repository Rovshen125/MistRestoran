import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import HeaderOne from './HeaderOne'
import HeaderSerach from './HeaderSerach'
import   { One, Two } from './Reklam'

export default function Header() {
  return (
    <View className='-mt-10 z-40'>
      <View className="w-full z-10    rounded-bl-full rounded-br-full">
        <View className="w-full  z-30 bg-orange-400  rounded-bl-full rounded-br-full">
          <HeaderOne />
          <HeaderSerach />
        </View>
      </View>
      <ScrollView  showsHorizontalScrollIndicator={false} horizontal className='z-20 h-44 mx-7 my-2'  contentContainerStyle={{ flexDirection: "row", alignItems: "center" }}>
        <One />
        <Two />
       </ScrollView>

    </View>
  )
}