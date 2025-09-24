import { View, Text, SafeAreaView, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { useNavigation } from '@react-navigation/native';



export default function ProfileHeader() {
    const navigation = useNavigation()
    return (
        <View className=''>
            <View className='absolute inset-0 w-full h-72 bg-yellow-500 rounded-b-[50px]'></View>
            <View className='h-80  justify-between'>
                <SafeAreaView>
                    <View className='flex-row justify-between items-center pt-7 px-3'>
                        <TouchableOpacity
                            className='rounded-2xl'
                            style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                            onPress={() => navigation.goBack()}
                        >
                            <Ionicons name='arrow-back' size={36} />
                        </TouchableOpacity>
                        <View className="flex-row">
                            <SimpleLineIcons
                                className="p-2 rounded-lg"
                                style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                                size={32}
                                name='basket'
                            />
                            <Image
                                className="rounded-xl ml-4"
                                width={46}
                                height={54}
                                source={{ uri: 'https://img.freepik.com/premium-vektor/arka-planda-izole-edilmis-erkek-avatar-profil-resmi-erkek-icin-avatar-profil-resmi_1293239-4842.jpg' }}
                            />
                        </View>
                    </View>
                </SafeAreaView>

                <View className='justify-center items-center'>

                    <View className='flex-row pb-5 justify-center gap-2 items-center'>
                        <View>
                            <Image
                                className="rounded-full"
                                width={70}
                                height={70}
                                source={{ uri: 'https://img.freepik.com/premium-vektor/arka-planda-izole-edilmis-erkek-avatar-profil-resmi-erkek-icin-avatar-profil-resmi_1293239-4842.jpg' }}
                            />
                        </View>
                        <View>
                            <Text className='text-2xl font-bold'>Mirhasanli Mirrovshan</Text>
                            <Text>Baku, Azerbaijan</Text>
                        </View>

                        <View className='bg-white ml-5 p-4 rounded-full'>
                            <SimpleLineIcons name='pencil' size={18} />

                        </View>
                    </View>
                    <View className='w-full pt-4 justify-center items-center'>
                        <View className='w-[75%] flex-row bg-white h-24 rounded-2xl'>
                            <View className='justify-center items-center flex-[1]'>
                                <Text className='text-xl font-bold text-center'>35</Text>
                                <Text className='text-slate-300 text-center'>sifariş </Text>
                            </View>

                            <View className='justify-center items-center flex-[1]'>
                                <Text className='text-xl font-bold text-center'>9</Text>
                                <Text className='text-slate-300 text-center'>çatdırılma </Text>
                            </View>
                            <View className='justify-center items-center flex-[1]'>
                                <Text className='text-xl font-bold text-center'>26</Text>
                                <Text className='text-slate-300 text-center'>restoran </Text>
                            </View>                            

                        </View>
                    </View>


                </View>


            </View>
        </View>
    )
}