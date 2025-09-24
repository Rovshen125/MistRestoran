import Ionicons from '@expo/vector-icons/Ionicons';
import Feather from '@expo/vector-icons/Feather';
import { View, Text, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';

const Home = () => {
    return <View className="bg-orange-300 flex-row items-center p-4 rounded-2xl">
        <Ionicons size={32} name='home-outline' /> <Text className="mx-2 text-xl">Home</Text>
    </View>
}

const CustomBar = ({ state, descriptors, navigation }) => {

    return (
        <SafeAreaView  style={{ backgroundColor: '#e5e5e8' }}>
            <View className="flex-row justify-center bg-white items-center rounded-3xl mx-4 p-2"
                style={{
                    borderRadius:15
                }}
            >


                {
                    state.routes
                     .filter(route => route.name !== 'cat')
                    .map((item, index) => (
                        <TouchableOpacity key={index} onPress={() => navigation.navigate(item.name)}>
                            <View className="mx-5">
                                {
                                    item.name === 'home' ? <Home /> :
                                        item.name === 'profile' ? (<View> <Feather name="user" size={32} /> </View>) :
                                            item.name === 'chat' ? (<View><Ionicons name='chatbox-outline' size={32} /> </View>) :
                                                item.name === 'basket' ? (<View><Feather name="shopping-bag" size={32} /></View>) : null
                                }

                            </View>
                        </TouchableOpacity>
                    ))
                }
            </View>
        </SafeAreaView>
    )
}

export default CustomBar;