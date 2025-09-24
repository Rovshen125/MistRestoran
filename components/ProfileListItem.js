import { View, Text } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';


export default function ProfileListItem({ nameitem, text }) {
    return (
        <View className='my-5'>
            <View className='px-5'>
                <View className='flex-row justify-between '>
                    <View className='flex-row gap-2'>
                        <Ionicons name={nameitem} size={22} />
                        <Text className='text-xl'>{text}</Text>
                    </View>
                    <View>
                        <Ionicons name='chevron-forward-sharp' size={22} />
                    </View>
                </View>
                <View className='justify-center items-center'>
                    <View className='w-[80%] my-2 bg-slate-500 h-[.5px]' />

                </View>

            </View>
        </View>
    )
}