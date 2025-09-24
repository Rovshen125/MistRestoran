import { View, Text, Image, SafeAreaView, TouchableOpacity } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { useNavigation } from '@react-navigation/native';
import CatScroll from './CatScroll';

export default function CatHedader() {
    const navigation = useNavigation()
    return (
        <SafeAreaView   className='flex pt-7 w-full h-64'>
            <View className='absolute inset-0'>
                <View className='w-4/5 h-28 rounded-tr-[25%] rounded-br-[70%] bg-yellow-500'></View>
                <View className='w-64 h-64  -ml-10 -mt-32 rounded-full bg-yellow-500'></View>
            </View>
            <View className='flex-1 relative'>
                <View className='flex-row justify-between flex-1 items-center'>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name='arrow-back' size={32} />
                    </TouchableOpacity>
                    <View className="flex-row px-2 mx-2">
                        <SimpleLineIcons className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }} size={32} name='basket' />
                        <Image className="rounded-xl ml-4" width={46} height={54} source={{ uri: 'https://img.freepik.com/premium-vektor/arka-planda-izole-edilmis-erkek-avatar-profil-resmi-erkek-icin-avatar-profil-resmi_1293239-4842.jpg' }} />
                    </View>
                </View>
                <View className='flex-[3] justify-center'>
                    <CatScroll /> 
                </View>
            </View>

        </SafeAreaView>
    )
}