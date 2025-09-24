import {  ScrollView, View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Header from '../components/Header'
import CatScroll from '../components/CatScroll'
import CardContainer from '../components/CardContainer'

export default function HomeScreen({navigation}) {
  return (
    <ScrollView className='flex-1'>
       <Header />
       <CatScroll />
       <View className='flex-row justify-end'><TouchableOpacity onPress={()=>navigation.navigate('cat')}><Text className='mx-9 text-center'>hamısı</Text></TouchableOpacity></View>
      <CardContainer />
  
       
    </ScrollView>
  )
}