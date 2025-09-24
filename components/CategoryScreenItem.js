import { View, Text, Image, TouchableOpacity} from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';


export default function CategoryScreenItem({data}) {
    const navigation = useNavigation()
    return (
        <TouchableOpacity onPress={()=>navigation.navigate('detail',{item:data})} className='flex-row'>
            <View className='p-2'>
                <Image className='w-32 h-32 rounded-2xl' source={{ uri: data.shekil }} />
            </View>
            <View className='flex-[2] justify-around items-center'>
                <View><Text className='text-3xl'>{data.ad}</Text></View>
                <View><Text className='text-2xl text-slate-500'>{data.qiymet}</Text></View>
            </View>

            <View className='pt-5 px-2'>
                <TouchableOpacity>
                    <Ionicons name='bookmark-outline' size={32} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    )
}