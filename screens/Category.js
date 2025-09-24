import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CatHedader from '../components/CatHedader'
import HeaderSerach from '../components/HeaderSerach'
import CardContainer from '../components/CardContainer'
import yemekler from '../data/yemekler'
import CategoryScreenList from '../components/CategoryScreenList'
import CustomBar from '../navigations/components/CustomBar'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native'

export default function Category() {

  const shuffled = yemekler.sort(() => Math.random() - 0.5);
  const navigation = useNavigation()

  const twoRandom = shuffled.slice(0, 2)
  return (
    <View className='flex-1'>
      <CatHedader/>
      <View className='bg-white mx-5 rounded-2xl flex-row justify-start'>
        <HeaderSerach showQuote={false} />
      </View>
      <View className='mt-3'>
        <CardContainer two={twoRandom} />
      </View>
      <ScrollView>
        <CategoryScreenList />
      </ScrollView>
     
    </View>
  )
}
