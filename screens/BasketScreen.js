import { View, Text, ScrollView, SafeAreaView, Image, TouchableOpacity } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import BasketComp from '../components/BasketComp';

export default function BasketScreen() {
  const navigation = useNavigation()



  return (
    <View className='flex-1'>
      {/* header */}
      <View className='flex-[1]'>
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
      </View>
      {/* header bitdi */}

      {/* scrollable orders */}
      <ScrollView className='flex-[5]'>

        {/* hər məhsul üçün Swipeable istifadə et */}
      
                <BasketComp  nameItem = 'Pendir Çubuqlar' cost={12} count={3} imageItem='https://monyo.az/uploads2/uploads2023-05/a_436_202305311602301194144858.jpg'/>
                 <BasketComp  nameItem = 'Toyuq Şnitzel' cost={16} count={1}  imageItem='https://monyo.az/uploads2/uploads2023-05/a_436_202305311602322131959627.jpg'/>
                <BasketComp  nameItem = 'Düşbərə Qızardılmış' cost={6} count={2}  imageItem='https://monyo.az/uploads2/uploads2023-05/a_436_202305311602301255327725.jpg'/>


      </ScrollView>
      {/* scrollable bitdi */}

      {/* footer */}
      <View className='flex-[2] justify-end'>
        <View className='flex-row justify-between px-2 mb-3'>
          <Text className='text-4xl text-green-950'>Cəmi </Text>
          <Text className='text-4xl text-green-900'>64 AZN</Text>
        </View>
        <TouchableOpacity className='mx-2 py-5 justify-center items-center rounded-2xl' style={{backgroundColor:"#20726d"}}>
          <Text className='text-3xl text-white'>Tamamla</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
