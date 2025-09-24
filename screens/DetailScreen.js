import { View, Text, SafeAreaView, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import CatHedader from '../components/CatHedader'
import Ionicons from '@expo/vector-icons/Ionicons';

import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { useNavigation } from '@react-navigation/native';

export default function DetailScreen({route}) {
    const {item} =route.params
    
    const [num, setNum] = useState('01')
    const handlePress = (par) => {
        setNum(par)
    }

    const navigation = useNavigation()
    return (
        <View className='bg-slate-300'>

            <SafeAreaView className='h-[11%]'>
                <View className='flex-row justify-between pt-8  items-center'>
                    <TouchableOpacity className='rounded-2xl mx-1 p-2' style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }} onPress={() => navigation.goBack()}>
                        <Ionicons name='arrow-back' size={36} />
                    </TouchableOpacity>
                    <View className="flex-row px-2 mx-2">
                        <SimpleLineIcons className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }} size={32} name='basket' />
                        <Image className="rounded-xl ml-4" width={46} height={54} source={{ uri: 'https://img.freepik.com/premium-vektor/arka-planda-izole-edilmis-erkek-avatar-profil-resmi-erkek-icin-avatar-profil-resmi_1293239-4842.jpg' }} />
                    </View>
                </View>
            </SafeAreaView>


            <View className='bg-slate-300 h-[90%]'>

                <View className='flex-[1]'>
                    <View className='items-center gap-4 justify-center'>
                        <View className=''>
                            <Image className='w-56 h-56 rounded-2xl' source={{ uri:item.shekil }} />
                        </View>

                        <View className='w-48 h-14 justify-between bg-slate-700 flex-row rounded-2xl'>
                            <TouchableOpacity className='flex-1 justify-center items-center'><Text className='text-3xl text-white'>-</Text></TouchableOpacity>
                            <View className='flex-1  items-center justify-center'>
                                <Text className='text-3xl text-white'>2</Text>
                            </View>
                            <TouchableOpacity className='flex-1 items-center justify-center'><Text className='text-3xl text-white'>+</Text></TouchableOpacity>
                        </View>
                    </View>
                </View>


                <View className='flex-[2]  bg-white justify-around  rounded-s-[25px]'>

                

                        <View className='flex-row justify-between px-5 '>
                            <Text className='font-bold text-3xl'>{item.ad}</Text>
                            <Text className='text-3xl text-red-800 '>{item.qiymet}</Text>
                        </View>

                        <View className=''>
                            <View><Text className='text-start text-xl pl-5'>Porsiya</Text></View>
                            <View className='flex-row mt-2 gap-4 justify-center'>
                                <TouchableOpacity onPress={() => handlePress('01')} className='h-24 w-20 items-center justify-center rounded-3xl' style={{ backgroundColor: num === '01' ? 'yellow' : '#EBD1CC' }}><Text className='text-5xl'>01</Text></TouchableOpacity>
                                <TouchableOpacity onPress={() => handlePress('02')} className='h-24 w-20 items-center justify-center rounded-3xl' style={{ backgroundColor: num === '02' ? 'yellow' : '#EBD1CC' }}><Text className='text-5xl'>02</Text></TouchableOpacity>
                                <TouchableOpacity onPress={() => handlePress('03')} className='h-24 w-20 items-center justify-center rounded-3xl' style={{ backgroundColor: num === '03' ? 'yellow' : '#EBD1CC' }}><Text className='text-5xl'>03</Text></TouchableOpacity>
                                <TouchableOpacity onPress={() => handlePress('04')} className='h-24 w-20 items-center justify-center rounded-3xl' style={{ backgroundColor: num === '04' ? 'yellow' : '#EBD1CC' }}><Text className='text-5xl'>04</Text></TouchableOpacity>
                            </View>
                            <View className=''>
                                <View><Text className='text-xl pl-5'>Tesvir</Text></View>
                                <View><Text className='text-sm px-2 text-justify'> {item.terkib?.join(" ")} </Text></View>
                            </View>
                        </View>

                        <View className='justify-center items-center pb-10'>
                            <TouchableOpacity className='bg-[#20726d]  flex-row p-3 rounded-3xl'>
                                        <Ionicons  name='basket' size={44} color={'white'} />
                                <Text className='text-4xl text-center p-2 text-white'>Səbətə Göndər</Text>
                            </TouchableOpacity>
                        </View>

                </View>

            </View>
        </View>


    )
}