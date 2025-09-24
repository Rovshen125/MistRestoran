import { View, Text, Image } from 'react-native'
import React from 'react'
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function HeaderOne() {
    return (
        <SafeAreaView className="flex-row justify-between pt-8">
            <View className="pl-5">
                <Text className="text-2xl font-bold">Bizimlə Dahaa Çox</Text>
                <Text className="text-2xl font-bold">Ləzətləri Kəşf Et</Text>
            </View>
            <View className="flex-row px-2 mx-2">
                <SimpleLineIcons className="p-2 rounded-lg"   style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }} size={32} name='basket'/>
                <Image className="rounded-xl ml-4" width={46} height={54} source={{uri:'https://img.freepik.com/premium-vektor/arka-planda-izole-edilmis-erkek-avatar-profil-resmi-erkek-icin-avatar-profil-resmi_1293239-4842.jpg'}} />
                
            </View>
        </SafeAreaView>
    )
}