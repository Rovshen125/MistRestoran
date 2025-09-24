import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import React, { useContext, useState } from 'react'
import yemekler from '../data/yemekler'
import { DataContext } from '../context'
export default function CatScroll() {
    const [active, setActive] = useState(null)
    const {selectedData, setSelectedData} = useContext(DataContext)
    const handlePress = (index, cat) =>{
        setActive(index)
        setSelectedData(cat)
    }
    console.log(selectedData)
    return (
        <View className='mx-5' style={{ height: 95 }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {
                    yemekler.map((item, index) => <View className='h-24 rounded-2xl' key={index}>

                    <TouchableOpacity onPress={()=>handlePress(index, item.category)} className='justify-center rounded-2xl  items-center h-24 w-20 mx-2 bg-white'>
                      {
                        active === index ? <View className='absolute rounded-2xl left-0 bottom-0 w-full h-full z-20' style={{backgroundColor:'rgba(255, 0, 0, .4)'}}></View> : null

                      }
                      
                      
                      <View>
                        <Image className='w-16 h-16' source={{uri:item.shekil}} />
                      </View>
                      <View>
                         <Text className='text-sm text-center'> {item.category}</Text>
                      </View>
                    </TouchableOpacity>

                    </View>)
                }
            </ScrollView>
        </View>
    )
}