import { View, Text, ScrollView, Image } from 'react-native'
import React from 'react'

function One() {

  return (
    <View className='h-36 z-30 mr-4 border-2 border-yellow-500 flex-row rounded-xl justify-start' style={{ backgroundColor: 'rgba(0, 128, 0, 0.3)' }}>
      <View className='flex-row px-2'>
        <View className='rounded-2xl' >
          <View className="flex-row items-center">
            <Text className="text-xl">Salam! </Text>
            <Text className="text-2xl">Mirrovshen</Text>
          </View>

          <View>
            <Text className='text-2xl'>Bizden Sifaris</Text>
            <Text className='text-2xl'>Et Ki, Dadi</Text>
            <Text className='text-2xl'>Hiss Edesen</Text>
          </View>
        </View>
      </View>
      <View className='items-end px-2 -mt-5 z-30'>
        <Image className='w-32 h-40  -rotate-12 z-30' resizeMode='contain' source={require('../assets/icecream.png')} />

      </View>

    </View>
  )
}


function Two() {

  return (
    <View className='h-36 z-10 w-2/3 border-2 border-yellow-100 flex-row rounded-xl justify-start' style={{backgroundColor:'rgba(0, 255, 0, 0.4)'}}>
      <View className='flex-row px-2'>
        <View className='rounded-2xl' >
          <View className="flex-row items-center">
            <Text className="text-xl">Salam! </Text>
            <Text className="text-2xl">Mirrovshen</Text>
          </View>

          <View>
            <Text className='text-2xl'>Bu</Text>
            <Text className='text-2xl'>sadece sizin</Text>
            <Text className='text-2xl'>ucun dushunulub</Text>
          </View>
        </View>
      </View>
      <View className='items-end  -mt-14 -mx-6'>
        <Image className='w-44 h-56 -rotate-45' resizeMode='contain' source={require('../assets/coffee.png')} />

      </View>

    </View>
  )
}

export {One, Two}