import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Swipeable } from 'react-native-gesture-handler';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function BasketComp({nameItem, imageItem, cost, count}) {
    // sağ tərəfdə görünəcək delete iconu
  const renderRightActions = () => {
    return (
      <TouchableOpacity
        style={{
          backgroundColor: 'red',
          justifyContent: 'center',
          alignItems: 'center',
          width: 80,
          borderRadius: 10,
          marginVertical: 5
        }}
        onPress={() => alert("Silindi!")}
      >
        <Ionicons name="trash" size={28} color="white" />
      </TouchableOpacity>
    )
  }
  
  return (
      <Swipeable renderRightActions={renderRightActions}>
          <View className='flex-row bg-white rounded-xl m-2'>
            <View className='flex-[3]'>
              <Image
                className='w-32 h-32 rounded-lg'
                resizeMode='cover'
                source={{ uri: imageItem }}
              />
            </View>
            <View className='flex-[8] justify-around pl-3 mr-2'>
              <View>
                <Text className='text-slate-800 text-3xl'>{nameItem}</Text>
              </View>
              <View className='flex-row justify-between items-center'>
                <View>
                  <Text className='text-red-500 text-2xl'>{cost} AZN</Text>
                </View>
                <View className='flex-row w-44 justify-between rounded-2xl bg-slate-200 '>
                  <TouchableOpacity className=' flex-[1] justify-center items-center'>
                    <Text className='text-6xl'>-</Text>
                  </TouchableOpacity>
                  <View className='flex-[1] justify-center items-center'><Text className='text-3xl text-center'>{count}</Text></View>
                  <TouchableOpacity className='flex-[1] justify-center items-center'>
                    <Text className='text-3xl text-center'>+</Text>
                  </TouchableOpacity>
                </View>

              </View>
            </View>
          </View>
                  </Swipeable>

  )
}