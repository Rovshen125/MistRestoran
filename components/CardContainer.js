import { View, Text } from 'react-native'
import React, { useContext } from 'react'
import Card from './Card'
import yemekler from '../data/yemekler'
import { DataContext } from '../context'
export default function CardContainer({two}) {
  const {selectedData} = useContext(DataContext)
  const filteredData = selectedData ? 
  yemekler.filter(i=>i.category === selectedData) : yemekler

  return (
    <View className='flex-row  flex-wrap ml-5'>
      {
        two ? two.map((item, index)=><Card  key={index} item={item.alt_cat} />) :
        filteredData.map((item,index)=><Card  key={index} item={item.alt_cat} />
        )
      }
    </View>
  )
}