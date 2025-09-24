import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import yemekler from '../data/yemekler';
import CategoryScreenItem from './CategoryScreenItem';


export default function CategoryScreenList() {
    const shuffleData = yemekler.sort(()=>Math.random() - 0.5)
    const fiveData = shuffleData.slice(0, 5)
        
    
    
    return (

        <View>
            {
                fiveData.map((item, index) => <View key={index} className='mx-5  bg-white rounded-2xl'>
                   {item.alt_cat.map((i,iIndex)=><CategoryScreenItem data={i} key={iIndex} />)}
                    
                </View>
        )}

        </View>
    )
}